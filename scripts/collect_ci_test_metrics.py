#!/usr/bin/env python3
"""Collect aggregate test counts from artifacts produced by public GitHub Actions runs.

Only repositories already present in the public-only CI snapshot are queried.
The collector downloads small, explicitly report-like artifacts and publishes
aggregate counters only; test names and raw artifact contents are never written.
"""

from __future__ import annotations

import argparse
import io
import json
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
import zipfile
import xml.etree.ElementTree as ET
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

API = "https://api.github.com"
USER_AGENT = "blvxx-public-ci-test-metrics/1.0"
MAX_PAGES_PER_REPOSITORY = 20
PAGE_SIZE = 100
MAX_ARTIFACTS_PER_TARGET = 20
MAX_ARTIFACT_SIZE = 25 * 1024 * 1024
MAX_ARCHIVE_SIZE = 30 * 1024 * 1024
MAX_UNCOMPRESSED_SIZE = 80 * 1024 * 1024
MAX_ARCHIVE_FILES = 4000
REPORT_NAME_HINTS = (
    "test", "pytest", "playwright", "vitest", "junit",
    "allure", "report", "result", "evidence",
)
COUNTER_KEYS = ("total", "passed", "failed", "errors", "skipped", "flaky")


class MetricsError(RuntimeError):
    """Raised when the input snapshot or a report is structurally unsafe."""


def parse_timestamp(value: Any) -> datetime | None:
    if not isinstance(value, str) or not value.strip():
        return None
    try:
        parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        return None
    if parsed.tzinfo is None:
        return parsed.replace(tzinfo=timezone.utc)
    return parsed.astimezone(timezone.utc)


def safe_repo_name(value: Any, owner: str) -> bool:
    return isinstance(value, str) and bool(
        re.fullmatch(re.escape(owner) + r"/[A-Za-z0-9._-]+", value)
    )


def request_bytes(url: str, *, token: str | None = None, limit: int = MAX_ARCHIVE_SIZE) -> bytes:
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": USER_AGENT,
        "X-GitHub-Api-Version": "2022-11-28",
    }
    if token:
        headers["Authorization"] = "Bearer " + token
    request = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(request, timeout=40) as response:
        payload = response.read(limit + 1)
    if len(payload) > limit:
        raise MetricsError("download exceeded configured size limit")
    return payload


class _NoRedirectHandler(urllib.request.HTTPRedirectHandler):
    """Expose the signed artifact URL so credentials never cross hosts."""

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def request_artifact_bytes(
    url: str, *, token: str | None = None, limit: int = MAX_ARCHIVE_SIZE
) -> bytes:
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": USER_AGENT,
        "X-GitHub-Api-Version": "2022-11-28",
    }
    if token:
        headers["Authorization"] = "Bearer " + token

    request = urllib.request.Request(url, headers=headers)
    opener = urllib.request.build_opener(_NoRedirectHandler())
    try:
        with opener.open(request, timeout=40) as response:
            payload = response.read(limit + 1)
    except urllib.error.HTTPError as redirect:
        if redirect.code not in {301, 302, 303, 307, 308}:
            raise
        location = redirect.headers.get("Location") if redirect.headers else None
        if not location:
            raise MetricsError("artifact download redirect did not include a destination")
        signed_url = urllib.parse.urljoin(url, location)
        parsed = urllib.parse.urlsplit(signed_url)
        if parsed.scheme != "https" or not parsed.hostname or parsed.username or parsed.password:
            raise MetricsError("artifact download redirect used an unsafe destination")

        # GitHub's redirect is a short-lived signed URL. Do not forward the
        # GitHub bearer token or API headers to the external storage host.
        storage_request = urllib.request.Request(
            signed_url,
            headers={"Accept": "*/*", "User-Agent": USER_AGENT},
        )
        with urllib.request.urlopen(storage_request, timeout=40) as response:
            payload = response.read(limit + 1)

    if len(payload) > limit:
        raise MetricsError("download exceeded configured size limit")
    return payload


