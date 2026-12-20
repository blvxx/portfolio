#!/usr/bin/env python3
"""Read-only health audit for every public repository listed in the portfolio registry."""

from __future__ import annotations

import argparse
import concurrent.futures
import json
import os
import re
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Callable
from urllib.error import HTTPError, URLError
from urllib.parse import quote
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_REGISTRY = ROOT / "docs" / "project-registry.json"
API = "https://api.github.com"
USER_AGENT = "blvxx-public-repository-health/2.1"
TIMEOUT_SECONDS = 20
MAX_PUBLIC_REPOSITORY_PAGES = 10
ACTIVE_EVENTS = {"push", "workflow_dispatch", "schedule"}
FAILED_CONCLUSIONS = {"failure", "timed_out", "action_required", "startup_failure"}
ACTIVE_STATUSES = {"queued", "requested", "waiting", "pending", "in_progress"}


def request_json(url: str, token: str | None) -> Any:
    """Fetch GitHub JSON without logging request headers or credentials."""
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": USER_AGENT,
        "X-GitHub-Api-Version": "2022-11-28",
    }
    if token:
        headers["Authorization"] = "Bearer " + token
    request = Request(url, headers=headers)
    with urlopen(request, timeout=TIMEOUT_SECONDS) as response:
        return json.loads(response.read().decode("utf-8"))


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


