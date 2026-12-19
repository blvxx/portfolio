from __future__ import annotations

import importlib.util
import io
import json
import unittest
import zipfile
from pathlib import Path
from unittest.mock import Mock, patch

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "collect_ci_test_metrics.py"
SPEC = importlib.util.spec_from_file_location("ci_test_metrics", SCRIPT)
assert SPEC is not None and SPEC.loader is not None
metrics = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(metrics)


class CITestMetricsTests(unittest.TestCase):
    def test_junit_counts_passed_failed_errors_and_skipped(self) -> None:
        report = b"""<?xml version="1.0"?>
        <testsuites><testsuite tests="4" failures="1" errors="1" skipped="1">
          <testcase classname="suite" name="passed"/>
          <testcase classname="suite" name="failed"><failure/></testcase>
          <testcase classname="suite" name="error"><error/></testcase>
          <testcase classname="suite" name="skipped"><skipped/></testcase>
        </testsuite></testsuites>"""
        parsed = metrics.parse_junit_xml(report, "pytest.xml")
        self.assertIsNotNone(parsed)
        self.assertEqual(
            parsed["counts"],
            {"total": 4, "passed": 1, "failed": 1, "errors": 1, "skipped": 1, "flaky": 0},
        )
        self.assertEqual(len(parsed["case_keys"]), 4)

    def test_junit_unique_keys_keep_separate_report_files_distinct(self) -> None:
        xml = b'<testsuite tests="1"><testcase name="test_same_name"/></testsuite>'
        first = metrics.parse_junit_xml(xml, "scenario-a.xml")
        second = metrics.parse_junit_xml(xml, "scenario-b.xml")
        self.assertIsNotNone(first)
        self.assertIsNotNone(second)
        self.assertNotEqual(first["case_keys"], second["case_keys"])

    def test_coverage_xml_is_not_mistaken_for_junit(self) -> None:
        self.assertIsNone(
            metrics.parse_junit_xml(b'<coverage lines-valid="10" />', "coverage.xml")
        )

    def test_playwright_uses_final_attempt_and_marks_flaky(self) -> None:
        payload = {
            "stats": {"expected": 2, "unexpected": 1, "skipped": 1, "flaky": 1},
            "suites": [{
                "title": "checkout",
                "file": "checkout.spec.ts",
                "tests": [
                    {
                        "title": "passed",
                        "projectName": "chromium",
                        "expectedStatus": "passed",
                        "location": {"file": "checkout.spec.ts"},
                        "results": [{"status": "passed"}],
                    },
                    {
                        "title": "flaky",
                        "projectName": "chromium",
                        "expectedStatus": "passed",
                        "location": {"file": "checkout.spec.ts"},
                        "results": [{"status": "failed"}, {"status": "passed"}],
                    },
                    {
                        "title": "failed",
                        "projectName": "chromium",
                        "expectedStatus": "passed",
                        "location": {"file": "checkout.spec.ts"},
                        "results": [{"status": "failed"}],
                    },
                    {
                        "title": "skipped",
                        "projectName": "chromium",
                        "expectedStatus": "passed",
                        "location": {"file": "checkout.spec.ts"},
                        "results": [{"status": "skipped"}],
                    },
                ],
            }],
        }
        parsed = metrics.parse_playwright_json(
            json.dumps(payload).encode("utf-8"), "test-results/playwright-results.json"
        )
        self.assertIsNotNone(parsed)
        self.assertEqual(parsed["counts"]["total"], 4)
        self.assertEqual(parsed["counts"]["passed"], 2)
        self.assertEqual(parsed["counts"]["failed"], 1)
        self.assertEqual(parsed["counts"]["skipped"], 1)
        self.assertEqual(parsed["counts"]["flaky"], 1)

    def test_playwright_counts_each_browser_execution_but_deduplicates_specs(self) -> None:
        specs = []
        for title in ("shows first task", "adds task"):
            specs.append({
                "title": title,
                "file": "todo.spec.js",
                "tests": [
                    {
                        "projectName": browser,
                        "expectedStatus": "passed",
                        "results": [{"status": "passed"}],
                    }
                    for browser in ("chromium", "firefox", "webkit")
                ],
            })
        payload = {
            "stats": {"expected": 6, "unexpected": 0, "skipped": 0, "flaky": 0},
            "suites": [{"title": "todo.spec.js", "file": "todo.spec.js", "specs": specs}],
        }
        parsed = metrics.parse_playwright_json(
            json.dumps(payload).encode("utf-8"), "test-results/playwright-results.json"
        )
        self.assertIsNotNone(parsed)
        self.assertEqual(parsed["counts"]["total"], 6)
        self.assertEqual(parsed["counts"]["passed"], 6)
        self.assertEqual(len(parsed["case_keys"]), 2)

    def test_vitest_reads_summary_and_unique_assertions(self) -> None:
        payload = {
            "numTotalTests": 3,
            "numPassedTests": 2,
            "numFailedTests": 0,
            "numPendingTests": 1,
            "numTodoTests": 0,
            "testResults": [{
                "name": "src/domain.test.ts",
                "assertionResults": [
                    {"fullName": "domain creates a task"},
                    {"fullName": "domain rejects blank title"},
                ],
            }],
        }
        parsed = metrics.parse_vitest_json(
            json.dumps(payload).encode("utf-8"), "unit-test-results/vitest-results.json"
        )
        self.assertIsNotNone(parsed)
        self.assertEqual(parsed["counts"]["total"], 3)
        self.assertEqual(parsed["counts"]["passed"], 2)
        self.assertEqual(parsed["counts"]["skipped"], 1)
        self.assertEqual(len(parsed["case_keys"]), 2)

    def test_artifact_prefers_junit_over_duplicate_allure_results(self) -> None:
        archive_buffer = io.BytesIO()
        junit = b"""<testsuite tests="1" failures="0" errors="0" skipped="0">
          <testcase classname="tests.test_api" name="test_health"/>
        </testsuite>"""
        allure = json.dumps({
            "name": "test_health",
            "fullName": "tests.test_api#test_health",
            "status": "passed",
        }).encode("utf-8")
        with zipfile.ZipFile(archive_buffer, "w") as archive:
            archive.writestr("reports/junit.xml", junit)
            archive.writestr("allure-results/result-result.json", allure)
        parsed = metrics.parse_artifact_zip(archive_buffer.getvalue())
        self.assertEqual(parsed["counts"]["total"], 1)
        self.assertEqual(parsed["frameworks"], ["junit"])

    def test_non_public_snapshot_is_rejected(self) -> None:
        with self.assertRaises(metrics.MetricsError):
            metrics.collect_metrics({
                "schema_version": 1,
                "owner": "blvxx",
                "scope": "public_repositories_only",
                "private_repositories_included": True,
                "repository_count": 1,
                "repositories": [{"repository": "blvxx/example", "verification_targets": []}],
            })

    def test_artifact_listing_uses_the_configured_token(self) -> None:
        artifact = {
            "id": 654,
            "name": "pytest-report",
            "expired": False,
            "size_in_bytes": 1000,
            "created_at": "2026-12-19T12:00:00Z",
            "archive_download_url": "https://api.github.com/repos/blvxx/example/actions/artifacts/654/zip",
            "workflow_run": {"id": 321},
        }
        payload = json.dumps({"artifacts": [artifact]}).encode("utf-8")
        target_runs = {321: {"created_at": "2026-12-19T11:00:00Z"}}
        url = "https://api.github.com/repos/blvxx/example/actions/artifacts?per_page=100&page=1"

        with patch.object(metrics, "request_bytes", return_value=payload) as request:
            found, error = metrics.list_repository_artifacts(
                "blvxx/example", target_runs, token="test-token"
            )

        self.assertIsNone(error)
        self.assertEqual(found[321], [artifact])
        request.assert_called_once_with(
            url, token="test-token", limit=5 * 1024 * 1024
        )

    def test_artifact_redirect_does_not_forward_github_token_to_storage(self) -> None:
        api_url = "https://api.github.com/repos/blvxx/example/actions/artifacts/654/zip"
        signed_url = "https://productionresultssa1.blob.core.windows.net/actions-results/archive?sig=private"
        redirect = __import__("urllib.error", fromlist=["HTTPError"]).HTTPError(
            api_url, 302, "Found", {"Location": signed_url}, None
        )
        opener = Mock()
        opener.open.side_effect = redirect

        with (
            patch.object(metrics.urllib.request, "build_opener", return_value=opener),
            patch.object(
                metrics.urllib.request, "urlopen", return_value=io.BytesIO(b"archive")
            ) as storage_open,
        ):
            payload = metrics.request_artifact_bytes(api_url, token="test-token")

        self.assertEqual(payload, b"archive")
        initial_request = opener.open.call_args.args[0]
        self.assertEqual(initial_request.headers["Authorization"], "Bearer test-token")
        storage_request = storage_open.call_args.args[0]
        self.assertNotIn("Authorization", storage_request.headers)
        self.assertNotIn("sig=private", json.dumps(storage_request.headers))

    def test_collector_fails_closed_when_all_artifact_metadata_requests_fail(self) -> None:
        snapshot = {
            "schema_version": 1,
            "owner": "blvxx",
            "scope": "public_repositories_only",
            "private_repositories_included": False,
            "repository_count": 1,
            "repositories": [{
                "repository": "blvxx/example",
                "verification_targets": [{
                    "id": "unit-tests",
                    "purpose": "quality",
                    "current_sha_run": {
                        "run_id": 321,
                        "status": "completed",
                        "conclusion": "success",
                        "head_sha": "d" * 40,
                        "exact_sha": True,
                    },
                }],
            }],
        }
        with patch.object(
            metrics,
            "list_repository_artifacts",
            return_value=({321: []}, "artifact metadata unavailable (HTTP 403)"),
        ):
            with self.assertRaisesRegex(
                metrics.MetricsError, "Artifact metadata listing failed for every public repository"
            ):
                metrics.collect_metrics(snapshot, token="test-token")

    def test_download_errors_include_redirect_host_without_url_or_query(self) -> None:
        artifact = {
            "id": 654,
            "name": "pytest-report",
            "expired": False,
            "size_in_bytes": 1000,
            "archive_download_url": "https://api.github.com/repos/blvxx/example/actions/artifacts/654/zip",
        }
        redirected_url = "https://pipelines.actions.githubusercontent.com/signed/path?token=do-not-log"
        denied = __import__("urllib.error", fromlist=["HTTPError"]).HTTPError(
            redirected_url, 401, "Unauthorized", {}, None
        )
        target = {
            "id": "unit-tests",
            "purpose": "quality",
            "current_sha_run": {
                "run_id": 321,
                "status": "completed",
                "conclusion": "success",
                "head_sha": "e" * 40,
                "exact_sha": True,
            },
        }
        with patch.object(metrics, "request_artifact_bytes", side_effect=denied):
            result = metrics.collect_target_metrics(
                "blvxx/example", target, {321: [artifact]}, token="test-token"
            )
        self.assertEqual(
            result["download_errors"],
            {"http_401@pipelines.actions.githubusercontent.com": 1},
        )
        self.assertNotIn("do-not-log", json.dumps(result))

    def test_collector_fails_closed_when_all_artifact_downloads_are_denied(self) -> None:
        snapshot = {
            "schema_version": 1,
            "owner": "blvxx",
            "scope": "public_repositories_only",
            "private_repositories_included": False,
            "repository_count": 1,
            "repositories": [{
                "repository": "blvxx/example",
                "verification_targets": [{
                    "id": "unit-tests",
                    "purpose": "quality",
                    "current_sha_run": {
                        "run_id": 321,
                        "status": "completed",
                        "conclusion": "success",
                        "head_sha": "c" * 40,
                        "exact_sha": True,
                    },
                }],
            }],
        }
        artifact = {
            "id": 654,
            "name": "pytest-report",
            "expired": False,
            "size_in_bytes": 1000,
            "archive_download_url": "https://api.github.com/repos/blvxx/example/actions/artifacts/654/zip",
        }
        denied = __import__("urllib.error", fromlist=["HTTPError"]).HTTPError(
            artifact["archive_download_url"], 404, "Not Found", {}, None
        )
        with (
            patch.object(metrics, "list_repository_artifacts", return_value=({321: [artifact]}, None)),
            patch.object(metrics, "request_artifact_bytes", side_effect=denied),
        ):
            with self.assertRaisesRegex(metrics.MetricsError, "All eligible public artifact ZIP downloads failed"):
                metrics.collect_metrics(snapshot, token="test-token")

    def test_missing_artifact_is_not_reported_as_zero_tests(self) -> None:
        snapshot = {
            "schema_version": 1,
            "owner": "blvxx",
            "scope": "public_repositories_only",
            "private_repositories_included": False,
            "repository_count": 1,
            "repositories": [{
                "repository": "blvxx/example",
                "verification_targets": [{
                    "id": "unit-tests",
                    "purpose": "quality",
                    "current_sha_run": {
                        "run_id": 123,
                        "status": "completed",
                        "conclusion": "success",
                        "head_sha": "a" * 40,
                        "exact_sha": True,
                    },
                }],
            }],
        }
        with patch.object(metrics, "list_repository_artifacts", return_value=({123: []}, None)):
            result = metrics.collect_metrics(snapshot)
        target = result["repositories"][0]["targets"][0]
        self.assertEqual(target["status"], "no_artifacts")
        self.assertIsNone(target["metrics"])
        self.assertEqual(result["summary"]["targets_with_reports"], 0)
        self.assertEqual(result["summary"]["total_test_executions"], 0)

    def test_oversized_artifact_is_not_treated_as_missing_or_downloaded(self) -> None:
        target = {
            "id": "windows-build",
            "purpose": "quality",
            "current_sha_run": {
                "run_id": 321,
                "status": "completed",
                "conclusion": "success",
                "head_sha": "b" * 40,
                "exact_sha": True,
            },
        }
        artifact = {
            "id": 654,
            "name": "large-build-and-test-evidence",
            "expired": False,
            "size_in_bytes": metrics.MAX_ARTIFACT_SIZE + 1,
            "archive_download_url": "https://api.github.com/repos/blvxx/example/actions/artifacts/654/zip",
        }
        with patch.object(metrics, "request_artifact_bytes") as download:
            result = metrics.collect_target_metrics(
                "blvxx/example", target, {321: [artifact]}, token="test-token"
            )
        self.assertEqual(result["status"], "artifact_too_large")
        self.assertEqual(result["artifact_count"], 1)
        self.assertEqual(result["oversized_artifacts"], 1)
        self.assertIsNone(result["metrics"])
        download.assert_not_called()

    def test_report_artifact_is_matched_to_run_and_aggregated(self) -> None:
        archive_buffer = io.BytesIO()
        junit = b"""<testsuite tests="2" failures="0" errors="0" skipped="1">
          <testcase classname="suite" name="passed"/>
          <testcase classname="suite" name="skipped"><skipped/></testcase>
        </testsuite>"""
        with zipfile.ZipFile(archive_buffer, "w") as archive:
            archive.writestr("pytest.xml", junit)
        target = {
            "id": "unit-tests",
            "purpose": "quality",
            "current_sha_run": {
                "run_id": 123,
                "status": "completed",
                "conclusion": "success",
                "head_sha": "a" * 40,
                "exact_sha": True,
            },
        }
        artifact = {
            "id": 456,
            "name": "pytest-report",
            "expired": False,
            "size_in_bytes": 1000,
            "archive_download_url": "https://api.github.com/repos/blvxx/example/actions/artifacts/456/zip",
        }
        with patch.object(metrics, "request_artifact_bytes", return_value=archive_buffer.getvalue()) as download:
            result = metrics.collect_target_metrics(
                "blvxx/example", target, {123: [artifact]}, token="test-token"
            )
        download.assert_called_once_with(
            artifact["archive_download_url"],
            token="test-token",
            limit=metrics.MAX_ARCHIVE_SIZE,
        )
        self.assertEqual(result["status"], "available")
        self.assertEqual(result["metrics"]["total"], 2)
        self.assertEqual(result["metrics"]["passed"], 1)
        self.assertEqual(result["metrics"]["skipped"], 1)
        self.assertEqual(result["metrics"]["unique_test_cases"], 2)


if __name__ == "__main__":
    unittest.main()