def request_json(url: str, *, token: str | None = None) -> Any:
    payload = request_bytes(url, token=token, limit=5 * 1024 * 1024)
    try:
        return json.loads(payload.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError) as exc:
        raise MetricsError("GitHub API returned invalid JSON") from exc


def _empty_metrics() -> dict[str, Any]:
    return {
        "total": 0,
        "passed": 0,
        "failed": 0,
        "errors": 0,
        "skipped": 0,
        "flaky": 0,
        "unique_test_cases": 0,
        "frameworks": [],
    }


def _normalise_junit_case(testcase: ET.Element, index: int, report_path: str) -> str:
    classname = testcase.attrib.get("classname", "").strip()
    name = testcase.attrib.get("name", "").strip()
    return "junit::" + report_path + "::" + classname + "::" + (name or str(index))


def parse_junit_xml(payload: bytes, report_path: str) -> dict[str, Any] | None:
    try:
        root = ET.fromstring(payload)
    except ET.ParseError:
        return None
    if root.tag not in {"testsuite", "testsuites"}:
        return None

    testcases = list(root.iter("testcase"))
    counts = Counter()
    keys: set[str] = set()
    if testcases:
        for index, testcase in enumerate(testcases):
            key = _normalise_junit_case(testcase, index, report_path)
            keys.add(key)
            if testcase.find("failure") is not None:
                counts["failed"] += 1
            elif testcase.find("error") is not None:
                counts["errors"] += 1
            elif testcase.find("skipped") is not None:
                counts["skipped"] += 1
            else:
                counts["passed"] += 1
        counts["total"] = len(testcases)
    else:
        suites = [root] if root.tag == "testsuite" else list(root.iter("testsuite"))
        for suite in suites:
            for field in ("tests", "failures", "errors", "skipped"):
                try:
                    value = int(suite.attrib.get(field, "0") or 0)
                except (TypeError, ValueError):
                    value = 0
                if field == "tests":
                    counts["total"] += value
                elif field == "failures":
                    counts["failed"] += value
                else:
                    counts[field] += value
        counts["passed"] = max(
            0, counts["total"] - counts["failed"] - counts["errors"] - counts["skipped"]
        )

    return {
        "counts": {key: int(counts.get(key, 0)) for key in COUNTER_KEYS},
        "case_keys": keys,
        "framework": "junit",
        "report_path": report_path,
    }


def _playwright_test_nodes(
    value: Any,
    *,
    inherited_file: str = "",
    inherited_titles: tuple[str, ...] = (),
):
    """Yield Playwright test executions with their parent spec title/file."""
    if isinstance(value, dict):
        location = value.get("location") if isinstance(value.get("location"), dict) else {}
        file_name = str(value.get("file") or location.get("file") or inherited_file)
        title = str(value.get("title") or "").strip()
        titles = inherited_titles + ((title,) if title and (not inherited_titles or inherited_titles[-1] != title) else ())

        tests = value.get("tests")
        if isinstance(tests, list):
            for test in tests:
                if isinstance(test, dict) and isinstance(test.get("results"), list):
                    test_location = test.get("location") if isinstance(test.get("location"), dict) else {}
                    test_file = str(test_location.get("file") or file_name)
                    test_title = str(test.get("title") or "").strip()
                    final_titles = titles + ((test_title,) if test_title and (not titles or titles[-1] != test_title) else ())
                    yield test, test_file, " › ".join(final_titles)

        for key, child in value.items():
            if key != "tests" and isinstance(child, (dict, list)):
                yield from _playwright_test_nodes(
                    child,
                    inherited_file=file_name,
                    inherited_titles=titles,
                )
    elif isinstance(value, list):
        for child in value:
            yield from _playwright_test_nodes(
                child,
                inherited_file=inherited_file,
                inherited_titles=inherited_titles,
            )


