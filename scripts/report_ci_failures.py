#!/usr/bin/env python3
"""Create or refresh one portfolio issue for exact-current-main CI failures."""

from __future__ import annotations

import argparse
import json
import os
import sys
from pathlib import Path
from typing import Any
from urllib.error import HTTPError, URLError
from urllib.parse import quote
from urllib.request import Request, urlopen

API = "https://api.github.com"
USER_AGENT = "blvxx-current-main-ci-failure-reporter/1.0"
LABEL = "automation:ci-failure"
LABEL_COLOR = "D73A4A"
START_MARKER = "<!-- ci-failure-report:start -->"
END_MARKER = "<!-- ci-failure-report:end -->"
FAILED_CONCLUSIONS = {"failure", "timed_out", "action_required", "startup_failure"}


def api_request(method: str, path: str, token: str, payload: dict[str, Any] | None = None) -> Any:
    """Call the GitHub REST API without logging credentials."""
    headers = {
        "Accept": "application/vnd.github+json",
        "Authorization": "Bearer " + token,
        "User-Agent": USER_AGENT,
        "X-GitHub-Api-Version": "2022-11-28",
    }
    data = None
    if payload is not None:
        headers["Content-Type"] = "application/json"
        data = json.dumps(payload).encode("utf-8")
    request = Request(API + path, data=data, headers=headers, method=method)
    try:
        with urlopen(request, timeout=20) as response:
            raw = response.read()
            return json.loads(raw.decode("utf-8")) if raw else {}
    except HTTPError as error:
        detail = error.read().decode("utf-8", errors="replace")[:500]
        raise RuntimeError(f"GitHub API {method} {path} failed with HTTP {error.code}: {detail}") from error
    except (URLError, TimeoutError) as error:
        raise RuntimeError(f"GitHub API request failed: {type(error).__name__}") from error


def collect_current_main_failures(snapshot: dict[str, Any]) -> list[dict[str, Any]]:
    """Extract failures on the exact current default-branch SHA only."""
    if snapshot.get("scope") != "public_repositories_only":
        raise ValueError("Snapshot is not explicitly public-only.")
    if snapshot.get("private_repositories_included") is not False:
        raise ValueError("Snapshot does not explicitly exclude private repositories.")
    if snapshot.get("owner") != "blvxx":
        raise ValueError("Snapshot owner is not blvxx.")

    repositories = snapshot.get("repositories")
    if not isinstance(repositories, list) or snapshot.get("repository_count") != len(repositories):
        raise ValueError("Snapshot repository inventory is incomplete.")

    failures: list[dict[str, Any]] = []
    seen_runs: set[str] = set()
    for repository in repositories:
        if not isinstance(repository, dict):
            raise ValueError("Invalid repository entry.")
        full_name = repository.get("repository")
        if not isinstance(full_name, str) or not full_name.startswith("blvxx/"):
            raise ValueError("Snapshot contains a repository outside the blvxx namespace.")
        current_sha = repository.get("current_sha")
        if not isinstance(current_sha, str) or len(current_sha) != 40:
            raise ValueError(f"Missing current default-branch SHA for {full_name}.")
        targets = repository.get("verification_targets")
        if not isinstance(targets, list):
            raise ValueError(f"Missing verification targets for {full_name}.")

        for target in targets:
            if not isinstance(target, dict) or target.get("state") != "failure":
                continue
            run = target.get("current_sha_run")
            if not isinstance(run, dict):
                continue
            if run.get("exact_sha") is not True or run.get("head_sha") != current_sha:
                continue
            if run.get("conclusion") not in FAILED_CONCLUSIONS:
                continue
            identity = str(run.get("run_id") or run.get("url") or "")
            if not identity or identity in seen_runs:
                continue
            seen_runs.add(identity)
            failures.append({
                "repository": full_name,
                "repository_sha": current_sha,
                "target": str(target.get("name") or target.get("id") or "Unnamed workflow"),
                "workflow_path": str(target.get("workflow_path") or ""),
                "conclusion": str(run.get("conclusion")),
                "run_id": run.get("run_id"),
                "run_number": run.get("run_number"),
                "created_at": run.get("created_at"),
                "url": run.get("url"),
            })

    failures.sort(key=lambda item: (item["repository"].casefold(), item["target"].casefold()))
    return failures


