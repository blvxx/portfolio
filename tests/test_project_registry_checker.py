from __future__ import annotations

import importlib.util
import unittest
from tempfile import TemporaryDirectory
from datetime import datetime, timedelta, timezone
from pathlib import Path
from unittest.mock import patch

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "check_project_registry.py"
SPEC = importlib.util.spec_from_file_location("repository_health", SCRIPT)
assert SPEC is not None and SPEC.loader is not None
health = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(health)


class RepositoryHealthTests(unittest.TestCase):
    def setUp(self) -> None:
        self.now = datetime(2026, 12, 19, 12, 0, tzinfo=timezone.utc)
        self.sha = "a" * 40
        self.entry = {
            "repository": "blvxx/example",
            "last_reviewed_sha": self.sha,
            "last_reviewed_at": "2026-12-19",
        }
        self.metadata = {
            "private": False,
            "default_branch": "main",
            "description": "Example public project",
            "topics": ["python", "testing"],
            "license": {"spdx_id": "MIT"},
            "pushed_at": "2026-12-18T12:00:00Z",
        }
        self.branch = {"commit": {"sha": self.sha}, "protected": True}

    def inspect_with(self, runs, prs=None, issues=None, *, entry=None, metadata=None, branch=None, root_entries=None):
        with patch.object(
            health,
            "request_json",
            side_effect=[
                metadata or self.metadata,
                branch or self.branch,
                {"workflow_runs": runs},
                prs if prs is not None else [],
                issues if issues is not None else [],
                root_entries if root_entries is not None else [],
            ],
        ):
            return health.inspect_repository(
                entry or self.entry,
                token=None,
                now=self.now,
                stale_pr_days=14,
                stale_issue_days=60,
            )

    def test_exact_current_main_success_is_verified(self) -> None:
        result = self.inspect_with([
            {
                "workflow_id": 1,
                "head_sha": self.sha,
                "head_branch": "main",
                "event": "push",
                "status": "completed",
                "conclusion": "success",
                "name": "CI",
                "created_at": "2026-12-19T10:00:00Z",
                "html_url": "https://github.com/blvxx/example/actions/runs/1",
            },
            {
                "workflow_id": 2,
                "head_sha": "b" * 40,
                "head_branch": "main",
                "event": "push",
                "status": "completed",
                "conclusion": "success",
                "name": "Old CI",
                "created_at": "2026-12-19T11:00:00Z",
            },
            {
                "workflow_id": 3,
                "head_sha": self.sha,
                "head_branch": "feature/try",
                "event": "pull_request",
                "status": "completed",
                "conclusion": "failure",
                "name": "PR CI",
                "created_at": "2026-12-19T11:30:00Z",
            },
        ])
        self.assertEqual(result["ci_state"], "success")
        self.assertTrue(result["review_matches_current_sha"])
        self.assertEqual(result["workflow_count"], 1)
        self.assertFalse(any(f["code"] == "current_main_ci_failure" for f in result["findings"]))

    def test_latest_run_per_workflow_wins_and_failure_is_visible(self) -> None:
        result = self.inspect_with([
            {
                "workflow_id": 1,
                "head_sha": self.sha,
                "head_branch": "main",
                "event": "push",
                "status": "completed",
                "conclusion": "success",
                "name": "CI",
                "created_at": "2026-12-19T09:00:00Z",
            },
            {
                "workflow_id": 1,
                "head_sha": self.sha,
                "head_branch": "main",
                "event": "workflow_dispatch",
                "status": "completed",
                "conclusion": "failure",
                "name": "CI",
                "created_at": "2026-12-19T11:00:00Z",
            },
            {
                "workflow_id": 2,
                "head_sha": self.sha,
                "head_branch": "main",
                "event": "push",
                "status": "completed",
                "conclusion": "success",
                "name": "Pages",
                "created_at": "2026-12-19T10:00:00Z",
            },
        ])
        self.assertEqual(result["ci_state"], "failure")
        self.assertEqual(result["workflow_count"], 2)
        self.assertTrue(any(f["code"] == "current_main_ci_failure" for f in result["findings"]))

    def test_stale_pull_requests_and_issues_are_reported_without_auto_closing(self) -> None:
        old = (self.now - timedelta(days=30)).isoformat()
        recent = (self.now - timedelta(days=3)).isoformat()
        result = self.inspect_with(
            [],
            prs=[
                {"number": 10, "title": "Old branch", "updated_at": old, "html_url": "https://github.com/blvxx/example/pull/10"},
                {"number": 11, "title": "Active branch", "updated_at": recent, "html_url": "https://github.com/blvxx/example/pull/11"},
            ],
            issues=[
                {"number": 20, "title": "Old issue", "updated_at": old, "html_url": "https://github.com/blvxx/example/issues/20"},
                {"number": 21, "title": "PR is not an issue", "pull_request": {}, "updated_at": old},
            ],
        )
        self.assertEqual(result["open_pull_request_count"], 2)
        self.assertEqual(result["stale_pull_request_count"], 1)
        self.assertEqual(result["stale_pull_requests"][0]["number"], 10)
        self.assertEqual(result["open_issue_count"], 1)
        self.assertEqual(result["stale_issue_count"], 0)
        self.assertTrue(any(f["code"] == "stale_open_pull_requests" for f in result["findings"]))

    def test_recent_metadata_update_does_not_hide_an_old_head_commit(self) -> None:
        old_commit = (self.now - timedelta(days=30)).isoformat()
        recent_update = (self.now - timedelta(days=1)).isoformat()
        pull_request = {
            "number": 111,
            "title": "Label-only update",
            "created_at": old_commit,
            "updated_at": recent_update,
            "html_url": "https://github.com/blvxx/example/pull/111",
        }

        open_prs, stale_prs, activity_unknown = health._public_pr_summary(
            [pull_request],
            now=self.now,
            stale_after_days=14,
            last_commit_lookup=lambda _item: {
                "commit": {"committer": {"date": old_commit}}
            },
        )

        self.assertEqual(len(open_prs), 1)
        self.assertEqual(len(stale_prs), 1)
        self.assertEqual(stale_prs[0]["number"], 111)
        self.assertEqual(stale_prs[0]["staleness_basis"], "last_commit")
        self.assertEqual(stale_prs[0]["last_commit_age_days"], 30)
        self.assertEqual(activity_unknown, 0)

    def test_recent_head_commit_keeps_metadata_refreshed_pr_active(self) -> None:
        old_creation = (self.now - timedelta(days=30)).isoformat()
        recent_update = (self.now - timedelta(days=1)).isoformat()
        recent_commit = (self.now - timedelta(days=2)).isoformat()
        pull_request = {
            "number": 270,
            "title": "Recently updated code",
            "created_at": old_creation,
            "updated_at": recent_update,
            "html_url": "https://github.com/blvxx/example/pull/270",
        }

        open_prs, stale_prs, activity_unknown = health._public_pr_summary(
            [pull_request],
            now=self.now,
            stale_after_days=14,
            last_commit_lookup=lambda _item: {
                "commit": {"committer": {"date": recent_commit}}
            },
        )

        self.assertEqual(len(open_prs), 1)
        self.assertEqual(stale_prs, [])
        self.assertEqual(open_prs[0]["activity_check_state"], "checked")
        self.assertEqual(open_prs[0]["last_commit_age_days"], 2)
        self.assertEqual(activity_unknown, 0)

    def test_private_head_repository_is_never_queried_for_commit_activity(self) -> None:
        pull_request = {
            "head": {
                "sha": self.sha,
                "repo": {"full_name": "someone/private-fork", "private": True},
            }
        }
        with patch.object(health, "request_json") as request:
            with self.assertRaises(ValueError):
                health._fetch_public_pr_head_commit(pull_request, token=None)
        request.assert_not_called()

    def test_unavailable_head_commit_is_reported_as_unknown_not_fresh(self) -> None:
        old_creation = (self.now - timedelta(days=30)).isoformat()
        recent_update = (self.now - timedelta(days=1)).isoformat()
        pull_request = {
            "number": 274,
            "title": "Deleted fork",
            "created_at": old_creation,
            "updated_at": recent_update,
            "html_url": "https://github.com/blvxx/example/pull/274",
        }

        open_prs, stale_prs, activity_unknown = health._public_pr_summary(
            [pull_request],
            now=self.now,
            stale_after_days=14,
            last_commit_lookup=lambda _item: (_ for _ in ()).throw(ValueError("unavailable")),
        )

        self.assertEqual(len(open_prs), 1)
        self.assertEqual(stale_prs, [])
        self.assertEqual(open_prs[0]["activity_check_state"], "unavailable")
        self.assertEqual(activity_unknown, 1)

    def test_missing_metadata_and_unprotected_branch_are_findings(self) -> None:
        metadata = {**self.metadata, "description": "", "topics": [], "license": None}
        result = self.inspect_with([], metadata=metadata, branch={**self.branch, "protected": False})
        codes = {item["code"] for item in result["findings"]}
        self.assertTrue({"missing_description", "missing_topics", "license_not_declared", "default_branch_unprotected"} <= codes)

    def test_review_required_when_default_branch_moves(self) -> None:
        result = self.inspect_with([], branch={"commit": {"sha": "c" * 40}, "protected": True})
        self.assertFalse(result["review_matches_current_sha"])
        self.assertTrue(any(f["code"] == "review_required_after_main_change" for f in result["findings"]))

    def test_registry_repository_does_not_flag_its_own_governance_commit(self) -> None:
        entry = {"repository": "blvxx/portfolio", "last_reviewed_sha": self.sha}
        result = self.inspect_with([], entry=entry, branch={"commit": {"sha": "c" * 40}, "protected": True})
        self.assertFalse(any(f["code"] == "review_required_after_main_change" for f in result["findings"]))

    def test_private_repository_is_rejected_without_fetching_followup_resources(self) -> None:
        with patch.object(health, "request_json", return_value={"private": True}) as request:
            result = health.inspect_repository(self.entry, token=None, now=self.now)
        self.assertEqual(result["state"], "visibility_mismatch")
        self.assertEqual(request.call_count, 1)
        self.assertNotIn("private-repo", str(result))

    def test_public_inventory_filters_private_entries_and_detects_new_public_repos(self) -> None:
        registry = {
            "owner": "blvxx",
            "policy": {},
            "repositories": [
                {"repository": "blvxx/example"},
                {"repository": "blvxx/portfolio"},
            ],
        }
        fake_result = {
            "repository": "blvxx/example",
            "ci_state": "success",
            "findings": [],
        }
        with (
            patch.object(health, "inspect_repository", return_value=fake_result),
            patch.object(
                health,
                "list_public_repository_names",
                return_value={"blvxx/example", "blvxx/portfolio", "blvxx/new-public"},
            ),
        ):
            report = health.audit_registry(registry, token=None, now=self.now)
        self.assertEqual(report["repository_count"], 2)
        self.assertFalse(report["private_repositories_included"])
        self.assertEqual(report["discovered_public_repository_count"], 3)
        self.assertEqual(report["inventory_findings"][0]["code"], "unregistered_public_repository")
        self.assertNotIn("private", str(report["inventory_findings"]))

    def test_registry_rejects_duplicate_and_foreign_repositories(self) -> None:
        duplicate = {"owner": "blvxx", "repositories": [{"repository": "blvxx/a"}, {"repository": "blvxx/a"}]}
        foreign = {"owner": "blvxx", "repositories": [{"repository": "someone-else/repo"}]}
        with self.assertRaisesRegex(ValueError, "duplicate"):
            health.audit_registry(duplicate, token=None, now=self.now)
        with self.assertRaisesRegex(ValueError, "owned"):
            health.audit_registry(foreign, token=None, now=self.now)

    def test_markdown_explains_exact_sha_and_read_only_boundaries(self) -> None:
        markdown = health.render_markdown({
            "generated_at": "2026-12-19T12:00:00+00:00",
            "repository_count": 1,
            "finding_counts": {"error": 0, "warning": 0, "info": 0},
            "repositories": [{
                "repository": "blvxx/example",
                "current_sha": self.sha,
                "ci_state": "success",
                "open_pull_request_count": 0,
                "stale_pull_request_count": 0,
                "license": "MIT",
                "findings": [],
            }],
            "inventory_findings": [],
        })
        self.assertIn("current default-branch SHA", markdown)
        self.assertIn("read-only", markdown)
        self.assertIn("Private repositories are excluded", markdown)

    def test_timestamp_parser_handles_invalid_values_and_naive_utc(self) -> None:
        self.assertIsNone(health.parse_timestamp("not-a-date"))
        self.assertEqual(
            health.parse_timestamp("2026-12-19T10:00:00").tzinfo,
            timezone.utc,
        )

    def test_public_inventory_uses_authenticated_public_only_listing_and_filters_private_entries(self) -> None:
        payload = [
            {"full_name": "blvxx/public-one", "private": False},
            {"full_name": "blvxx/private-one", "private": True},
            {"full_name": "other-owner/repo", "private": False},
        ]
        with patch.object(health, "request_json", return_value=payload) as request:
            names = health.list_public_repository_names("blvxx", token="must-not-be-used")
        self.assertEqual(names, {"blvxx/public-one"})
        self.assertEqual(request.call_args.args[1], "must-not-be-used")
        self.assertIn("type=public", request.call_args.args[0])

    def test_registered_repository_not_in_public_inventory_is_not_inspected(self) -> None:
        registry = {
            "owner": "blvxx",
            "policy": {},
            "repositories": [{"repository": "blvxx/should-not-be-inspected"}],
        }
        with (
            patch.object(health, "list_public_repository_names", return_value={"blvxx/public-only"}),
            patch.object(health, "inspect_repository") as inspect,
        ):
            report = health.audit_registry(registry, token=None, now=self.now)
        inspect.assert_not_called()
        self.assertEqual(report["repositories"][0]["state"], "visibility_mismatch")
        self.assertEqual(report["repositories"][0]["findings"][0]["code"], "registered_repository_not_public")

    def test_public_inventory_outage_skips_all_detail_checks(self) -> None:
        from urllib.error import URLError

        registry = {
            "owner": "blvxx",
            "policy": {},
            "repositories": [{"repository": "blvxx/example"}],
        }
        with (
            patch.object(health, "list_public_repository_names", side_effect=URLError("offline")),
            patch.object(health, "inspect_repository") as inspect,
        ):
            report = health.audit_registry(registry, token=None, now=self.now)
        inspect.assert_not_called()
        self.assertEqual(report["repositories"][0]["state"], "unknown")
        self.assertEqual(report["inventory_findings"][0]["code"], "public_inventory_unavailable")
        self.assertIsNone(report["discovered_public_repository_count"])

    def test_existing_license_file_is_not_misreported_as_missing(self) -> None:
        metadata = {**self.metadata, "license": {"spdx_id": "NOASSERTION"}}
        result = self.inspect_with(
            [],
            metadata=metadata,
            root_entries=[{"name": "LICENSE", "type": "file"}],
        )
        self.assertTrue(result["license_file_present"])
        codes = {item["code"] for item in result["findings"]}
        self.assertIn("license_spdx_unrecognized", codes)
        self.assertNotIn("license_not_declared", codes)

    def test_registry_declared_license_prevents_false_positive_for_github_noassertion(self) -> None:
        metadata = {**self.metadata, "license": {"spdx_id": "NOASSERTION"}}
        entry = {**self.entry, "license": "MIT"}
        result = self.inspect_with(
            [],
            entry=entry,
            metadata=metadata,
            root_entries=[{"name": "LICENSE", "type": "file"}],
        )
        self.assertEqual(result["license"], "MIT")
        self.assertEqual(result["license_api"], "NOASSERTION")
        codes = {item["code"] for item in result["findings"]}
        self.assertIn("license_spdx_metadata_unrecognized", codes)
        self.assertNotIn("license_spdx_unrecognized", codes)
        self.assertNotIn("license_not_declared", codes)

    def test_append_summary_writes_to_a_filesystem_path(self) -> None:
        with TemporaryDirectory() as directory:
            summary = Path(directory) / "summary.md"
            health.append_summary(summary, "Repository audit result")
            self.assertEqual(summary.read_text(encoding="utf-8"), "Repository audit result\n")


    def test_verification_matrix_distinguishes_current_and_stale_runs_by_workflow_path(self) -> None:
        target = {
            "id": "api-tests",
            "name": "API tests",
            "workflow_path": ".github/workflows/api.yml",
            "scope": "API contract tests",
            "mode": "path_scoped",
            "purpose": "quality",
        }
        old_run = {
            "workflow_id": 7,
            "id": 70,
            "path": ".github/workflows/api.yml",
            "name": "API CI",
            "head_branch": "main",
            "head_sha": "b" * 40,
            "status": "completed",
            "conclusion": "success",
            "event": "push",
            "created_at": "2026-12-18T10:00:00Z",
            "html_url": "https://github.com/blvxx/example/actions/runs/70",
        }
        stale = health.build_verification_matrix(
            [target],
            current_sha=self.sha,
            exact_sha_runs=[],
            main_branch_runs=[old_run],
        )
        self.assertEqual(stale[0]["state"], "stale")
        self.assertFalse(stale[0]["last_main_run"]["exact_sha"])
        self.assertEqual(stale[0]["last_main_run"]["head_sha"], "b" * 40)
        current = {**old_run, "head_sha": self.sha, "id": 71, "conclusion": "success"}
        fresh = health.build_verification_matrix(
            [target],
            current_sha=self.sha,
            exact_sha_runs=[current],
            main_branch_runs=[old_run, current],
        )
        self.assertEqual(fresh[0]["state"], "success")
        self.assertTrue(fresh[0]["current_sha_run"]["exact_sha"])

    def test_verification_target_without_a_historical_run_is_never_run(self) -> None:
        target = {
            "id": "not-configured-yet",
            "name": "Missing workflow evidence",
            "workflow_path": ".github/workflows/missing.yml",
            "scope": "A declared but not yet observed test suite",
            "mode": "path_scoped",
            "purpose": "quality",
        }
        matrix = health.build_verification_matrix(
            [target],
            current_sha=self.sha,
            exact_sha_runs=[],
            main_branch_runs=[],
        )
        self.assertEqual(matrix[0]["state"], "never_run")
        self.assertIsNone(matrix[0]["last_main_run"])

    def test_public_ci_status_payload_excludes_issue_and_pull_request_details(self) -> None:
        report = {
            "generated_at": "2026-12-19T12:00:00+00:00",
            "owner": "blvxx",
            "scope": "public_repositories_only",
            "private_repositories_included": False,
            "repository_count": 1,
            "discovered_public_repository_count": 1,
            "ci_counts": {"success": 1},
            "verification_counts": {"success": 1},
            "repositories": [{
                "repository": "blvxx/example",
                "visibility": "public",
                "default_branch": "main",
                "current_sha": self.sha,
                "ci_state": "success",
                "stale_pull_requests": [{"title": "private context must not appear"}],
                "stale_issues": [{"title": "issue body must not appear"}],
                "verification_matrix": [{
                    "id": "api-tests",
                    "name": "API tests",
                    "workflow_path": ".github/workflows/api.yml",
                    "scope": "API contract tests",
                    "mode": "path_scoped",
                    "purpose": "quality",
                    "state": "success",
                    "current_sha_run": {
                        "run_id": 9,
                        "head_sha": self.sha,
                        "exact_sha": True,
                        "url": "https://github.com/blvxx/example/actions/runs/9",
                    },
                    "last_main_run": None,
                }],
            }],
        }
        payload = health.build_ci_status_payload(report)
        encoded = str(payload)
        self.assertFalse(payload["private_repositories_included"])
        self.assertIn("api-tests", encoded)
        self.assertNotIn("stale_pull_requests", encoded)
        self.assertNotIn("stale_issues", encoded)
        self.assertNotIn("private context", encoded)
        self.assertNotIn("issue body", encoded)
        with self.assertRaisesRegex(ValueError, "public-only"):
            health.build_ci_status_payload({**report, "private_repositories_included": True})

    def test_ci_status_payload_refuses_incomplete_public_inventory(self) -> None:
        incomplete = {
            "scope": "public_repositories_only",
            "private_repositories_included": False,
            "repository_count": 12,
            "discovered_public_repository_count": None,
            "repositories": [
                {"repository": "blvxx/example", "state": "unknown", "findings": []}
            ],
        }
        with self.assertRaisesRegex(ValueError, "does not match the declared repository set"):
            health.build_ci_status_payload(incomplete)

        partial = {
            **incomplete,
            "discovered_public_repository_count": 12,
            "repositories": [
                {
                    "repository": "blvxx/example",
                    "visibility": "public",
                    "state": "unknown",
                    "current_sha": self.sha,
                    "verification_matrix": [],
                    "findings": [],
                }
            ] * 12,
        }
        with self.assertRaisesRegex(ValueError, "details are incomplete"):
            health.build_ci_status_payload(partial)

    def test_markdown_exposes_per_project_verification_counts_and_stale_state(self) -> None:
        markdown = health.render_markdown({
            "generated_at": "2026-12-19T12:00:00+00:00",
            "repository_count": 1,
            "finding_counts": {"error": 0, "warning": 0, "info": 0},
            "verification_counts": {"success": 1, "stale": 1},
            "repositories": [{
                "repository": "blvxx/example",
                "current_sha": self.sha,
                "ci_state": "success",
                "open_pull_request_count": 0,
                "stale_pull_request_count": 0,
                "license": "MIT",
                "findings": [],
                "verification_matrix": [
                    {"name": "Root CI", "state": "success", "last_main_run": {"conclusion": "success", "head_sha": self.sha, "url": "https://github.com/blvxx/example/actions/runs/1"}},
                    {"name": "Child API tests", "state": "stale", "last_main_run": {"conclusion": "success", "head_sha": "b" * 40, "url": "https://github.com/blvxx/example/actions/runs/2"}},
                ],
            }],
            "inventory_findings": [],
        })
        self.assertIn("Per-project verification targets", markdown)
        self.assertIn("Older-main evidence", markdown)
        self.assertIn("Child API tests", markdown)
        self.assertIn("stale", markdown)


if __name__ == "__main__":
    unittest.main()
