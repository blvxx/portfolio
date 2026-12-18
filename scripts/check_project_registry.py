#!/usr/bin/env python3
"""Read-only check of public project repositories, main SHAs and exact-SHA CI evidence."""

from __future__ import annotations

import argparse
import concurrent.futures
import json
import os
import sys
from datetime import datetime, timezone
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
REGISTRY = ROOT / "docs" / "project-registry.json"
API = "https://api.github.com"
USER_AGENT = "blvxx-public-project-registry/1.0"
TIMEOUT_SECONDS = 15


def request_json(url: str, token: str | None) -> dict:
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": USER_AGENT,
        "X-GitHub-Api-Version": "2022-11-28",
    }
    if token:
        headers["Authorization"] = "Bearer " + token
    request = Request(url, headers=headers)
    with urlopen(request, timeout=TIMEOUT_SECONDS) as response:
        payload = json.loads(response.read().decode("utf-8"))
    if not isinstance(payload, dict):
        raise ValueError("GitHub API returned a non-object JSON response")
    return payload


def inspect_repository(entry: dict, token: str | None) -> dict:
    full_name = entry["repository"]
    branch = entry.get("default_branch", "main")
    try:
        metadata = request_json(API + "/repos/" + full_name, token)
        if metadata.get("private") is not False:
            return {
                "repository": full_name,
                "state": "visibility_mismatch",
                "message": "Repository is not publicly visible.",
            }
        actual_branch = metadata.get("default_branch") or branch
        branch_data = request_json(
            API + "/repos/" + full_name + "/branches/" + actual_branch,
            token,
        )
        current_sha = branch_data.get("commit", {}).get("sha")
        if not isinstance(current_sha, str) or len(current_sha) != 40:
            raise ValueError("Could not resolve the current default-branch SHA")

        runs_data = request_json(
            API + "/repos/" + full_name + "/actions/runs?per_page=100",
            token,
        )
        runs = runs_data.get("workflow_runs", [])
        if not isinstance(runs, list):
            runs = []
        exact_runs = [
            run
            for run in runs
            if run.get("head_sha") == current_sha
            and run.get("head_branch") == actual_branch
            and run.get("event") in {"push", "workflow_dispatch", "schedule"}
        ]
        exact_runs.sort(key=lambda run: run.get("created_at", ""), reverse=True)
        successful = [
            run for run in exact_runs
            if run.get("status") == "completed" and run.get("conclusion") == "success"
        ]
        active = [run for run in exact_runs if run.get("status") != "completed"]
        failed = [
            run for run in exact_runs
            if run.get("status") == "completed" and run.get("conclusion") not in {"success", "skipped"}
        ]

        if failed:
            ci_state = "failure"
            chosen = failed[0]
        elif active:
            ci_state = "in_progress"
            chosen = active[0]
        elif successful:
            ci_state = "success"
            chosen = successful[0]
        else:
            ci_state = "no_exact_sha_run"
            chosen = exact_runs[0] if exact_runs else None

        tested_sha = entry.get("verification", {}).get("tested_sha")
        return {
            "repository": full_name,
            "state": ci_state,
            "default_branch": actual_branch,
            "current_main_sha": current_sha,
            "registry_main_sha": entry.get("latest_main_sha"),
            "registry_snapshot_matches": current_sha == entry.get("latest_main_sha"),
            "last_recorded_test_sha": tested_sha,
            "last_recorded_test_matches": current_sha == tested_sha,
            "matching_run": {
                "name": chosen.get("name"),
                "status": chosen.get("status"),
                "conclusion": chosen.get("conclusion"),
                "created_at": chosen.get("created_at"),
                "url": chosen.get("html_url"),
            } if chosen else None,
            "message": (
                "The exact current SHA has a failed workflow run."
                if failed
                else "At least one workflow for the exact current SHA is still running."
                if active
                else "All observed push, schedule and manual workflows for the exact current SHA completed successfully."
                if successful
                else "No completed successful push, schedule or manual workflow run was found for the exact current SHA."
            ),
        }
    except (HTTPError, URLError, TimeoutError, ValueError, json.JSONDecodeError) as exc:
        # External outages/rate limits are visible warnings, not portfolio-build failures.
        return {
            "repository": full_name,
            "state": "unknown",
            "message": type(exc).__name__ + ": " + str(exc)[:240],
        }


def render_markdown(results: list[dict], generated_at: str) -> str:
    lines = [
        "## Public GitHub project registry",
        "",
        "Read-only check generated at " + generated_at + ".",
        "",
        "| Repository | Visibility / API | Exact-current-main CI | Registry SHA | Finding |",
        "|---|---|---|---|---|",
    ]
    for result in results:
        state = result.get("state", "unknown")
        main_match = result.get("registry_snapshot_matches")
        sha_state = "matches" if main_match is True else "changed" if main_match is False else "—"
        run = result.get("matching_run") or {}
        run_text = state
        if run.get("url"):
            run_text = "[" + state + "](" + run["url"] + ")"
        current_sha = result.get("current_main_sha", "unavailable")
        if current_sha != "unavailable":
            current_sha = current_sha[:8]
        lines.append(
            "| " + result["repository"] + " | public / checked | "
            + run_text + " | " + sha_state + " | "
            + result.get("message", "").replace("|", "/") + " (" + current_sha + ") |"
        )
    lines.extend([
        "",
        "**Interpretation:** only a successful workflow run on the exact current default-branch SHA is reported as verified. A green run on an older commit does not count as verification of current main. API errors are warnings and do not fail the static-site build.",
        "",
    ])
    counts: dict[str, int] = {}
    for result in results:
        state = result.get("state", "unknown")
        counts[state] = counts.get(state, 0) + 1
    lines.append("**Counts:** " + ", ".join(str(value) + " " + key for key, value in sorted(counts.items())))
    return "\n".join(lines) + "\n"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--output",
        type=Path,
        default=Path("project-registry-status.json"),
        help="Path for the machine-readable status report.",
    )
    args = parser.parse_args()

    try:
        registry = json.loads(REGISTRY.read_text(encoding="utf-8"))
        entries = registry["repositories"]
        if not isinstance(entries, list) or not entries:
            raise ValueError("Registry must contain a non-empty repositories array")
    except (OSError, KeyError, json.JSONDecodeError, ValueError) as exc:
        print("ERROR: cannot read project registry:", exc, file=sys.stderr)
        return 2

    # Use the workflow's read-only token to avoid anonymous GitHub API rate limits.
    token = os.environ.get("GITHUB_TOKEN")
    generated_at = datetime.now(timezone.utc).isoformat(timespec="seconds")
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as executor:
        futures = [executor.submit(inspect_repository, entry, token) for entry in entries]
        results = [future.result() for future in futures]

    report = {
        "generated_at": generated_at,
        "source_registry": "docs/project-registry.json",
        "repository_count": len(results),
        "results": results,
    }
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")

    markdown = render_markdown(results, generated_at)
    summary_path = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary_path:
        with Path(summary_path).open("a", encoding="utf-8") as summary:
            summary.write(markdown)
    else:
        print(markdown, end="")
    print("JSON report written to", args.output)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