def parse_playwright_json(payload: bytes, report_path: str) -> dict[str, Any] | None:
    try:
        data = json.loads(payload.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError):
        return None
    if not isinstance(data, dict) or not isinstance(data.get("stats"), dict):
        return None
    stats = data["stats"]
    cases = list(_playwright_test_nodes(data.get("suites", [])))
    counts = Counter()
    keys: set[str] = set()
    if cases:
        for case, file_name, title_path in cases:
            # One logical spec can execute in Chromium, Firefox and WebKit.
            # Count every browser execution, but deduplicate the unique spec
            # identity without including the browser project name.
            key = "playwright::" + file_name + "::" + title_path
            keys.add(key)
            results = case.get("results") or []
            final_status = str(results[-1].get("status") or "") if results and isinstance(results[-1], dict) else ""
            expected_status = str(case.get("expectedStatus") or "passed")
            if final_status == "skipped":
                counts["skipped"] += 1
            elif final_status == expected_status:
                counts["passed"] += 1
                if any(
                    isinstance(result, dict) and str(result.get("status") or "") != expected_status
                    for result in results[:-1]
                ):
                    counts["flaky"] += 1
            else:
                counts["failed"] += 1
        counts["total"] = counts["passed"] + counts["failed"] + counts["skipped"]
    else:
        try:
            expected = int(stats.get("expected", 0) or 0)
            unexpected = int(stats.get("unexpected", 0) or 0)
            skipped = int(stats.get("skipped", 0) or 0)
            flaky = int(stats.get("flaky", 0) or 0)
        except (TypeError, ValueError):
            return None
        counts.update({
            "passed": expected,
            "failed": unexpected,
            "skipped": skipped,
            "flaky": flaky,
            "total": expected + unexpected + skipped,
        })
    counts["errors"] = 0
    return {
        "counts": {key: int(counts.get(key, 0)) for key in COUNTER_KEYS},
        "case_keys": keys,
        "framework": "playwright",
        "report_path": report_path,
    }


def parse_vitest_json(payload: bytes, report_path: str) -> dict[str, Any] | None:
    try:
        data = json.loads(payload.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError):
        return None
    if not isinstance(data, dict) or "numTotalTests" not in data:
        return None
    try:
        total = int(data.get("numTotalTests", 0) or 0)
        passed = int(data.get("numPassedTests", 0) or 0)
        failed = int(data.get("numFailedTests", 0) or 0)
        pending = int(data.get("numPendingTests", 0) or 0)
        todo = int(data.get("numTodoTests", 0) or 0)
    except (TypeError, ValueError):
        return None
    keys: set[str] = set()
    for suite in data.get("testResults", []) if isinstance(data.get("testResults"), list) else []:
        if not isinstance(suite, dict):
            continue
        file_name = str(suite.get("name") or suite.get("url") or suite.get("fileName") or "")
        assertions = suite.get("assertionResults")
        if isinstance(assertions, list):
            for assertion in assertions:
                if isinstance(assertion, dict):
                    title = str(assertion.get("fullName") or assertion.get("title") or "")
                    keys.add("vitest::" + file_name + "::" + title)
    return {
        "counts": {
            "total": total,
            "passed": passed,
            "failed": failed,
            "errors": 0,
            "skipped": pending + todo,
            "flaky": 0,
        },
        "case_keys": keys,
        "framework": "vitest",
        "report_path": report_path,
    }


