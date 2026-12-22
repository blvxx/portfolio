#!/usr/bin/env python3
"""Preview or synchronize curated metadata for the reviewed public blvxx repositories.

No write occurs by default. Pass --apply after reviewing the diff. The script
first reads all 13 allowlisted repositories and aborts before any write unless
every repository is confirmed public and has main as its default branch.
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
REGISTRY_PATH = ROOT / "docs" / "project-registry.json"
EXPECTED_PUBLIC_REPOSITORIES = {
    "blvxx/HookStorm",
    "blvxx/portfolio",
    "blvxx/blvxx",
    "blvxx/python-backend-projects",
    "blvxx/qa-engineering-labs",
    "blvxx/Data-Analytics-Projects-Dashboards",
    "blvxx/E2E-Automation",
    "blvxx/Web-Development-Services",
    "blvxx/application-support-labs",
    "blvxx/WB-Operations-Intelligence",
    "blvxx/Fluxus-Lima-Excel.CSV",
    "blvxx/SmartStock-ERP-Analytics",
    "blvxx/RXB",
}
TOPIC_RE = re.compile(r"^[a-z0-9](?:[a-z0-9-]{0,48}[a-z0-9])?$")


class MetadataSyncError(RuntimeError):
    """Raised when a metadata operation cannot be completed safely."""


def metadata_payload(entry: dict[str, Any]) -> dict[str, Any]:
    repo = str(entry.get("repository", "<unknown>"))
    metadata = entry.get("github_metadata")
    if not isinstance(metadata, dict):
        raise MetadataSyncError(f"{repo}: missing github_metadata object")
    description = metadata.get("description")
    homepage = metadata.get("homepage")
    topics = metadata.get("topics")
    if not isinstance(description, str) or not description.strip() or len(description) > 350:
        raise MetadataSyncError(f"{repo}: description must contain 1–350 characters")
    if not isinstance(homepage, str) or (homepage and not homepage.startswith("https://")):
        raise MetadataSyncError(f"{repo}: homepage must be HTTPS or an empty string")
    if not isinstance(topics, list) or not 1 <= len(topics) <= 20:
        raise MetadataSyncError(f"{repo}: provide between 1 and 20 topics")
    if not all(isinstance(topic, str) and TOPIC_RE.fullmatch(topic) for topic in topics):
        raise MetadataSyncError(f"{repo}: topics must be lowercase alphanumeric/hyphen slugs")
    if len(set(topics)) != len(topics):
        raise MetadataSyncError(f"{repo}: topics must be unique")
    return {"description": description.strip(), "homepage": homepage.strip(), "topics": topics}


def load_registry(path: Path = REGISTRY_PATH) -> dict[str, Any]:
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, UnicodeDecodeError, json.JSONDecodeError) as exc:
        raise MetadataSyncError(f"Cannot read registry {path}: {exc}") from exc
    if data.get("owner") != "blvxx" or data.get("schema_version") != 2:
        raise MetadataSyncError("Expected blvxx registry schema_version 2")
    entries = data.get("repositories")
    if not isinstance(entries, list):
        raise MetadataSyncError("Registry repositories must be an array")
    names = [entry.get("repository") for entry in entries if isinstance(entry, dict)]
    if len(names) != len(entries) or len(names) != 13:
        raise MetadataSyncError("Expected exactly 13 public repository objects")
    if len(set(names)) != len(names) or set(names) != EXPECTED_PUBLIC_REPOSITORIES:
        raise MetadataSyncError("Registry repository set differs from reviewed public-only allowlist")
    for entry in entries:
        name = entry.get("repository", "")
        if not isinstance(name, str) or not name.startswith("blvxx/") or name.count("/") != 1:
            raise MetadataSyncError(f"Refusing unexpected repository identifier: {name!r}")
        metadata_payload(entry)
    return data


def run_gh(command: list[str], input_text: str | None = None) -> dict[str, Any]:
    try:
        result = subprocess.run(
            command, input=input_text, capture_output=True, text=True, check=False, cwd=ROOT
        )
    except FileNotFoundError as exc:
        raise MetadataSyncError("GitHub CLI (gh) was not found; install it and run gh auth login") from exc
    if result.returncode != 0:
        raise MetadataSyncError(result.stderr.strip() or f"gh exited with {result.returncode}")
    try:
        value = json.loads(result.stdout)
    except json.JSONDecodeError as exc:
        raise MetadataSyncError("GitHub CLI returned invalid JSON") from exc
    if not isinstance(value, dict):
        raise MetadataSyncError("GitHub API response was not a JSON object")
    return value


def fetch_repository(repo: str) -> dict[str, Any]:
    return run_gh(["gh", "api", f"repos/{repo}"])


def current_metadata(repository: dict[str, Any]) -> dict[str, Any]:
    return {
        "description": repository.get("description") or "",
        "homepage": repository.get("homepage") or "",
        "topics": repository.get("topics") or [],
    }


def preflight(registry: dict[str, Any], fetcher=fetch_repository):
    """Read and validate the full public allowlist before returning any write plan."""
    plans = []
    errors = []
    for entry in registry["repositories"]:
        repo = entry["repository"]
        try:
            live = fetcher(repo)
            if str(live.get("full_name", "")).lower() != repo.lower():
                raise MetadataSyncError(f"{repo}: repository identity did not match")
            if live.get("private") is not False or live.get("visibility") != "public":
                raise MetadataSyncError(f"{repo}: visibility is not confirmed public")
            if live.get("default_branch") != "main":
                raise MetadataSyncError(f"{repo}: default branch is not main")
            plans.append((repo, current_metadata(live), metadata_payload(entry)))
        except MetadataSyncError as exc:
            errors.append(str(exc))
    if errors:
        raise MetadataSyncError("Preflight failed; no writes were performed:\n- " + "\n- ".join(errors))
    return plans


def print_plan(plans) -> int:
    changed_repositories = 0
    for repo, current, desired in plans:
        fields = [key for key in ("description", "homepage", "topics") if current[key] != desired[key]]
        if not fields:
            print(f"UNCHANGED  {repo}")
            continue
        changed_repositories += 1
        print(f"UPDATE     {repo}: {', '.join(fields)}")
        for field in fields:
            print(f"  {field}:")
            print(f"    current: {json.dumps(current[field], ensure_ascii=False)}")
            print(f"    desired: {json.dumps(desired[field], ensure_ascii=False)}")
    return changed_repositories


def patch_and_verify(repo: str, desired: dict[str, Any], patcher=run_gh, fetcher=fetch_repository) -> None:
    # GitHub has separate endpoints: PATCH repository details, then PUT all topics.
    details = {"description": desired["description"], "homepage": desired["homepage"]}
    patcher(
        ["gh", "api", "--method", "PATCH", f"repos/{repo}", "--input", "-"],
        json.dumps(details, ensure_ascii=False),
    )
    patcher(
        ["gh", "api", "--method", "PUT", f"repos/{repo}/topics", "--input", "-"],
        json.dumps({"names": desired["topics"]}, ensure_ascii=False),
    )
    verified = current_metadata(fetcher(repo))
    if verified != desired:
        raise MetadataSyncError(
            f"{repo}: read-back verification failed; one or both updates may have applied. "
            "Stop and inspect before retrying."
        )


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--apply", action="store_true", help="apply updates; default is preview only")
    args = parser.parse_args(argv)
    try:
        registry = load_registry()
        plans = preflight(registry)
        changed = print_plan(plans)
        if not args.apply:
            print(f"\nPreview only: {changed} of {len(plans)} repositories would change.")
            print("No changes were made. Add --apply only after reviewing this diff.")
            return 0
        auth = subprocess.run(
            ["gh", "auth", "status"], capture_output=True, text=True, check=False, cwd=ROOT
        )
        if auth.returncode != 0:
            raise MetadataSyncError("GitHub CLI is not authenticated; run gh auth login")
        for repo, current, desired in plans:
            if current == desired:
                print(f"UNCHANGED  {repo}")
                continue
            patch_and_verify(repo, desired)
            print(f"UPDATED    {repo} (read-back verified)")
        print(f"\nCompleted. Public repositories checked: {len(plans)}.")
        return 0
    except MetadataSyncError as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