def render_report_section(failures: list[dict[str, Any]], generated_at: str) -> str:
    """Render a concise, link-rich issue section."""
    repo_count = len({item["repository"] for item in failures})
    rows = [
        START_MARKER,
        "## Latest automated CI failure report",
        "",
        f"- Snapshot generated: {generated_at or 'unknown'}",
        f"- Failed workflows: **{len(failures)}**",
        f"- Affected public repositories: **{repo_count}**",
        "- Scope: failures on the exact current default-branch SHA only.",
        "",
        "| Repository | Workflow | Conclusion | Run |",
        "|---|---|---|---|",
    ]
    for item in failures:
        repo_name = item["repository"]
        workflow = item["target"].replace("|", "\\|")
        run_label = item.get("run_number") or item.get("run_id")
        url = item.get("url")
        run_link = f"[{run_label}]({url})" if url else "Unavailable"
        rows.append(f"| {repo_name} | {workflow} | {item['conclusion']} | {run_link} |")
    rows.extend([
        "",
        "### Triage",
        "",
        "1. Open the linked run and inspect the failed job and logs.",
        "2. Confirm whether the failure is reproducible on the current default branch.",
        "3. Fix the cause in the owning repository and verify a successful run on the new main SHA.",
        "4. Close this issue manually only after the failures have been reviewed.",
        "",
        "This issue is maintained by automation. It does not merge pull requests, change source files, close issues, or modify settings in the listed repositories.",
        END_MARKER,
    ])
    return "\n".join(rows)


def merge_report_section(existing_body: str, report_section: str) -> str:
    """Replace only the managed report block and preserve human notes."""
    start = existing_body.find(START_MARKER)
    end = existing_body.find(END_MARKER)
    if start >= 0 and end >= start:
        end += len(END_MARKER)
        before = existing_body[:start].rstrip()
        after = existing_body[end:].lstrip()
        return "\n\n".join(part for part in (before, report_section, after) if part)
    return "\n\n".join(part for part in (existing_body.rstrip(), report_section) if part)


def ensure_label(repository: str, token: str) -> None:
    labels = api_request("GET", f"/repos/{repository}/labels?per_page=100", token)
    if any(isinstance(item, dict) and item.get("name") == LABEL for item in labels):
        return
    try:
        api_request(
            "POST",
            f"/repos/{repository}/labels",
            token,
            {"name": LABEL, "color": LABEL_COLOR, "description": "Automated current-main CI failure report"},
        )
    except RuntimeError as error:
        if "HTTP 422" not in str(error):
            raise
        labels = api_request("GET", f"/repos/{repository}/labels?per_page=100", token)
        if not any(isinstance(item, dict) and item.get("name") == LABEL for item in labels):
            raise


def upsert_ci_failure_issue(snapshot: dict[str, Any], *, repository: str, token: str) -> dict[str, Any]:
    """Update one open report issue or create it; never auto-close it."""
    if repository != "blvxx/portfolio":
        raise ValueError("Issue writes are restricted to blvxx/portfolio.")

    failures = collect_current_main_failures(snapshot)
    if not failures:
        return {"action": "none", "failure_count": 0}

    ensure_label(repository, token)
    labels_query = quote(LABEL, safe="")
    issues = api_request(
        "GET",
        f"/repos/{repository}/issues?state=open&labels={labels_query}&per_page=100",
        token,
    )
    existing = [
        item for item in issues
        if isinstance(item, dict) and "pull_request" not in item and isinstance(item.get("number"), int)
    ]
    existing.sort(key=lambda item: str(item.get("updated_at") or ""), reverse=True)

    section = render_report_section(failures, str(snapshot.get("generated_at") or ""))
    title = f"[CI] Current-main workflow failures ({len(failures)})"
    if existing:
        issue = existing[0]
        body = merge_report_section(str(issue.get("body") or ""), section)
        updated = api_request(
            "PATCH",
            f"/repos/{repository}/issues/{issue['number']}",
            token,
            {"title": title, "body": body},
        )
        return {
            "action": "updated",
            "issue_number": updated.get("number", issue["number"]),
            "url": updated.get("html_url", issue.get("html_url")),
            "failure_count": len(failures),
        }

    body = (
        "This issue is generated by the public repository health audit. "
        "It aggregates current-main CI failures across the registered public repositories.\n\n"
        + section
    )
    created = api_request(
        "POST",
        f"/repos/{repository}/issues",
        token,
        {"title": title, "body": body, "labels": [LABEL]},
    )
    return {
        "action": "created",
        "issue_number": created.get("number"),
        "url": created.get("html_url"),
        "failure_count": len(failures),
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--snapshot", type=Path, default=Path("docs/ci-status.json"))
    args = parser.parse_args()
    try:
        snapshot = json.loads(args.snapshot.read_text(encoding="utf-8"))
        repository = os.environ.get("GITHUB_REPOSITORY", "")
        token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
        if not token:
            raise ValueError("GITHUB_TOKEN is required.")
        result = upsert_ci_failure_issue(snapshot, repository=repository, token=token)
    except Exception as error:
        print(f"ERROR: {type(error).__name__}: {error}", file=sys.stderr)
        return 1

    if result["action"] == "none":
        print("No exact-current-main CI failures found. No issue created or changed.")
    else:
        print(
            f"CI failure issue {result['action']}: {result.get('url')} "
            f"({result['failure_count']} failed workflows)."
        )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