def parse_allure_results(files: list[tuple[str, bytes]]) -> dict[str, Any] | None:
    results: list[tuple[str, str]] = []
    for path, payload in files:
        if "/allure-results/" not in "/" + path or not path.endswith("-result.json"):
            continue
        try:
            item = json.loads(payload.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            continue
        if not isinstance(item, dict):
            continue
        status = str(item.get("status") or "unknown").lower()
        full_name = str(item.get("fullName") or item.get("name") or path)
        results.append((full_name, status))
    if not results:
        return None
    counts = Counter()
    keys: set[str] = set()
    for index, (name, status) in enumerate(results):
        keys.add("allure::" + name)
        if status == "passed":
            counts["passed"] += 1
        elif status == "failed":
            counts["failed"] += 1
        elif status == "broken":
            counts["errors"] += 1
        elif status == "skipped":
            counts["skipped"] += 1
        else:
            counts["errors"] += 1
    counts["total"] = len(results)
    return {
        "counts": {key: int(counts.get(key, 0)) for key in COUNTER_KEYS},
        "case_keys": keys,
        "framework": "allure",
        "report_path": "allure-results/",
    }


def parse_artifact_zip(payload: bytes) -> dict[str, Any]:
    if len(payload) > MAX_ARCHIVE_SIZE:
        raise MetricsError("artifact archive exceeds configured size limit")
    try:
        archive = zipfile.ZipFile(io.BytesIO(payload))
    except (zipfile.BadZipFile, OSError) as exc:
        raise MetricsError("artifact is not a valid ZIP archive") from exc

    with archive:
        infos = archive.infolist()
        if len(infos) > MAX_ARCHIVE_FILES:
            raise MetricsError("artifact contains too many files")
        uncompressed_total = sum(info.file_size for info in infos)
        if uncompressed_total > MAX_UNCOMPRESSED_SIZE:
            raise MetricsError("artifact expands beyond configured size limit")
        xml_reports: list[dict[str, Any]] = []
        playwright_reports: list[dict[str, Any]] = []
        vitest_reports: list[dict[str, Any]] = []
        allure_files: list[tuple[str, bytes]] = []
        malformed: list[str] = []
        for info in infos:
            if info.is_dir() or info.file_size > 8 * 1024 * 1024:
                continue
            name = info.filename
            lower = name.lower()
            if not lower.endswith((".xml", ".json")):
                continue
            try:
                raw = archive.read(info)
            except (OSError, RuntimeError, zipfile.BadZipFile):
                malformed.append(name)
                continue
            if lower.endswith(".xml"):
                parsed = parse_junit_xml(raw, name)
                if parsed:
                    xml_reports.append(parsed)
            elif "playwright" in lower and lower.endswith(".json"):
                parsed = parse_playwright_json(raw, name)
                if parsed:
                    playwright_reports.append(parsed)
            elif "vitest" in lower and lower.endswith(".json"):
                parsed = parse_vitest_json(raw, name)
                if parsed:
                    vitest_reports.append(parsed)
            elif name.startswith("allure-results/") and name.endswith("-result.json"):
                allure_files.append((name, raw))

    selected = xml_reports if xml_reports else []
    selected.extend(playwright_reports)
    selected.extend(vitest_reports)
    if not xml_reports:
        allure = parse_allure_results(allure_files)
        if allure:
            selected.append(allure)

    totals = Counter()
    case_keys: set[str] = set()
    frameworks: set[str] = set()
    report_paths: list[str] = []
    for report in selected:
        totals.update(report["counts"])
        case_keys.update(report["case_keys"])
        frameworks.add(report["framework"])
        report_paths.append(report["report_path"])
    return {
        "counts": {key: int(totals.get(key, 0)) for key in COUNTER_KEYS},
        "case_keys": case_keys,
        "frameworks": sorted(frameworks),
        "report_files": sorted(set(report_paths)),
        "parse_warnings": len(malformed),
        "supported_reports": len(selected),
    }


def list_repository_artifacts(
    repo: str,
    target_runs: dict[int, dict[str, Any]],
    *,
    token: str | None = None,
) -> tuple[dict[int, list[dict[str, Any]]], str | None]:
    wanted = set(target_runs)
    found: dict[int, list[dict[str, Any]]] = {run_id: [] for run_id in wanted}
    if not wanted:
        return found, None
    run_dates = [
        parse_timestamp(run.get("created_at"))
        for run in target_runs.values()
        if parse_timestamp(run.get("created_at")) is not None
    ]
    oldest_target = min(run_dates) if run_dates else None
    for page in range(1, MAX_PAGES_PER_REPOSITORY + 1):
        url = f"{API}/repos/{repo}/actions/artifacts?per_page={PAGE_SIZE}&page={page}"
        try:
            data = request_json(url, token=token)
        except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError, MetricsError) as exc:
            code = getattr(exc, "code", None)
            reason = f"HTTP {code}" if code else type(exc).__name__
            return found, "artifact metadata unavailable (" + reason + ")"
        artifacts = data.get("artifacts", []) if isinstance(data, dict) else []
        if not isinstance(artifacts, list):
            return found, "artifact metadata response was malformed"
        dates: list[datetime] = []
        for artifact in artifacts:
            if not isinstance(artifact, dict):
                continue
            created = parse_timestamp(artifact.get("created_at"))
            if created:
                dates.append(created)
            workflow_run = artifact.get("workflow_run")
            run_id = workflow_run.get("id") if isinstance(workflow_run, dict) else None
            if isinstance(run_id, int) and run_id in wanted:
                found[run_id].append(artifact)
        if wanted.issubset({run_id for run_id, items in found.items() if items}):
            break
        if len(artifacts) < PAGE_SIZE:
            break
        if oldest_target and dates and min(dates) < oldest_target:
            break
    return found, None