def age_in_days(value: Any, *, now: datetime) -> int | None:
    timestamp = parse_timestamp(value)
    if timestamp is None:
        return None
    return max(0, int((now - timestamp).total_seconds() // 86400))


def finding(severity: str, code: str, detail: str) -> dict[str, str]:
    return {"severity": severity, "code": code, "detail": detail}


def _latest_workflow_runs(runs: list[dict[str, Any]], current_sha: str, branch: str) -> list[dict[str, Any]]:
    """Return the newest relevant run for each workflow on this exact branch SHA."""
    matching = [
        run for run in runs
        if isinstance(run, dict)
        and run.get("head_sha") == current_sha
        and run.get("head_branch") == branch
        and run.get("event") in ACTIVE_EVENTS
    ]
    matching.sort(key=lambda run: str(run.get("created_at", "")), reverse=True)
    latest: dict[str, dict[str, Any]] = {}
    for run in matching:
        key = str(run.get("workflow_id") or run.get("name") or "unnamed-workflow")
        latest.setdefault(key, run)
    return sorted(latest.values(), key=lambda run: str(run.get("name", "")).casefold())


def _run_summary(run: dict[str, Any] | None, current_sha: str) -> dict[str, Any] | None:
    if not isinstance(run, dict):
        return None
    return {
        "workflow_id": run.get("workflow_id"),
        "workflow_path": run.get("path"),
        "workflow_name": str(run.get("name") or "Unnamed workflow"),
        "run_id": run.get("id"),
        "run_number": run.get("run_number"),
        "status": run.get("status"),
        "conclusion": run.get("conclusion"),
        "event": run.get("event"),
        "head_sha": run.get("head_sha"),
        "exact_sha": run.get("head_sha") == current_sha,
        "created_at": run.get("created_at"),
        "url": run.get("html_url"),
    }


def _run_display_state(run: dict[str, Any] | None) -> str:
    if not isinstance(run, dict):
        return "never_run"
    if run.get("status") in ACTIVE_STATUSES:
        return "in_progress"
    conclusion = run.get("conclusion")
    if conclusion == "success":
        return "success"
    if conclusion in FAILED_CONCLUSIONS:
        return "failure"
    if conclusion == "cancelled":
        return "cancelled"
    if conclusion == "skipped":
        return "skipped"
    if run.get("status") == "completed":
        return "unknown"
    return "unknown"


def build_verification_matrix(
    targets: Any,
    *,
    current_sha: str,
    exact_sha_runs: list[dict[str, Any]],
    main_branch_runs: list[dict[str, Any]],
) -> list[dict[str, Any]]:
    """Match declared project checks to workflow runs by workflow file path."""
    if targets is None:
        return []
    if not isinstance(targets, list):
        raise ValueError("verification_targets must be an array.")

    exact_by_path: dict[str, dict[str, Any]] = {}
    latest_by_path: dict[str, dict[str, Any]] = {}
    for run in exact_sha_runs:
        path = run.get("path")
        if isinstance(path, str) and path:
            exact_by_path[path] = run
    ordered_main_runs = sorted(
        main_branch_runs,
        key=lambda run: str(run.get("created_at") or ""),
        reverse=True,
    )
    for run in ordered_main_runs:
        path = run.get("path")
        if isinstance(path, str) and path:
            latest_by_path.setdefault(path, run)

    matrix: list[dict[str, Any]] = []
    seen_ids: set[str] = set()
    for target in targets:
        if not isinstance(target, dict):
            raise ValueError("Each verification target must be an object.")
        target_id = str(target.get("id") or "").strip()
        label = str(target.get("name") or "").strip()
        workflow_path = str(target.get("workflow_path") or "").strip()
        scope = str(target.get("scope") or "").strip()
        mode = str(target.get("mode") or "").strip()
        purpose = str(target.get("purpose") or "quality").strip()
        if not all((target_id, label, workflow_path, scope, mode)):
            raise ValueError("Each verification target needs id, name, workflow_path, scope and mode.")
        if target_id in seen_ids:
            raise ValueError(f"Duplicate verification target id: {target_id}")
        if not workflow_path.startswith(".github/workflows/"):
            raise ValueError(f"Invalid verification workflow path: {workflow_path}")
        seen_ids.add(target_id)

        current_run = exact_by_path.get(workflow_path)
        latest_run = latest_by_path.get(workflow_path)
        state = _run_display_state(current_run) if current_run else (
            "stale" if latest_run else "never_run"
        )
        matrix.append({
            "id": target_id,
            "name": label,
            "workflow_path": workflow_path,
            "scope": scope,
            "mode": mode,
            "purpose": purpose,
            "state": state,
            "current_sha_run": _run_summary(current_run, current_sha),
            "last_main_run": _run_summary(latest_run, current_sha),
        })
    return matrix


def build_ci_status_payload(report: dict[str, Any]) -> dict[str, Any]:
    """Return a compact public-only CI snapshot without issue/PR detail."""
    if report.get("scope") != "public_repositories_only" or report.get("private_repositories_included") is not False:
        raise ValueError("CI status snapshots must be explicitly public-only.")

    items = report.get("repositories")
    declared_count = report.get("repository_count")
    discovered_count = report.get("discovered_public_repository_count")
    if not isinstance(items, list) or not isinstance(declared_count, int) or declared_count < 1:
        raise ValueError("Refusing to publish an incomplete public repository inventory.")
    if not isinstance(discovered_count, int) or discovered_count != declared_count or len(items) != declared_count:
        raise ValueError(
            "Refusing to publish an incomplete CI snapshot: anonymous public inventory "
            "does not match the declared repository set."
        )

    repositories: list[dict[str, Any]] = []
    for item in items:
        if not isinstance(item, dict) or item.get("visibility") != "public":
            raise ValueError("Refusing to publish CI snapshot: a repository was not confirmed public.")
        if item.get("state") == "unknown" or item.get("state") == "visibility_mismatch":
            raise ValueError("Refusing to publish CI snapshot: repository details are incomplete.")
        if not isinstance(item.get("current_sha"), str) or not re.fullmatch(r"[0-9a-f]{40}", item["current_sha"]):
            raise ValueError("Refusing to publish CI snapshot: repository main SHA is unavailable.")
        targets = item.get("verification_matrix")
        if not isinstance(targets, list) or not targets:
            raise ValueError("Refusing to publish CI snapshot: verification target evidence is missing.")
        repositories.append({
            "repository": item.get("repository"),
            "default_branch": item.get("default_branch"),
            "current_sha": item.get("current_sha"),
            "ci_state": item.get("ci_state") or item.get("state") or "unknown",
            "verification_targets": targets,
            "verification_gaps": item.get("verification_gaps", []),
        })
    return {
        "schema_version": 1,
        "generated_at": report.get("generated_at"),
        "owner": report.get("owner"),
        "scope": "public_repositories_only",
        "private_repositories_included": False,
        "repository_count": len(repositories),
        "ci_counts": report.get("ci_counts", {}),
        "verification_counts": report.get("verification_counts", {}),
        "repositories": repositories,
    }


def _workflow_state(latest_runs: list[dict[str, Any]]) -> str:
    if any(run.get("conclusion") in FAILED_CONCLUSIONS for run in latest_runs):
        return "failure"
    if any(run.get("status") in ACTIVE_STATUSES for run in latest_runs):
        return "in_progress"
    if any(run.get("conclusion") == "success" for run in latest_runs):
        return "success"
    if latest_runs and all(run.get("conclusion") == "cancelled" for run in latest_runs):
        return "cancelled"
    return "no_exact_sha_run"


def _fetch_public_pr_head_commit(item: dict[str, Any], token: str | None) -> Any:
    """Read the head commit only from a head repository confirmed to be public."""
    head = item.get("head")
    head_repo = head.get("repo") if isinstance(head, dict) else None
    if not isinstance(head_repo, dict) or head_repo.get("private") is not False:
        raise ValueError("Pull request head repository is not confirmed public")

    full_name = str(head_repo.get("full_name") or "")
    owner, separator, repository = full_name.partition("/")
    head_sha = str(head.get("sha") or "") if isinstance(head, dict) else ""
    if (
        not separator
        or not re.fullmatch(r"[A-Za-z0-9_.-]+", owner)
        or not re.fullmatch(r"[A-Za-z0-9_.-]+", repository)
        or not re.fullmatch(r"[0-9a-fA-F]{40,64}", head_sha)
    ):
        raise ValueError("Pull request head repository or commit SHA is invalid")

    url = (
        f"{API}/repos/{quote(owner, safe='')}/{quote(repository, safe='')}"
        f"/commits/{quote(head_sha, safe='')}"
    )
    return request_json(url, token)


def _public_pr_summary(
    items: Any,
    *,
    now: datetime,
    stale_after_days: int,
    last_commit_lookup: Callable[[dict[str, Any]], Any] | None = None,
) -> tuple[list[dict[str, Any]], list[dict[str, Any]], int]:
    """Summarise open PRs and detect old branches whose metadata was recently touched."""
    if not isinstance(items, list):
        raise ValueError("GitHub pull-request response was not a list")
    open_prs: list[dict[str, Any]] = []
    stale_prs: list[dict[str, Any]] = []
    activity_unknown_count = 0

    for item in items:
        if not isinstance(item, dict):
            continue

        created_at = item.get("created_at")
        updated_at = item.get("updated_at")
        created_age = age_in_days(created_at, now=now)
        updated_age = age_in_days(updated_at, now=now)
        summary: dict[str, Any] = {
            "number": item.get("number"),
            "title": str(item.get("title") or "")[:180],
            "created_at": created_at,
            "updated_at": updated_at,
            "updated_age_days": updated_age,
            "last_commit_at": None,
            "last_commit_age_days": None,
            "activity_check_state": "not_required",
            "staleness_basis": None,
            "stale_activity_at": None,
            "stale_activity_age_days": None,
            "draft": bool(item.get("draft", False)),
            "url": item.get("html_url"),
            "base": item.get("base", {}).get("ref") if isinstance(item.get("base"), dict) else None,
        }

        # An old update timestamp is enough to flag inactivity. If an old PR
        # was updated recently, that may be only a label/metadata write.
        if updated_age is not None and updated_age >= stale_after_days:
            summary["staleness_basis"] = "updated_at"
            summary["stale_activity_at"] = updated_at
            summary["stale_activity_age_days"] = updated_age
        elif created_age is not None and created_age >= stale_after_days:
            if last_commit_lookup is None:
                summary["activity_check_state"] = "unavailable"
                activity_unknown_count += 1
            else:
                try:
                    commit_data = last_commit_lookup(item)
                except (HTTPError, URLError, TimeoutError, ValueError):
                    summary["activity_check_state"] = "unavailable"
                    activity_unknown_count += 1
                else:
                    commit = commit_data.get("commit") if isinstance(commit_data, dict) else None
                    committer = commit.get("committer") if isinstance(commit, dict) else None
                    author = commit.get("author") if isinstance(commit, dict) else None
                    last_commit_at = (
                        (committer.get("date") if isinstance(committer, dict) else None)
                        or (author.get("date") if isinstance(author, dict) else None)
                    )
                    last_commit_age = age_in_days(last_commit_at, now=now)
                    if last_commit_age is None:
                        summary["activity_check_state"] = "unavailable"
                        activity_unknown_count += 1
                    else:
                        summary["activity_check_state"] = "checked"
                        summary["last_commit_at"] = last_commit_at
                        summary["last_commit_age_days"] = last_commit_age
                        if last_commit_age >= stale_after_days:
                            summary["staleness_basis"] = "last_commit"
                            summary["stale_activity_at"] = last_commit_at
                            summary["stale_activity_age_days"] = last_commit_age

        open_prs.append(summary)
        if summary["staleness_basis"] is not None:
            stale_prs.append(summary)

    return open_prs, stale_prs, activity_unknown_count


def inspect_repository(
    entry: dict[str, Any],
    token: str | None,
    *,
    now: datetime | None = None,
    stale_pr_days: int = 14,
    stale_issue_days: int = 60,
    portfolio_repository: str = "blvxx/portfolio",
) -> dict[str, Any]:
    """Inspect one registry entry. Return public aggregate metadata only."""
    now = now or datetime.now(timezone.utc)
    full_name = str(entry.get("repository") or "")
    branch_hint = str(entry.get("default_branch") or "main")
    try:
        metadata = request_json(f"{API}/repos/{full_name}", token)
        if not isinstance(metadata, dict) or metadata.get("private") is not False:
            return {
                "repository": full_name,
                "state": "visibility_mismatch",
                "findings": [finding("error", "repository_not_public", "The registered repository is not publicly visible.")],
            }

        branch = str(metadata.get("default_branch") or branch_hint)
        branch_data = request_json(
            f"{API}/repos/{full_name}/branches/{quote(branch, safe='')}",
            token,
        )
        current_sha = branch_data.get("commit", {}).get("sha") if isinstance(branch_data, dict) else None
        if not isinstance(current_sha, str) or len(current_sha) != 40:
            raise ValueError("GitHub did not return a valid default-branch SHA")

        runs_data = request_json(f"{API}/repos/{full_name}/actions/runs?per_page=100", token)
        runs = runs_data.get("workflow_runs", []) if isinstance(runs_data, dict) else []
        if not isinstance(runs, list):
            raise ValueError("GitHub Actions response did not contain a workflow_runs list")
        latest_runs = _latest_workflow_runs(runs, current_sha, branch)
        main_branch_runs = [
            run for run in runs
            if isinstance(run, dict)
            and run.get("head_branch") == branch
            and run.get("event") in ACTIVE_EVENTS
        ]
        ci_state = _workflow_state(latest_runs)

        prs_data = request_json(f"{API}/repos/{full_name}/pulls?state=open&per_page=100", token)
        open_prs, stale_prs, pr_activity_unknown_count = _public_pr_summary(
            prs_data,
            now=now,
            stale_after_days=stale_pr_days,
            last_commit_lookup=lambda item: _fetch_public_pr_head_commit(item, token),
        )

        issues_data = request_json(f"{API}/repos/{full_name}/issues?state=open&per_page=100", token)
        if not isinstance(issues_data, list):
            raise ValueError("GitHub issues response was not a list")
        open_issues = [
            item for item in issues_data
            if isinstance(item, dict) and "pull_request" not in item
        ]
        stale_issues = [
            {
                "number": item.get("number"),
                "title": str(item.get("title") or "")[:180],
                "updated_at": item.get("updated_at"),
                "updated_age_days": age_in_days(item.get("updated_at"), now=now),
                "url": item.get("html_url"),
            }
            for item in open_issues
            if (age := age_in_days(item.get("updated_at"), now=now)) is not None
            and age >= stale_issue_days
        ]

        repo_license = metadata.get("license")
        license_id = repo_license.get("spdx_id") if isinstance(repo_license, dict) else None
        declared_license = str(entry.get("license") or "").strip()
        display_license = license_id if license_id and license_id != "NOASSERTION" else None
        license_file_present: bool | None = None
        if not license_id or license_id == "NOASSERTION":
            root_items = request_json(
                f"{API}/repos/{full_name}/contents?ref={quote(branch, safe='')}",
                token,
            )
            if not isinstance(root_items, list):
                raise ValueError("Repository root listing was not a list")
            license_names = {
                str(item.get("name") or "").casefold()
                for item in root_items
                if isinstance(item, dict) and item.get("type") == "file"
            }
            license_file_present = bool(
                license_names.intersection({"license", "license.md", "license.txt", "copying", "copying.lesser"})
            )
        topics = metadata.get("topics") if isinstance(metadata.get("topics"), list) else []
        protected = bool(branch_data.get("protected", False)) if isinstance(branch_data, dict) else False
        pushed_age = age_in_days(metadata.get("pushed_at"), now=now)
        findings: list[dict[str, str]] = []

        if not str(metadata.get("description") or "").strip():
            findings.append(finding("warning", "missing_description", "Add a concise repository description in GitHub settings."))
        if not topics:
            findings.append(finding("info", "missing_topics", "Add a small set of relevant GitHub topics for discoverability."))
        if license_file_present and declared_license and declared_license.lower() not in {"not_declared", "noassertion"}:
            display_license = declared_license
            findings.append(finding("info", "license_spdx_metadata_unrecognized", "The central registry records the declared license and a root LICENSE/COPYING file exists, but GitHub did not classify its SPDX identifier."))
        elif license_file_present:
            findings.append(finding("warning", "license_spdx_unrecognized", "A LICENSE/COPYING file exists, but neither GitHub nor the central registry identifies its SPDX license; verify the terms and repository metadata."))
        elif not license_id or license_id == "NOASSERTION":
            findings.append(finding("warning", "license_not_declared", "No recognized license metadata or license file was detected; declare a license or explicitly document why the repository is not licensed."))
        if not protected:
            findings.append(finding("info", "default_branch_unprotected", "The default branch has no GitHub protection rules; consider requiring CI before accepting changes."))
        if ci_state == "failure":
            findings.append(finding("error", "current_main_ci_failure", "At least one latest relevant workflow for the exact current default-branch SHA failed."))
        elif ci_state == "no_exact_sha_run":
            findings.append(finding("warning", "no_current_main_ci", "No successful push, schedule or manual workflow run was found for the exact current default-branch SHA."))
        elif ci_state == "in_progress":
            findings.append(finding("info", "current_main_ci_in_progress", "At least one workflow for the current default-branch SHA is still running."))
        elif ci_state == "cancelled":
            findings.append(finding("warning", "current_main_ci_cancelled", "All observed latest workflows for the current default-branch SHA were cancelled."))
        if stale_prs:
            findings.append(finding("warning", "stale_open_pull_requests", f"{len(stale_prs)} open pull request(s) have had no recent update or head commit for at least {stale_pr_days} days. Review; do not auto-close."))
        if pr_activity_unknown_count:
            findings.append(finding("warning", "pr_commit_activity_check_incomplete", f"Could not verify the latest commit for {pr_activity_unknown_count} aged pull request(s) whose metadata was recently updated. Review manually; do not assume they are active."))
        if len(open_prs) >= 10:
            findings.append(finding("warning", "large_open_pr_backlog", f"{len(open_prs)} open pull requests are present; review dependencies and duplicates."))
        if stale_issues:
            findings.append(finding("info", "stale_open_issues", f"{len(stale_issues)} open issue(s) have not been updated for at least {stale_issue_days} days."))
        if pushed_age is not None and pushed_age >= 90:
            findings.append(finding("info", "repository_inactive", f"No push has been recorded for {pushed_age} days; confirm whether the project is active or maintenance-only."))

        reviewed_sha = entry.get("last_reviewed_sha")
        if full_name != portfolio_repository and isinstance(reviewed_sha, str) and reviewed_sha != current_sha:
            findings.append(finding("warning", "review_required_after_main_change", "The default branch moved after the last recorded human review; refresh the audit and plan before changing maturity or feature claims."))

        workflow_evidence = [
            {
                "workflow_id": run.get("workflow_id"),
                "workflow_path": run.get("path"),
                "run_id": run.get("id"),
                "name": str(run.get("name") or "Unnamed workflow"),
                "status": run.get("status"),
                "conclusion": run.get("conclusion"),
                "event": run.get("event"),
                "head_sha": run.get("head_sha"),
                "created_at": run.get("created_at"),
                "url": run.get("html_url"),
            }
            for run in latest_runs
        ]
        verification_matrix = build_verification_matrix(
            entry.get("verification_targets"),
            current_sha=current_sha,
            exact_sha_runs=latest_runs,
            main_branch_runs=main_branch_runs,
        )
        return {
            "repository": full_name,
            "visibility": "public",
            "default_branch": branch,
            "current_sha": current_sha,
            "last_reviewed_sha": reviewed_sha,
            "review_matches_current_sha": reviewed_sha == current_sha if isinstance(reviewed_sha, str) else None,
            "ci_state": ci_state,
            "workflow_count": len(latest_runs),
            "workflows": workflow_evidence,
            "verification_matrix": verification_matrix,
            "verification_gaps": entry.get("verification_gaps", []),
            "open_pull_request_count": len(open_prs),
            "stale_pull_request_count": len(stale_prs),
            "stale_pull_requests": stale_prs,
            "pr_activity_check_unknown_count": pr_activity_unknown_count,
            "open_issue_count": len(open_issues),
            "stale_issue_count": len(stale_issues),
            "stale_issues": stale_issues,
            "description_present": bool(str(metadata.get("description") or "").strip()),
            "topics": topics,
            "license": display_license or declared_license or None,
            "license_api": license_id,
            "license_file_present": license_file_present,
            "default_branch_protected": protected,
            "pushed_at": metadata.get("pushed_at"),
            "pushed_age_days": pushed_age,
            "findings": findings,
        }
    except HTTPError as exc:
        return {
            "repository": full_name,
            "state": "unknown",
            "findings": [finding("warning", "github_api_error", f"GitHub API returned HTTP {exc.code} while inspecting this public repository.")],
        }
    except (URLError, TimeoutError, ValueError, json.JSONDecodeError) as exc:
        return {
            "repository": full_name,
            "state": "unknown",
            "findings": [finding("warning", "github_api_unavailable", f"Repository could not be fully inspected ({type(exc).__name__}).")],
        }


def list_public_repository_names(owner: str, token: str | None = None) -> set[str]:
    """Discover only public repositories with authenticated rate limits.

    The API query is constrained to type=public. The returned list is still
    filtered by private=False before any repository-specific endpoint is called.
    """
    names: set[str] = set()
    for page in range(1, MAX_PUBLIC_REPOSITORY_PAGES + 1):
        url = (
            f"{API}/users/{quote(owner, safe='')}/repos"
            f"?type=public&per_page=100&page={page}&sort=updated"
        )
        payload = request_json(url, token)
        if not isinstance(payload, list):
            raise ValueError("Public repository discovery did not return a list")
        for item in payload:
            if not isinstance(item, dict) or item.get("private") is not False:
                continue
            full_name = item.get("full_name")
            if isinstance(full_name, str) and full_name.startswith(owner + "/"):
                names.add(full_name)
        if len(payload) < 100:
            break
    return names

def audit_registry(
    registry: dict[str, Any],
    token: str | None,
    *,
    now: datetime | None = None,
    stale_pr_days: int | None = None,
    stale_issue_days: int | None = None,
    max_workers: int = 4,
) -> dict[str, Any]:
    now = now or datetime.now(timezone.utc)
    owner = str(registry.get("owner") or "blvxx")
    policy = registry.get("policy") if isinstance(registry.get("policy"), dict) else {}
    stale_pr_days = stale_pr_days if stale_pr_days is not None else int(policy.get("stale_pull_request_days", 14))
    stale_issue_days = stale_issue_days if stale_issue_days is not None else int(policy.get("stale_issue_days", 60))
    entries = registry.get("repositories")
    if not isinstance(entries, list) or not entries or not all(isinstance(item, dict) for item in entries):
        raise ValueError("Registry must contain a non-empty repositories array of objects.")
    declared_names = [str(item.get("repository") or "") for item in entries]
    if any(not name.startswith(owner + "/") for name in declared_names):
        raise ValueError("Every registry entry must be owned by the configured public owner.")
    if len(set(declared_names)) != len(declared_names):
        raise ValueError("Registry contains duplicate repository names.")

    inventory_findings: list[dict[str, str]] = []
    try:
        # Discovery uses GitHub's public-only repository filter. Do not query
        # branch, Actions, PR or issue endpoints until private=False is confirmed.
        discovered = list_public_repository_names(owner, token)
    except (HTTPError, URLError, TimeoutError, ValueError, json.JSONDecodeError) as exc:
        inventory_findings.append(finding("warning", "public_inventory_unavailable", f"Public repository inventory could not be compared ({type(exc).__name__})."))
        results = [
            {
                "repository": name,
                "state": "unknown",
                "findings": [finding("warning", "repository_not_inspected", "Public-only inventory was unavailable; detailed checks were skipped to protect private repository boundaries.")],
            }
            for name in declared_names
        ]
        discovered_count = None
    else:
        declared = set(declared_names)
        for extra in sorted(discovered - declared):
            inventory_findings.append(finding("warning", "unregistered_public_repository", f"{extra} is public but missing from the central registry."))

        public_entries = [entry for entry in entries if entry["repository"] in discovered]
        results_by_name: dict[str, dict[str, Any]] = {}
        with concurrent.futures.ThreadPoolExecutor(max_workers=max_workers) as executor:
            futures = {
                executor.submit(
                    inspect_repository,
                    entry,
                    token,
                    now=now,
                    stale_pr_days=stale_pr_days,
                    stale_issue_days=stale_issue_days,
                ): entry["repository"]
                for entry in public_entries
            }
            for future, name in futures.items():
                results_by_name[name] = future.result()

        results = []
        for name in declared_names:
            if name in discovered:
                results.append(results_by_name[name])
            else:
                results.append({
                    "repository": name,
                    "state": "visibility_mismatch",
                    "findings": [finding("error", "registered_repository_not_public", "The registry entry was not present in the anonymous public repository inventory; detailed API checks were skipped.")],
                })
        discovered_count = len(discovered)

    all_findings = inventory_findings + [
        item for result in results for item in result.get("findings", [])
    ]
    severity_counts = {
        severity: sum(1 for item in all_findings if item.get("severity") == severity)
        for severity in ("error", "warning", "info")
    }
    ci_counts: dict[str, int] = {}
    verification_counts: dict[str, int] = {}
    for result in results:
        state = str(result.get("ci_state") or result.get("state") or "unknown")
        ci_counts[state] = ci_counts.get(state, 0) + 1
        for target in result.get("verification_matrix", []):
            target_state = str(target.get("state") or "unknown")
            verification_counts[target_state] = verification_counts.get(target_state, 0) + 1

    return {
        "generated_at": now.astimezone(timezone.utc).isoformat(timespec="seconds"),
        "owner": owner,
        "scope": "public_repositories_only",
        "private_repositories_included": False,
        "repository_count": len(results),
        "discovered_public_repository_count": discovered_count,
        "ci_counts": ci_counts,
        "verification_counts": verification_counts,
        "finding_counts": severity_counts,
        "inventory_findings": inventory_findings,
        "repositories": results,
        "policy": {
            "stale_pull_request_days": stale_pr_days,
            "stale_issue_days": stale_issue_days,
            "audit_mode": "read_only",
        },
    }

def render_markdown(report: dict[str, Any]) -> str:
    generated_at = str(report.get("generated_at") or "unknown")
    counts = report.get("finding_counts") if isinstance(report.get("finding_counts"), dict) else {}
    lines = [
        "## Public GitHub repository health",
        "",
        f"Generated: {generated_at}. Scope: **public repositories only**. This audit is read-only.",
        "",
        f"Repositories checked: **{report.get('repository_count', 0)}** · "
        f"Errors: **{counts.get('error', 0)}** · Warnings: **{counts.get('warning', 0)}** · "
        f"Info: **{counts.get('info', 0)}**",
        "",
        "| Repository | Current main | CI on exact SHA | Open PRs | Stale PRs | License |",
        "|---|---|---:|---:|---:|---|",
    ]
    for result in report.get("repositories", []):
        sha = str(result.get("current_sha") or "unavailable")
        ci = str(result.get("ci_state") or result.get("state") or "unknown")
        license_id = str(result.get("license") or "not detected")
        lines.append(
            f"| {result.get('repository', 'unknown')} | {sha[:8]} | {ci} | "
            f"{result.get('open_pull_request_count', '—')} | "
            f"{result.get('stale_pull_request_count', '—')} | {license_id} |"
        )

    verification_counts = report.get("verification_counts") if isinstance(report.get("verification_counts"), dict) else {}
    if verification_counts:
        lines.extend([
            "",
            "### Per-project verification targets",
            "",
            f"Current-SHA successes: **{verification_counts.get('success', 0)}** · "
            f"Failures: **{verification_counts.get('failure', 0)}** · "
            f"In progress: **{verification_counts.get('in_progress', 0)}** · "
            f"Older-main evidence: **{verification_counts.get('stale', 0)}** · "
            f"No recorded run: **{verification_counts.get('never_run', 0)}**",
            "",
            "| Repository | Verification target | Current main evidence | Last main run |",
            "|---|---|---|---|",
        ])
        for result in report.get("repositories", []):
            for target in result.get("verification_matrix", []):
                last_run = target.get("last_main_run") or {}
                last_state = "—"
                if last_run:
                    last_state = f"{last_run.get('conclusion') or last_run.get('status')} · {str(last_run.get('head_sha') or '')[:8]}"
                last_url = last_run.get("url")
                last_display = f"[{last_state}]({last_url})" if last_url else last_state
                lines.append(
                    f"| {result.get('repository', 'unknown')} | {target.get('name', 'unnamed')} | "
                    f"{target.get('state', 'unknown')} | {last_display} |"
                )

    lines.extend(["", "### Findings", ""])
    emitted = False
    for result in report.get("repositories", []):
        findings = result.get("findings", [])
        if not findings:
            continue
        emitted = True
        lines.append(f"**{result.get('repository', 'unknown')}**")
        for item in findings:
            lines.append(f"- [{item.get('severity', 'info').upper()}] {item.get('code', 'unknown')} — {item.get('detail', '')}")
        for pr in result.get("stale_pull_requests", []):
            url = pr.get("url")
            title = str(pr.get("title") or "Untitled PR")
            suffix = f" ([PR #{pr.get('number')}]({url}))" if url else f" (PR #{pr.get('number')})"
            basis = pr.get("staleness_basis")
            age = pr.get("stale_activity_age_days")
            activity_label = "latest head commit" if basis == "last_commit" else "last PR update"
            lines.append(f"  - Stale PR: {title}{suffix}; {activity_label} was {age} days ago.")
        lines.append("")
    for item in report.get("inventory_findings", []):
        emitted = True
        lines.append(f"- [{item.get('severity', 'info').upper()}] {item.get('code', 'unknown')} — {item.get('detail', '')}")
    if not emitted:
        lines.append("No findings.")
    lines.extend([
        "",
        "### Interpretation",
        "",
        "- CI status is evaluated against the current default-branch SHA, not a green run from an older commit.",
        "- A successful observed workflow is evidence of that workflow only; it is not proof that every project component or all manual acceptance checks ran.",
        "- Stale PRs and missing metadata are recommendations for human review. Nothing is auto-merged, auto-closed, deleted or modified.",
        "- Private repositories are excluded from discovery, output and artifacts.",
        "",
    ])
    return "\n".join(lines)


def append_summary(summary_path: str | Path, markdown: str) -> None:
    with Path(summary_path).open("a", encoding="utf-8") as summary:
        summary.write(markdown + "\n")

def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--registry", type=Path, default=DEFAULT_REGISTRY, help="Path to the public repository registry.")
    parser.add_argument("--output", type=Path, default=Path("repository-health-report.json"), help="Path for the machine-readable report.")
    parser.add_argument("--ci-status-output", type=Path, default=None, help="Optional compact public-only CI matrix snapshot for the portfolio site.")
    parser.add_argument("--stale-pr-days", type=int, default=None, help="Override the registry's stale PR threshold.")
    parser.add_argument("--stale-issue-days", type=int, default=None, help="Override the registry's stale issue threshold.")
    parser.add_argument("--fail-on", choices=("errors", "warnings", "never"), default="errors", help="Exit non-zero when the selected severity is present.")
    args = parser.parse_args()

    try:
        registry = json.loads(args.registry.read_text(encoding="utf-8"))
        if not isinstance(registry, dict) or registry.get("schema_version") != 2:
            raise ValueError("Expected repository registry schema_version 2.")
        report = audit_registry(
            registry,
            os.environ.get("GITHUB_TOKEN"),
            stale_pr_days=args.stale_pr_days,
            stale_issue_days=args.stale_issue_days,
        )
    except (OSError, UnicodeDecodeError, json.JSONDecodeError, ValueError) as exc:
        print("ERROR: repository health audit could not start:", str(exc), file=sys.stderr)
        return 2

    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    if args.ci_status_output:
        payload = build_ci_status_payload(report)
        args.ci_status_output.parent.mkdir(parents=True, exist_ok=True)
        args.ci_status_output.write_text(
            json.dumps(payload, indent=2, ensure_ascii=False) + "\n",
            encoding="utf-8",
        )
    markdown = render_markdown(report)
    summary_path = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary_path:
        append_summary(summary_path, markdown)
    else:
        print(markdown)
    print("JSON report written to", args.output)

    counts = report["finding_counts"]
    if args.fail_on == "errors" and counts["error"]:
        return 1
    if args.fail_on == "warnings" and counts["error"] + counts["warning"]:
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
