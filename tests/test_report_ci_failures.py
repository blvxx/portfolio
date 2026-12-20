from __future__ import annotations

import importlib.util
import unittest
from pathlib import Path
from unittest.mock import call, patch

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "report_ci_failures.py"
SPEC = importlib.util.spec_from_file_location("ci_failure_reporter", SCRIPT)
assert SPEC is not None and SPEC.loader is not None
reporter = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(reporter)


class CurrentMainFailureTests(unittest.TestCase):
    def make_snapshot(self, *, current_failure: bool = True) -> dict:
        sha = "a" * 40
        run = {
            "exact_sha": True,
            "head_sha": sha,
            "conclusion": "failure",
            "run_id": 123,
            "run_number": 8,
            "url": "https://github.com/blvxx/example/actions/runs/123",
        }
        target = {
            "id": "unit-tests",
            "name": "Unit tests",
            "workflow_path": ".github/workflows/tests.yml",
            "state": "failure" if current_failure else "success",
            "current_sha_run": run if current_failure else {
                **run,
                "exact_sha": False,
                "head_sha": "b" * 40,
            },
        }
        return {
            "owner": "blvxx",
            "scope": "public_repositories_only",
            "private_repositories_included": False,
            "repository_count": 1,
            "generated_at": "2026-12-20T08:00:00+00:00",
            "repositories": [{
                "repository": "blvxx/example",
                "current_sha": sha,
                "verification_targets": [target],
            }],
        }

    def test_only_exact_current_sha_failure_is_reported(self) -> None:
        failures = reporter.collect_current_main_failures(self.make_snapshot())
        self.assertEqual(len(failures), 1)
        self.assertEqual(failures[0]["repository"], "blvxx/example")
        self.assertEqual(failures[0]["run_id"], 123)

    def test_stale_failure_does_not_create_a_candidate(self) -> None:
        failures = reporter.collect_current_main_failures(self.make_snapshot(current_failure=False))
        self.assertEqual(failures, [])

    def test_public_scope_is_mandatory(self) -> None:
        snapshot = self.make_snapshot()
        snapshot["private_repositories_included"] = True
        with self.assertRaisesRegex(ValueError, "exclude private"):
            reporter.collect_current_main_failures(snapshot)

    def test_no_failure_performs_no_github_write(self) -> None:
        with patch.object(reporter, "api_request") as api:
            result = reporter.upsert_ci_failure_issue(
                self.make_snapshot(current_failure=False),
                repository="blvxx/portfolio",
                token="fake-token",
            )
        self.assertEqual(result["action"], "none")
        api.assert_not_called()

    def test_failure_creates_one_labelled_issue(self) -> None:
        with patch.object(
            reporter,
            "api_request",
            side_effect=[
                [],  # label list
                {"name": reporter.LABEL},  # create label
                [],  # no open report issue
                {
                    "number": 44,
                    "html_url": "https://github.com/blvxx/portfolio/issues/44",
                },
            ],
        ) as api:
            result = reporter.upsert_ci_failure_issue(
                self.make_snapshot(),
                repository="blvxx/portfolio",
                token="fake-token",
            )

        self.assertEqual(result["action"], "created")
        self.assertEqual(result["issue_number"], 44)
        create_call = api.call_args_list[-1]
        self.assertEqual(create_call.args[0], "POST")
        self.assertEqual(create_call.args[1], "/repos/blvxx/portfolio/issues")
        payload = create_call.args[3]
        self.assertEqual(payload["labels"], [reporter.LABEL])
        self.assertIn("Unit tests", payload["body"])
        self.assertIn("actions/runs/123", payload["body"])
        self.assertIn("exact current default-branch SHA", payload["body"])

    def test_existing_issue_update_preserves_human_notes(self) -> None:
        previous_section = reporter.render_report_section(
            self.make_snapshot()["repositories"][0]["verification_targets"] and [{
                "repository": "blvxx/example",
                "target": "Old test",
                "conclusion": "failure",
                "run_number": 7,
                "url": "https://github.com/blvxx/example/actions/runs/122",
            }],
            "2026-12-19T08:00:00+00:00",
        )
        existing_body = "Manual triage notes.\n\n" + previous_section + "\n\nDo not remove this note."
        with patch.object(
            reporter,
            "api_request",
            side_effect=[
                [{"name": reporter.LABEL}],
                [{
                    "number": 44,
                    "updated_at": "2026-12-20T08:00:00Z",
                    "body": existing_body,
                    "html_url": "https://github.com/blvxx/portfolio/issues/44",
                }],
                {
                    "number": 44,
                    "html_url": "https://github.com/blvxx/portfolio/issues/44",
                },
            ],
        ) as api:
            result = reporter.upsert_ci_failure_issue(
                self.make_snapshot(),
                repository="blvxx/portfolio",
                token="fake-token",
            )

        self.assertEqual(result["action"], "updated")
        payload = api.call_args_list[-1].args[3]
        self.assertIn("Manual triage notes.", payload["body"])
        self.assertIn("Do not remove this note.", payload["body"])
        self.assertIn("actions/runs/123", payload["body"])
        self.assertNotIn("actions/runs/122", payload["body"])

    def test_issue_writes_are_restricted_to_portfolio(self) -> None:
        with self.assertRaisesRegex(ValueError, "restricted"):
            reporter.upsert_ci_failure_issue(
                self.make_snapshot(),
                repository="blvxx/HookStorm",
                token="fake-token",
            )


if __name__ == "__main__":
    unittest.main()
