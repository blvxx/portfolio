from __future__ import annotations

import importlib.util
import unittest
from pathlib import Path
from unittest.mock import patch
from urllib.error import URLError

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "check_project_registry.py"
SPEC = importlib.util.spec_from_file_location("project_registry_checker", SCRIPT)
assert SPEC is not None and SPEC.loader is not None
checker = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(checker)


class ProjectRegistryCheckerTests(unittest.TestCase):
    def setUp(self) -> None:
        self.sha = "a" * 40
        self.entry = {
            "repository": "blvxx/example",
            "default_branch": "main",
            "latest_main_sha": self.sha,
            "verification": {"tested_sha": self.sha},
        }

    @patch.object(checker, "request_json")
    def test_exact_current_main_success_is_verified(self, request_json) -> None:
        request_json.side_effect = [
            {"private": False, "default_branch": "main"},
            {"commit": {"sha": self.sha}},
            {
                "workflow_runs": [
                    {
                        "head_sha": self.sha,
                        "head_branch": "main",
                        "event": "push",
                        "status": "completed",
                        "conclusion": "success",
                        "name": "CI",
                        "html_url": "https://github.com/blvxx/example/actions/runs/1",
                        "created_at": "2026-12-18T10:00:00Z",
                    }
                ]
            },
        ]

        result = checker.inspect_repository(self.entry, token=None)

        self.assertEqual(result["state"], "success")
        self.assertTrue(result["registry_snapshot_matches"])
        self.assertTrue(result["last_recorded_test_matches"])
        self.assertEqual(result["matching_run"]["name"], "CI")
        self.assertEqual(request_json.call_count, 3)

    @patch.object(checker, "request_json")
    def test_old_successful_run_does_not_verify_current_main(self, request_json) -> None:
        current_sha = "b" * 40
        request_json.side_effect = [
            {"private": False, "default_branch": "main"},
            {"commit": {"sha": current_sha}},
            {
                "workflow_runs": [
                    {
                        "head_sha": self.sha,
                        "head_branch": "main",
                        "event": "push",
                        "status": "completed",
                        "conclusion": "success",
                        "name": "Old CI",
                        "html_url": "https://github.com/blvxx/example/actions/runs/2",
                        "created_at": "2026-12-17T10:00:00Z",
                    }
                ]
            },
        ]

        result = checker.inspect_repository(self.entry, token=None)

        self.assertEqual(result["state"], "no_exact_sha_run")
        self.assertFalse(result["registry_snapshot_matches"])
        self.assertIn("exact current SHA", result["message"])

    @patch.object(checker, "request_json")
    def test_active_exact_sha_workflow_is_reported_as_in_progress(self, request_json) -> None:
        request_json.side_effect = [
            {"private": False, "default_branch": "main"},
            {"commit": {"sha": self.sha}},
            {
                "workflow_runs": [
                    {
                        "head_sha": self.sha,
                        "head_branch": "main",
                        "event": "push",
                        "status": "in_progress",
                        "conclusion": None,
                        "name": "CI",
                        "html_url": "https://github.com/blvxx/example/actions/runs/3",
                        "created_at": "2026-12-18T10:00:00Z",
                    }
                ]
            },
        ]

        result = checker.inspect_repository(self.entry, token=None)

        self.assertEqual(result["state"], "in_progress")

    @patch.object(checker, "request_json")
    def test_active_workflow_takes_precedence_over_another_successful_workflow(self, request_json) -> None:
        request_json.side_effect = [
            {"private": False, "default_branch": "main"},
            {"commit": {"sha": self.sha}},
            {
                "workflow_runs": [
                    {
                        "head_sha": self.sha,
                        "head_branch": "main",
                        "event": "push",
                        "status": "completed",
                        "conclusion": "success",
                        "name": "Browser UI",
                        "html_url": "https://github.com/blvxx/example/actions/runs/4",
                        "created_at": "2026-12-18T10:00:00Z",
                    },
                    {
                        "head_sha": self.sha,
                        "head_branch": "main",
                        "event": "push",
                        "status": "queued",
                        "conclusion": None,
                        "name": "Cross-platform CI",
                        "html_url": "https://github.com/blvxx/example/actions/runs/5",
                        "created_at": "2026-12-18T10:01:00Z",
                    },
                ]
            },
        ]

        result = checker.inspect_repository(self.entry, token=None)

        self.assertEqual(result["state"], "in_progress")
        self.assertEqual(result["matching_run"]["name"], "Cross-platform CI")

    @patch.object(checker, "request_json", side_effect=URLError("temporary outage"))
    def test_external_api_outage_is_a_warning_not_an_exception(self, _request_json) -> None:
        result = checker.inspect_repository(self.entry, token=None)
        self.assertEqual(result["state"], "unknown")
        self.assertIn("temporary outage", result["message"])

    def test_summary_explains_exact_sha_requirement(self) -> None:
        markdown = checker.render_markdown(
            [{"repository": "blvxx/example", "state": "no_exact_sha_run", "message": "No current run."}],
            "2026-12-18T00:00:00+00:00",
        )
        self.assertIn("exact current default-branch SHA", markdown)
        self.assertIn("no_exact_sha_run", markdown)


if __name__ == "__main__":
    unittest.main()