def _artifact_is_report_like(artifact: dict[str, Any]) -> bool:
    name = str(artifact.get("name") or "").casefold()
    return any(hint in name for hint in REPORT_NAME_HINTS)


def _safe_download_url(repo: str, artifact: dict[str, Any]) -> str | None:
    artifact_id = artifact.get("id")
    url = artifact.get("archive_download_url")
    expected = f"{API}/repos/{repo}/actions/artifacts/{artifact_id}/zip"
    if not isinstance(artifact_id, int) or url != expected:
        return None
    return url


def collect_target_metrics(
    repo: str,
    target: dict[str, Any],
    artifact_map: dict[int, list[dict[str, Any]]],
    token: str | None,
) -> dict[str, Any]:
    target_id = target.get("id")
    purpose = target.get("purpose")
    if purpose != "quality":
        return {"target_id": target_id, "status": "not_applicable", "metrics": None}

    run = target.get("current_sha_run") or target.get("last_main_run")
    if not isinstance(run, dict) or not isinstance(run.get("run_id"), int):
        return {"target_id": target_id, "status": "no_run", "metrics": None}
    run_summary = {
        "run_id": run.get("run_id"),
        "head_sha": run.get("head_sha"),
        "exact_sha": bool(run.get("exact_sha")),
        "created_at": run.get("created_at"),
        "url": run.get("url"),
        "conclusion": run.get("conclusion"),
    }
    if run.get("status") != "completed":
        return {
            "target_id": target_id,
            "status": "in_progress",
            "run": run_summary,
            "metrics": None,
        }

    all_artifacts = [
        item for item in artifact_map.get(run["run_id"], [])
        if item.get("expired") is False
        and isinstance(item.get("size_in_bytes"), int)
        and item["size_in_bytes"] > 0
    ]
    oversized_artifacts = sum(
        1 for item in all_artifacts if item["size_in_bytes"] > MAX_ARTIFACT_SIZE
    )
    artifacts = [
        item for item in all_artifacts
        if item["size_in_bytes"] <= MAX_ARTIFACT_SIZE
    ]
    artifacts.sort(key=lambda item: str(item.get("created_at") or ""))
    artifacts = artifacts[-MAX_ARTIFACTS_PER_TARGET:]
    if not artifacts:
        return {
            "target_id": target_id,
            "status": "artifact_too_large" if oversized_artifacts else "no_artifacts",
            "run": run_summary,
            "artifact_count": len(all_artifacts),
            "oversized_artifacts": oversized_artifacts,
            "metrics": None,
        }

    totals = Counter()
    unique_cases: set[str] = set()
    frameworks: set[str] = set()
    report_files: set[str] = set()
    downloaded = 0
    parsed_artifacts = 0
    failed_downloads = 0
    download_errors: Counter[str] = Counter()
    parse_warnings = 0
    for artifact in artifacts:
        url = _safe_download_url(repo, artifact)
        if not url:
            failed_downloads += 1
            download_errors["invalid_artifact_download_url"] += 1
            continue
        try:
            # The ZIP endpoint requires Actions: read for fine-grained PATs.
            # Do not retry anonymously after an authentication/permission
            # failure: preserve the last validated metrics instead.
            if token:
                archive_bytes = request_artifact_bytes(url, token=token, limit=MAX_ARCHIVE_SIZE)
            else:
                archive_bytes = request_artifact_bytes(url, limit=MAX_ARCHIVE_SIZE)
            downloaded += 1
            parsed = parse_artifact_zip(archive_bytes)
        except urllib.error.HTTPError as exc:
            failed_downloads += 1
            error_host = urllib.parse.urlsplit(exc.url or "").hostname or "unknown"
            download_errors[f"http_{exc.code}@{error_host}"] += 1
            continue
        except urllib.error.URLError:
            failed_downloads += 1
            download_errors["network_error"] += 1
            continue
        except TimeoutError:
            failed_downloads += 1
            download_errors["timeout"] += 1
            continue
        except MetricsError:
            failed_downloads += 1
            download_errors["invalid_or_oversized_zip"] += 1
            continue
        if parsed["supported_reports"]:
            parsed_artifacts += 1
            totals.update(parsed["counts"])
            unique_cases.update(parsed["case_keys"])
            frameworks.update(parsed["frameworks"])
            report_files.update(parsed["report_files"])
        parse_warnings += parsed["parse_warnings"]

    if totals.get("total", 0) <= 0:
        status = "download_unavailable" if failed_downloads and not downloaded else "no_supported_report"
        return {
            "target_id": target_id,
            "status": status,
            "run": run_summary,
            "artifact_count": len(all_artifacts),
            "oversized_artifacts": oversized_artifacts,
            "download_attempts": len(artifacts),
            "downloaded_artifacts": downloaded,
            "failed_downloads": failed_downloads,
            "download_errors": dict(sorted(download_errors.items())),
            "parse_warnings": parse_warnings,
            "metrics": None,
        }

    status = "partial" if failed_downloads or parse_warnings else "available"
    metrics = {
        "total": int(totals.get("total", 0)),
        "passed": int(totals.get("passed", 0)),
        "failed": int(totals.get("failed", 0)),
        "errors": int(totals.get("errors", 0)),
        "skipped": int(totals.get("skipped", 0)),
        "flaky": int(totals.get("flaky", 0)),
        "unique_test_cases": len(unique_cases),
        "frameworks": sorted(frameworks),
    }
    return {
        "target_id": target_id,
        "status": status,
        "run": run_summary,
        "artifact_count": len(all_artifacts),
        "oversized_artifacts": oversized_artifacts,
        "download_attempts": len(artifacts),
        "downloaded_artifacts": downloaded,
        "failed_downloads": failed_downloads,
        "download_errors": dict(sorted(download_errors.items())),
        "parsed_artifacts": parsed_artifacts,
        "parse_warnings": parse_warnings,
        "report_files": sorted(report_files)[:30],
        "metrics": metrics,
    }


