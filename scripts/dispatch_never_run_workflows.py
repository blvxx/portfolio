#!/usr/bin/env python3
"""Preview or dispatch the seven first-run application-support lab workflows.

The default mode is read-only. Pass --dispatch only after reviewing the target
list. Every target is preflighted as public, default branch main, active and
workflow_dispatch-enabled before any event is sent.
"""
from __future__ import annotations

import argparse
import base64
import json
import re
import subprocess
import sys
from typing import Any, Callable

OWNER = "blvxx"
DEFAULT_BRANCH = "main"


class WorkflowTarget:
    """Immutable-by-convention value object for one reviewed workflow target."""

    def __init__(self, repository: str, workflow: str, label: str) -> None:
        self.repository = repository
        self.workflow = workflow
        self.label = label


TARGETS = (
    WorkflowTarget("blvxx/application-support-labs", ".github/workflows/application-support-l2-lab.yml", "Application Support L2 Lab"),
    WorkflowTarget("blvxx/application-support-labs", ".github/workflows/support-operations-analytics.yml", "Support Data Analytics"),
    WorkflowTarget("blvxx/application-support-labs", ".github/workflows/help-desk-operations-lab.yml", "Help Desk Windows Diagnostics"),
    WorkflowTarget("blvxx/application-support-labs", ".github/workflows/incident-lab.yml", "Incident Lab Log Analyzer"),
    WorkflowTarget("blvxx/application-support-labs", ".github/workflows/incident-ops.yml", "Incident Operations Lab"),
    WorkflowTarget("blvxx/application-support-labs", ".github/workflows/production-incident-simulator.yml", "Production Incident Simulator"),
    WorkflowTarget("blvxx/application-support-labs", ".github/workflows/support-engineering-lab.yml", "Support Engineering Lab"),
)


class DispatchError(RuntimeError):
    """Raised when a workflow cannot be safely dispatched."""


def run_command(command: list[str], input_text: str | None = None) -> str:
    try:
        result = subprocess.run(
            command, input=input_text, capture_output=True, text=True, check=False
        )
    except FileNotFoundError as exc:
        raise DispatchError("GitHub CLI (gh) was not found. Install it and run gh auth login.") from exc
    if result.returncode != 0:
        raise DispatchError(result.stderr.strip() or f"command failed with exit code {result.returncode}")
    return result.stdout


def gh_json(path: str) -> dict[str, Any]:
    value = json.loads(run_command(["gh", "api", path]))
    if not isinstance(value, dict):
        raise DispatchError(f"GitHub API response for {path} was not an object")
    return value


def workflow_source(repo: str, path: str) -> str:
    escaped_path = path.replace(" ", "%20")
    response = gh_json(f"repos/{repo}/contents/{escaped_path}?ref={DEFAULT_BRANCH}")
    if response.get("encoding") != "base64" or not isinstance(response.get("content"), str):
        raise DispatchError(f"{repo}: workflow source was not returned as base64")
    try:
        return base64.b64decode(response["content"], validate=False).decode("utf-8")
    except (ValueError, UnicodeDecodeError) as exc:
        raise DispatchError(f"{repo}: could not decode workflow source {path}") from exc


def has_workflow_dispatch(source: str) -> bool:
    return re.search(r"(?m)^[ \t]{0,4}workflow_dispatch[ \t]*:", source) is not None


def preflight(
    targets=TARGETS,
    repo_getter: Callable[[str], dict[str, Any]] | None = None,
    workflow_getter: Callable[[str, str], dict[str, Any]] | None = None,
    source_getter: Callable[[str, str], str] | None = None,
) -> list[WorkflowTarget]:
    repo_getter = repo_getter or (lambda repo: gh_json(f"repos/{repo}"))
    workflow_getter = workflow_getter or (
        lambda repo, path: gh_json(f"repos/{repo}/actions/workflows/{path.rsplit('/', 1)[-1]}")
    )
    source_getter = source_getter or workflow_source

    errors = []
    for target in targets:
        try:
            if not target.repository.startswith(f"{OWNER}/"):
                raise DispatchError("target is outside the reviewed public owner allowlist")
            repository = repo_getter(target.repository)
            if repository.get("full_name", "").lower() != target.repository.lower():
                raise DispatchError("repository identity did not match")
            if repository.get("private") is not False or repository.get("visibility") != "public":
                raise DispatchError("repository is not confirmed public")
            if repository.get("default_branch") != DEFAULT_BRANCH:
                raise DispatchError("default branch is not main")

            workflow = workflow_getter(target.repository, target.workflow)
            if workflow.get("state") != "active" or workflow.get("path") != target.workflow:
                raise DispatchError("workflow is missing, disabled or has a different path")
            source = source_getter(target.repository, target.workflow)
            if not has_workflow_dispatch(source):
                raise DispatchError("workflow does not declare workflow_dispatch")
        except (DispatchError, json.JSONDecodeError) as exc:
            errors.append(f"{target.repository} · {target.workflow}: {exc}")

    if errors:
        raise DispatchError("Preflight failed; no workflows were dispatched:\n- " + "\n- ".join(errors))
    return list(targets)


def dispatch(target: WorkflowTarget, runner: Callable[..., Any] = subprocess.run) -> None:
    command = [
        "gh", "workflow", "run", target.workflow.rsplit("/", 1)[-1],
        "--repo", target.repository, "--ref", DEFAULT_BRANCH,
    ]
    try:
        result = runner(command, capture_output=True, text=True, check=False)
    except FileNotFoundError as exc:
        raise DispatchError("GitHub CLI (gh) was not found") from exc
    if result.returncode != 0:
        detail = (result.stderr or "").strip() or f"gh exited with {result.returncode}"
        raise DispatchError(f"{target.repository} / {target.workflow}: {detail}")


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dispatch", action="store_true", help="send workflow_dispatch events; default is preview only")
    args = parser.parse_args(argv)
    try:
        targets = preflight()
        print("First-run workflows (public repositories only):")
        for target in targets:
            print(f"  {target.label}: {target.repository} / {target.workflow}")
        if not args.dispatch:
            print(f"\nPreview only: {len(targets)} workflows are ready for a manual first run.")
            print("No workflows were started. Re-run with --dispatch after reviewing this list.")
            return 0
        auth = subprocess.run(["gh", "auth", "status"], capture_output=True, text=True, check=False)
        if auth.returncode != 0:
            raise DispatchError("GitHub CLI is not authenticated. Run gh auth login first.")
        completed = []
        for target in targets:
            dispatch(target)
            completed.append(f"{target.repository}/{target.workflow}")
            print(f"DISPATCHED  {target.label}")
        print(f"\nSubmitted {len(completed)} workflow_dispatch events. Check GitHub Actions for run results.")
        return 0
    except DispatchError as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