def collect_metrics(snapshot: dict[str, Any], *, token: str | None = None) -> dict[str, Any]:
    owner = str(snapshot.get("owner") or "blvxx")
    if (
        snapshot.get("schema_version") != 1
        or snapshot.get("scope") != "public_repositories_only"
        or snapshot.get("private_repositories_included") is not False
    ):
        raise MetricsError("refusing to collect metrics from a non-public or unsupported CI snapshot")
    repositories = snapshot.get("repositories")
    if not isinstance(repositories, list) or not repositories:
        raise MetricsError("public CI snapshot has no repositories")
    if snapshot.get("repository_count") != len(repositories):
        raise MetricsError("public CI snapshot repository_count is inconsistent")
    for item in repositories:
        if not isinstance(item, dict) or not safe_repo_name(item.get("repository"), owner):
            raise MetricsError("CI snapshot contains a repository outside the configured public owner")

    output_repositories: list[dict[str, Any]] = []
    summary = Counter()
    artifact_download_attempts = 0
    successful_artifact_downloads = 0
    aggregate_download_errors: Counter[str] = Counter()
    artifact_metadata_attempts = 0
    artifact_metadata_failures = 0
    aggregate_metadata_errors: Counter[str] = Counter()
    for repo_data in repositories:
        repo = repo_data["repository"]
        targets = repo_data.get("verification_targets")
        if not isinstance(targets, list):
            raise MetricsError(f"{repo}: verification_targets is not an array")
        target_runs: dict[int, dict[str, Any]] = {}
        for target in targets:
            run = target.get("current_sha_run") or target.get("last_main_run")
            if isinstance(run, dict) and isinstance(run.get("run_id"), int):
                target_runs[run["run_id"]] = run
        artifact_map, listing_error = list_repository_artifacts(repo, target_runs, token=token)
        if target_runs:
            artifact_metadata_attempts += 1
            if listing_error:
                artifact_metadata_failures += 1
                aggregate_metadata_errors[listing_error] += 1
        output_targets = []
        for target in targets:
            result = collect_target_metrics(repo, target, artifact_map, token)
            artifact_download_attempts += int(result.get("download_attempts", 0))
            successful_artifact_downloads += int(result.get("downloaded_artifacts", 0))
            if isinstance(result.get("download_errors"), dict):
                aggregate_download_errors.update(result["download_errors"])
            if listing_error and target.get("purpose") == "quality" and result.get("status") in {"no_artifacts", "no_supported_report"}:
                result["status"] = "artifacts_unavailable"
                result["detail"] = listing_error
            metrics = result.get("metrics")
            if isinstance(metrics, dict):
                summary["targets_with_reports"] += 1
                for key in COUNTER_KEYS:
                    summary["total_test_executions" if key == "total" else key] += int(metrics.get(key, 0))
            output_targets.append(result)
        output_repositories.append({
            "repository": repo,
            "targets": output_targets,
        })

    if artifact_metadata_attempts > 0 and artifact_metadata_failures == artifact_metadata_attempts:
        raise MetricsError(
            "Artifact metadata listing failed for every public repository with eligible runs; "
            "refusing to publish an incomplete test-metrics snapshot. "
            f"Observed listing errors: {dict(sorted(aggregate_metadata_errors.items()))}."
        )

    if artifact_download_attempts > 0 and successful_artifact_downloads == 0:
        raise MetricsError(
            "All eligible public artifact ZIP downloads failed; refusing to publish an empty test-metrics snapshot. "
            "Check the Actions: read scope of PUBLIC_REPO_ACTIONS_READ_TOKEN and the target repository selection. "
            f"Observed download errors: {dict(sorted(aggregate_download_errors.items())) or {'unknown': 1}}."
        )

    return {
        "schema_version": 1,
        "generated_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "source_snapshot_generated_at": snapshot.get("generated_at"),
        "owner": owner,
        "scope": "public_repositories_only",
        "private_repositories_included": False,
        "repository_count": len(output_repositories),
        "target_count": sum(len(item["targets"]) for item in output_repositories),
        "summary": {
            "targets_with_reports": int(summary.get("targets_with_reports", 0)),
            "total_test_executions": int(summary.get("total_test_executions", 0)),
            "passed": int(summary.get("passed", 0)),
            "failed": int(summary.get("failed", 0)),
            "errors": int(summary.get("errors", 0)),
            "skipped": int(summary.get("skipped", 0)),
            "flaky": int(summary.get("flaky", 0)),
        },
        "repositories": output_repositories,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--snapshot", type=Path, default=Path("docs/ci-status.json"))
    parser.add_argument("--output", type=Path, default=Path("docs/ci-test-metrics.json"))
    parser.add_argument("--token-env", default="GITHUB_TOKEN")
    args = parser.parse_args()
    try:
        snapshot = json.loads(args.snapshot.read_text(encoding="utf-8"))
        token = __import__("os").environ.get(args.token_env) or None
        result = collect_metrics(snapshot, token=token)
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(json.dumps(result, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    except (OSError, UnicodeDecodeError, json.JSONDecodeError, MetricsError) as exc:
        print(f"ERROR: cannot publish CI test metrics: {exc}", file=sys.stderr)
        return 1
    summary = result["summary"]
    print(
        "OK: public CI test metrics collected for "
        f"{result['repository_count']} repositories and {result['target_count']} targets; "
        f"{summary['targets_with_reports']} targets have report data, "
        f"{summary['total_test_executions']} test executions "
        f"({summary['passed']} passed, {summary['failed']} failed, "
        f"{summary['errors']} errors, {summary['skipped']} skipped, {summary['flaky']} flaky)."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
