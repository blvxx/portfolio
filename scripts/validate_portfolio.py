#!/usr/bin/env python3
"""Validate all public HTML pages and their local navigation using stdlib only."""

from __future__ import annotations

import json
import re
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parents[1]
HTML_FILES = ("index.html", "integration-qa.html", "integration-qa-ru.html", "payment-integration-checklist.html", "payment-integration-checklist-ru.html", "security-data-handling.html", "security-data-handling-ru.html")
SVG_FILES = ("docs/engineering-system-map.svg",)
PORTFOLIO_IMAGE_FILES = (
    "public/images/hero/hero.webp",
    "public/images/hero/pit.webp",
    "public/images/case-studies/bay-fluxus.webp",
    "public/images/case-studies/bay-hookstorm.webp",
    "public/images/case-studies/bay-qa.webp",
    "public/images/case-studies/bay-rxb.webp",
    "public/images/services/service-api.webp",
    "public/images/services/service-data.webp",
    "public/images/services/service-qa.webp",
    "public/images/services/service-support.webp",
    "public/images/case-studies/evidence/hookstorm-cli-report.webp",
    "public/images/case-studies/evidence/fluxus-playwright-report.webp",
    "public/images/case-studies/evidence/rxb-upload-ui.webp",
    "public/images/case-studies/evidence/qa-payment-ui.webp",
)
SOURCE_PNG_BACKUP_FILES = (
    "source-assets/png-originals/hero/hero.png",
    "source-assets/png-originals/hero/pit.png",
    "source-assets/png-originals/case-studies/bay-fluxus.png",
    "source-assets/png-originals/case-studies/bay-hookstorm.png",
    "source-assets/png-originals/case-studies/bay-qa.png",
    "source-assets/png-originals/case-studies/bay-rxb.png",
    "source-assets/png-originals/services/service-api.png",
    "source-assets/png-originals/services/service-data.png",
    "source-assets/png-originals/services/service-qa.png",
    "source-assets/png-originals/services/service-support.png",
    "source-assets/png-originals/case-studies/evidence/hookstorm-cli-report.png",
    "source-assets/png-originals/case-studies/evidence/fluxus-playwright-report.png",
    "source-assets/png-originals/case-studies/evidence/rxb-upload-ui.png",
    "source-assets/png-originals/case-studies/evidence/qa-payment-ui.png",
)
MAX_PORTFOLIO_IMAGE_BYTES = 600 * 1024
MAX_SOURCE_BACKUP_BYTES = 5 * 1024 * 1024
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
VALID_MATURITY = {"alpha", "local_mvp", "demo", "portfolio", "published"}

EXPECTED_LANG = {
    "integration-qa.html": "en",
    "integration-qa-ru.html": "ru",
    "payment-integration-checklist.html": "en",
    "payment-integration-checklist-ru.html": "ru",
    "security-data-handling.html": "en",
    "security-data-handling-ru.html": "ru",
}

REQUIRED_IDS = {
    "index.html": {"root"},
    "integration-qa.html": {"service", "coverage", "demo", "csv-demo", "pilot", "process", "limits", "contact"},
    "integration-qa-ru.html": {"service", "coverage", "demo", "csv-demo", "pilot", "process", "limits", "contact"},
    "now.html": {"focus", "next"},
    "journal.html": {"log"},
    "case-studies.html": {"hookstorm", "smartstock", "qa", "support", "backend", "wbops"},
    "engineering-map.html": {"model", "domains", "evidence", "supporting", "principles"},
    "ci-status.html": {"overview", "matrix", "notes"},
    "security-data-handling.html": {"main-content"},
    "security-data-handling-ru.html": {"main-content"},
}


def validate_portfolio_images(errors: list[str]) -> None:
    """Verify optimized public WebP assets and the archived lossless PNG sources."""
    for filename in PORTFOLIO_IMAGE_FILES:
        path = ROOT / filename
        if not path.is_file():
            errors.append(f"Missing optimized portfolio image: {filename}")
            continue
        size = path.stat().st_size
        if size <= 0:
            errors.append(f"Portfolio image is empty: {filename}")
        elif size > MAX_PORTFOLIO_IMAGE_BYTES:
            errors.append(
                f"Portfolio WebP exceeds 600 KiB: {filename} ({size / 1024:.0f} KiB)"
            )
        else:
            with path.open("rb") as image_file:
                signature = image_file.read(12)
            if signature[:4] != b"RIFF" or signature[8:12] != b"WEBP":
                errors.append(f"Portfolio image is not a valid WebP file: {filename}")

    for filename in SOURCE_PNG_BACKUP_FILES:
        path = ROOT / filename
        if not path.is_file():
            errors.append(f"Missing original PNG backup: {filename}")
            continue
        size = path.stat().st_size
        if size <= 0 or size > MAX_SOURCE_BACKUP_BYTES:
            errors.append(f"Original PNG backup has an invalid size: {filename}")
            continue
        with path.open("rb") as image_file:
            signature = image_file.read(8)
        if signature != b"\x89PNG\r\n\x1a\n":
            errors.append(f"Original image backup is not a valid PNG: {filename}")

    public_images = ROOT / "public" / "images"
    leftover_pngs = sorted(path.relative_to(ROOT).as_posix() for path in public_images.rglob("*.png"))
    if leftover_pngs:
        errors.append(
            "Unoptimized PNG files remain in the public image directory: "
            + ", ".join(leftover_pngs)
        )


def validate_project_registry(errors: list[str]) -> None:
    path = ROOT / "docs" / "project-registry.json"
    if not path.is_file():
        errors.append("Missing docs/project-registry.json")
        return
    try:
        registry = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, UnicodeDecodeError, json.JSONDecodeError) as exc:
        errors.append(f"docs/project-registry.json: cannot parse JSON: {exc}")
        return

    entries = registry.get("repositories")
    if registry.get("schema_version") != 2 or not isinstance(entries, list):
        errors.append("docs/project-registry.json: expected schema_version 2 and a repositories array")
        return
    if not isinstance(registry.get("policy"), dict):
        errors.append("docs/project-registry.json: missing policy object")
    if "private" in str(registry.get("scope", "")).lower() and "excluded" not in str(registry.get("scope", "")).lower():
        errors.append("docs/project-registry.json: scope must explicitly exclude private repositories")

    names = [entry.get("repository") for entry in entries if isinstance(entry, dict)]
    if len(names) != len(entries):
        errors.append("docs/project-registry.json: every repository entry must be an object")
        return
    duplicates = sorted({name for name in names if names.count(name) > 1})
    if duplicates:
        errors.append("docs/project-registry.json: duplicate repositories: " + ", ".join(duplicates))
    if set(names) != EXPECTED_PUBLIC_REPOSITORIES:
        missing = sorted(EXPECTED_PUBLIC_REPOSITORIES - set(names))
        unexpected = sorted(set(names) - EXPECTED_PUBLIC_REPOSITORIES)
        if missing:
            errors.append("docs/project-registry.json: public repositories missing: " + ", ".join(missing))
        if unexpected:
            errors.append("docs/project-registry.json: unexpected repositories: " + ", ".join(unexpected))

    for entry in entries:
        name = entry.get("repository", "<unknown>")
        required = (
            "name", "category", "maturity", "description", "limitations",
            "license", "last_reviewed_at", "last_reviewed_sha",
            "automation_profile", "remediation_priority", "next_actions", "review_scope",
        )
        for field in required:
            if field not in entry:
                errors.append(f"docs/project-registry.json: {name} missing {field}")
        if entry.get("maturity") not in VALID_MATURITY:
            errors.append(f"docs/project-registry.json: {name} has invalid maturity")

        metadata = entry.get("github_metadata")
        if not isinstance(metadata, dict):
            errors.append(f"docs/project-registry.json: {name} must declare github_metadata")
        else:
            description = metadata.get("description")
            homepage = metadata.get("homepage")
            topics = metadata.get("topics")
            if not isinstance(description, str) or not description.strip() or len(description) > 350:
                errors.append(f"docs/project-registry.json: {name} has invalid GitHub description (1–350 chars required)")
            if not isinstance(homepage, str) or (homepage and not homepage.startswith("https://")):
                errors.append(f"docs/project-registry.json: {name} has invalid GitHub homepage; use HTTPS or empty string")
            if not isinstance(topics, list) or not 1 <= len(topics) <= 20:
                errors.append(f"docs/project-registry.json: {name} must declare 1–20 GitHub topics")
            elif not all(
                isinstance(topic, str) and re.fullmatch(r"[a-z0-9](?:[a-z0-9-]{0,48}[a-z0-9])?", topic)
                for topic in topics
            ):
                errors.append(f"docs/project-registry.json: {name} has invalid GitHub topic slugs")
            elif len(set(topics)) != len(topics):
                errors.append(f"docs/project-registry.json: {name} has duplicate GitHub topic slugs")
        if not isinstance(entry.get("limitations"), list) or not entry.get("limitations"):
            errors.append(f"docs/project-registry.json: {name} must disclose known limitations")
        if not re.fullmatch(r"[0-9a-f]{40}", str(entry.get("last_reviewed_sha", ""))):
            errors.append(f"docs/project-registry.json: {name} has an invalid last_reviewed_sha")
        if entry.get("remediation_priority") not in {"P0", "P1", "P2", "P3"}:
            errors.append(f"docs/project-registry.json: {name} has an invalid remediation_priority")
        if not isinstance(entry.get("next_actions"), list) or not entry.get("next_actions") or not all(isinstance(item, str) and item.strip() for item in entry.get("next_actions", [])):
            errors.append(f"docs/project-registry.json: {name} must have non-empty next_actions")
        if not isinstance(entry.get("automation_profile"), str) or not entry["automation_profile"].strip():
            errors.append(f"docs/project-registry.json: {name} must have an automation_profile")
        if not isinstance(entry.get("review_scope"), str) or not entry["review_scope"].strip():
            errors.append(f"docs/project-registry.json: {name} must describe its review scope")
        if not isinstance(entry.get("license"), str) or not entry["license"].strip():
            errors.append(f"docs/project-registry.json: {name} must disclose license status")
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", str(entry.get("last_reviewed_at", ""))):
            errors.append(f"docs/project-registry.json: {name} has an invalid last_reviewed_at date")

        targets = entry.get("verification_targets")
        if not isinstance(targets, list) or not targets:
            errors.append(f"docs/project-registry.json: {name} must declare verification_targets")
        else:
            target_ids: set[str] = set()
            valid_modes = {"every_main_push", "path_scoped", "scheduled_or_manual", "path_scoped_or_scheduled"}
            valid_purposes = {"quality", "inventory", "deployment_smoke", "data_refresh", "asset_generation"}
            for target in targets:
                if not isinstance(target, dict):
                    errors.append(f"docs/project-registry.json: {name} has a non-object verification target")
                    continue
                target_id = target.get("id")
                target_name = target.get("name")
                workflow_path = target.get("workflow_path")
                if not isinstance(target_id, str) or not re.fullmatch(r"[a-z0-9][a-z0-9-]*", target_id):
                    errors.append(f"docs/project-registry.json: {name} has an invalid verification target id")
                elif target_id in target_ids:
                    errors.append(f"docs/project-registry.json: {name} has duplicate verification target id {target_id}")
                else:
                    target_ids.add(target_id)
                if not isinstance(target_name, str) or not target_name.strip():
                    errors.append(f"docs/project-registry.json: {name} has a verification target without a name")
                if not isinstance(workflow_path, str) or not re.fullmatch(r"\.github/workflows/[A-Za-z0-9._-]+\.ya?ml", workflow_path):
                    errors.append(f"docs/project-registry.json: {name} has an invalid verification workflow_path")
                if not isinstance(target.get("scope"), str) or not target["scope"].strip():
                    errors.append(f"docs/project-registry.json: {name} has a verification target without a scope")
                if target.get("mode") not in valid_modes:
                    errors.append(f"docs/project-registry.json: {name} has an invalid verification target mode")
                if target.get("purpose") not in valid_purposes:
                    errors.append(f"docs/project-registry.json: {name} has an invalid verification target purpose")
        gaps = entry.get("verification_gaps", [])
        if not isinstance(gaps, list) or not all(isinstance(item, str) and item.strip() for item in gaps):
            errors.append(f"docs/project-registry.json: {name} verification_gaps must be an array of non-empty strings")


def validate_ci_status_snapshot(errors: list[str]) -> None:
    path = ROOT / "docs" / "ci-status.json"
    if not path.is_file():
        errors.append("Missing public CI snapshot: docs/ci-status.json")
        return
    try:
        snapshot = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, UnicodeDecodeError, json.JSONDecodeError) as exc:
        errors.append(f"docs/ci-status.json: cannot parse JSON: {exc}")
        return
    if not isinstance(snapshot, dict) or snapshot.get("schema_version") != 1:
        errors.append("docs/ci-status.json: expected schema_version 1 object")
        return
    if snapshot.get("scope") != "public_repositories_only" or snapshot.get("private_repositories_included") is not False:
        errors.append("docs/ci-status.json: snapshot must explicitly be public-only")
    repositories = snapshot.get("repositories")
    if not isinstance(repositories, list):
        errors.append("docs/ci-status.json: repositories must be an array")
        return
    if snapshot.get("repository_count") != len(repositories):
        errors.append("docs/ci-status.json: repository_count must match the public repository array")
    for repo in repositories:
        if not isinstance(repo, dict):
            errors.append("docs/ci-status.json: every repository must be an object")
            continue
        name = repo.get("repository")
        if not isinstance(name, str) or not re.fullmatch(r"blvxx/[A-Za-z0-9._-]+", name):
            errors.append("docs/ci-status.json: invalid public repository name")
        targets = repo.get("verification_targets")
        if not isinstance(targets, list):
            errors.append(f"docs/ci-status.json: {name} verification_targets must be an array")
            continue
        for target in targets:
            if not isinstance(target, dict):
                errors.append(f"docs/ci-status.json: {name} contains a non-object verification target")
                continue
            if not isinstance(target.get("workflow_path"), str) or not target["workflow_path"].startswith(".github/workflows/"):
                errors.append(f"docs/ci-status.json: {name} contains an invalid workflow path")
            if target.get("state") not in {"success", "failure", "in_progress", "cancelled", "skipped", "unknown", "stale", "never_run"}:
                errors.append(f"docs/ci-status.json: {name} contains an invalid workflow state")
            for run_key in ("current_sha_run", "last_main_run"):
                run = target.get(run_key)
                if run is not None and not isinstance(run, dict):
                    errors.append(f"docs/ci-status.json: {name} {run_key} must be an object or null")
                    continue
                if isinstance(run, dict):
                    if run.get("url") and not str(run["url"]).startswith(f"https://github.com/{name}/actions/runs/"):
                        errors.append(f"docs/ci-status.json: {name} contains a non-repository workflow URL")
                    if run.get("head_sha") and not re.fullmatch(r"[0-9a-f]{40}", str(run["head_sha"])):
                        errors.append(f"docs/ci-status.json: {name} contains an invalid workflow SHA")
    forbidden_keys = {"stale_pull_requests", "stale_issues", "issue_body", "pull_request_body"}
    if forbidden_keys.intersection(snapshot.keys()):
        errors.append("docs/ci-status.json: snapshot must not include issue/PR detail")






def validate_ci_test_metrics_snapshot(errors: list[str]) -> None:
    path = ROOT / "docs" / "ci-test-metrics.json"
    if not path.is_file():
        errors.append("Missing public CI test metrics: docs/ci-test-metrics.json")
        return
    try:
        snapshot = json.loads(path.read_text(encoding="utf-8"))
        ci_snapshot = json.loads((ROOT / "docs" / "ci-status.json").read_text(encoding="utf-8"))
        registry = json.loads((ROOT / "docs" / "project-registry.json").read_text(encoding="utf-8"))
    except (OSError, UnicodeDecodeError, json.JSONDecodeError) as exc:
        errors.append(f"docs/ci-test-metrics.json: cannot parse related snapshot data: {exc}")
        return

    if not isinstance(snapshot, dict) or snapshot.get("schema_version") != 1:
        errors.append("docs/ci-test-metrics.json: expected schema_version 1 object")
        return
    if snapshot.get("scope") != "public_repositories_only" or snapshot.get("private_repositories_included") is not False:
        errors.append("docs/ci-test-metrics.json: snapshot must explicitly be public-only")
    source_generated = snapshot.get("source_snapshot_generated_at")
    ci_generated = ci_snapshot.get("generated_at")
    if not isinstance(source_generated, str) or not source_generated.strip():
        errors.append("docs/ci-test-metrics.json: source_snapshot_generated_at is required")
    elif isinstance(ci_generated, str) and source_generated > ci_generated:
        errors.append("docs/ci-test-metrics.json: source snapshot timestamp cannot be newer than the CI snapshot")

    entries = registry.get("repositories", [])
    expected_targets = {
        item.get("repository"): {
            target.get("id"): target.get("purpose")
            for target in item.get("verification_targets", [])
            if isinstance(target, dict)
        }
        for item in entries if isinstance(item, dict)
    }
    expected_names = set(EXPECTED_PUBLIC_REPOSITORIES)
    repositories = snapshot.get("repositories")
    if not isinstance(repositories, list):
        errors.append("docs/ci-test-metrics.json: repositories must be an array")
        return
    names = [item.get("repository") for item in repositories if isinstance(item, dict)]
    if snapshot.get("repository_count") != len(repositories):
        errors.append("docs/ci-test-metrics.json: repository_count must match repositories")
    if len(names) != len(repositories) or set(names) != expected_names or len(set(names)) != len(names):
        errors.append("docs/ci-test-metrics.json: repository set must exactly match the public registry")

    allowed_statuses = {
        "not_applicable", "no_run", "in_progress", "no_artifacts", "artifact_too_large",
        "no_supported_report", "download_unavailable", "artifacts_unavailable",
        "not_collected", "available", "partial",
    }
    totals = {
        "targets_with_reports": 0,
        "total_test_executions": 0,
        "passed": 0,
        "failed": 0,
        "errors": 0,
        "skipped": 0,
        "flaky": 0,
    }
    target_count = 0

    for repo in repositories:
        if not isinstance(repo, dict):
            continue
        name = repo.get("repository")
        targets = repo.get("targets")
        if not isinstance(targets, list):
            errors.append(f"docs/ci-test-metrics.json: {name} targets must be an array")
            continue
        expected = expected_targets.get(name, {})
        ids = [target.get("target_id") for target in targets if isinstance(target, dict)]
        if len(ids) != len(targets) or set(ids) != set(expected) or len(set(ids)) != len(ids):
            errors.append(f"docs/ci-test-metrics.json: {name} target ids do not match the project registry")
        for target in targets:
            if not isinstance(target, dict):
                continue
            target_count += 1
            target_id = target.get("target_id")
            status = target.get("status")
            purpose = expected.get(target_id)
            if status not in allowed_statuses:
                errors.append(f"docs/ci-test-metrics.json: {name}/{target_id} has invalid status")
                continue
            if purpose != "quality" and status != "not_applicable":
                errors.append(f"docs/ci-test-metrics.json: {name}/{target_id} is not a quality target")
            if purpose == "quality" and status == "not_applicable":
                errors.append(f"docs/ci-test-metrics.json: {name}/{target_id} cannot be not_applicable")
            run = target.get("run")
            if run is not None:
                if not isinstance(run, dict):
                    errors.append(f"docs/ci-test-metrics.json: {name}/{target_id} run must be an object or null")
                else:
                    if run.get("head_sha") and not re.fullmatch(r"[0-9a-f]{40}", str(run["head_sha"])):
                        errors.append(f"docs/ci-test-metrics.json: {name}/{target_id} has an invalid run SHA")
                    if run.get("url") and not str(run["url"]).startswith(f"https://github.com/{name}/actions/runs/"):
                        errors.append(f"docs/ci-test-metrics.json: {name}/{target_id} has a non-repository run URL")

            metric_data = target.get("metrics")
            if status in {"available", "partial"}:
                if not isinstance(metric_data, dict):
                    errors.append(f"docs/ci-test-metrics.json: {name}/{target_id} is missing metric totals")
                    continue
                required_counts = ("total", "passed", "failed", "errors", "skipped", "flaky", "unique_test_cases")
                for key in required_counts:
                    value = metric_data.get(key)
                    if not isinstance(value, int) or value < 0:
                        errors.append(f"docs/ci-test-metrics.json: {name}/{target_id} has invalid {key}")
                if all(isinstance(metric_data.get(key), int) and metric_data[key] >= 0 for key in required_counts):
                    observed = metric_data["passed"] + metric_data["failed"] + metric_data["errors"] + metric_data["skipped"]
                    if observed != metric_data["total"]:
                        errors.append(f"docs/ci-test-metrics.json: {name}/{target_id} test totals do not reconcile")
                    if metric_data["unique_test_cases"] > metric_data["total"]:
                        errors.append(f"docs/ci-test-metrics.json: {name}/{target_id} unique tests exceed executions")
                    if metric_data["flaky"] > metric_data["passed"]:
                        errors.append(f"docs/ci-test-metrics.json: {name}/{target_id} flaky count exceeds passed tests")
                    totals["targets_with_reports"] += 1
                    totals["total_test_executions"] += metric_data["total"]
                    for key in ("passed", "failed", "errors", "skipped", "flaky"):
                        totals[key] += metric_data[key]
                frameworks = metric_data.get("frameworks")
                if not isinstance(frameworks, list) or not all(item in {"junit", "playwright", "vitest", "allure"} for item in frameworks):
                    errors.append(f"docs/ci-test-metrics.json: {name}/{target_id} has invalid report frameworks")
            elif metric_data is not None:
                errors.append(f"docs/ci-test-metrics.json: {name}/{target_id} must not present unavailable metrics as zero")

    if snapshot.get("target_count") != target_count:
        errors.append("docs/ci-test-metrics.json: target_count must match the target matrix")
    summary = snapshot.get("summary")
    if not isinstance(summary, dict):
        errors.append("docs/ci-test-metrics.json: summary must be an object")
    else:
        for key, expected_value in totals.items():
            if summary.get(key) != expected_value:
                errors.append(f"docs/ci-test-metrics.json: summary {key} does not match target metrics")


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.ids: list[str] = []
        self.links: list[str] = []
        self.images: list[str] = []
        self.images_without_alt: list[str] = []
        self.viewport = False
        self.title_text = ""
        self.in_title = False
        self.canonical: str | None = None
        self.description = False
        self.lang: str | None = None

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        if tag == "html":
            self.lang = values.get("lang")
        element_id = values.get("id")
        if element_id:
            self.ids.append(element_id)
        if tag == "a" and values.get("href"):
            self.links.append(values["href"] or "")
        if tag == "img":
            if values.get("src"):
                self.images.append(values["src"] or "")
            if values.get("alt") is None:
                self.images_without_alt.append(values.get("src") or "<unknown src>")
        if tag == "title":
            self.in_title = True
        if tag == "link" and values.get("rel") == "canonical":
            self.canonical = values.get("href")
        if tag == "meta" and values.get("name") == "description" and values.get("content", "").strip():
            self.description = True
        if tag == "meta" and values.get("name") == "viewport" and values.get("content", "").strip():
            self.viewport = True

    def handle_endtag(self, tag: str) -> None:
        if tag == "title":
            self.in_title = False

    def handle_data(self, data: str) -> None:
        if self.in_title:
            self.title_text += data.strip()




REACT_ANCHORS = {
    "focus", "projects", "case-studies", "fluxus", "qa", "hookstorm",
    "smartstock", "wbops", "backend", "support", "engineering-map", "ci-evidence", "services", "about", "contact",
}


REACT_REQUIRED_MARKERS = {
    "src/App.tsx": ("<Header", "<Hero", "<Projects", "<CaseStudies", "<EngineeringMap", "<CiEvidence", "<Services", "<About", "<Contact", "<Footer"),
    "src/components/Hero.tsx": ('id="focus"', "HERO_PHOTO", "hero-photo-frame", "portfolioImages.hero", 'href="#projects"'),
    "src/components/Projects.tsx": ('id="projects"', "Fluxus Lima", "QA Engineering Labs", "HookStorm", "caseStudyId"),
    "src/components/CaseStudies.tsx": ('id="case-studies"', "fluxus", "hookstorm", "QA Engineering Labs", "smartstock", "wbops", "backend", "support"),
    "src/components/EngineeringMap.tsx": ('id="engineering-map"', "FastAPI", "Playwright", "PostgreSQL"),
    "src/components/CiEvidence.tsx": ('id="ci-evidence"', "github.com/", "workflow.purpose[language]"),
    "src/components/Services.tsx": ('id="services"', "services.backendTitle", "services.qaTitle"),
    "src/components/About.tsx": ('id="about"', "PostgreSQL", "GitHub Actions"),
    "src/components/Contact.tsx": ('id="contact"', "blvx8x@gmail.com", "t.me/blvlxx"),
    "src/components/Header.tsx": ("#projects", "#case-studies", "#engineering-map", "#ci-evidence", "#services", "#contact"),
    "src/components/Footer.tsx": ("github.com/blvxx/portfolio",),
    "src/i18n.ts": ("'nav.projects'", "'nav.caseStudies'", "'nav.services'", "'contact.title'"),
    "src/index.css": ("prefers-reduced-motion", ".reveal.is-visible"),
}


def validate_react_source(errors: list[str]) -> None:
    """Validate visible React sections when index.html is a Vite shell."""
    if not (ROOT / "src" / "App.tsx").is_file():
        return
    for relative_path, markers in REACT_REQUIRED_MARKERS.items():
        path = ROOT / relative_path
        if not path.is_file():
            errors.append(f"Missing React portfolio source: {relative_path}")
            continue
        try:
            source = path.read_text(encoding="utf-8")
        except (OSError, UnicodeDecodeError) as exc:
            errors.append(f"Cannot read React portfolio source {relative_path}: {exc}")
            continue
        for marker in markers:
            if marker not in source:
                errors.append(f"{relative_path}: required React marker missing: {marker}")




def main() -> int:
    errors: list[str] = []
    pages: dict[str, PageParser] = {}
    validate_project_registry(errors)
    validate_portfolio_images(errors)
    validate_ci_status_snapshot(errors)
    validate_ci_test_metrics_snapshot(errors)
    validate_react_source(errors)

    for filename in HTML_FILES:
        path = ROOT / filename
        if not path.is_file():
            errors.append(f"Missing public page: {filename}")
            continue
        parser = PageParser()
        try:
            source = path.read_text(encoding="utf-8")
            parser.feed(source)
            parser.close()
        except (UnicodeDecodeError, ValueError) as exc:
            errors.append(f"Cannot parse {filename}: {exc}")
            continue

        duplicates = sorted({item for item in parser.ids if parser.ids.count(item) > 1})
        if duplicates:
            errors.append(f"{filename}: duplicate IDs: {', '.join(duplicates)}")
        missing_ids = sorted(REQUIRED_IDS.get(filename, set()) - set(parser.ids))
        if missing_ids:
            errors.append(f"{filename}: required anchors missing: {', '.join(missing_ids)}")
        if filename in EXPECTED_LANG and parser.lang != EXPECTED_LANG[filename]:
            errors.append(f"{filename}: expected html lang={EXPECTED_LANG[filename]!r}, got {parser.lang!r}")
        if filename in {"integration-qa.html", "payment-integration-checklist.html", "security-data-handling.html"} and re.search(r"[\u0400-\u04FF]", source):
            errors.append(f"{filename}: Russian/Cyrillic text detected on an English client page")
        if filename in {"integration-qa.html", "security-data-handling.html"} and "blvxx" not in parser.title_text.lower():
            errors.append(f"{filename}: blvxx brand missing from title")
        if not parser.title_text:
            errors.append(f"{filename}: missing title")
        if not parser.description:
            errors.append(f"{filename}: missing meta description")
        if not parser.viewport:
            errors.append(f"{filename}: missing viewport metadata")
        if filename != "404.html" and not parser.canonical:
            errors.append(f"{filename}: missing canonical URL")
        if parser.images_without_alt:
            errors.append(f"{filename}: images missing alt: {', '.join(parser.images_without_alt)}")
        pages[filename] = parser

    for filename, parser in pages.items():
        for src in parser.images:
            parsed = urlparse(src)
            if parsed.scheme or parsed.netloc or src.startswith("//"):
                continue
            target_path = unquote(parsed.path)
            if not target_path:
                continue
            target = target_path.lstrip("/")
            if target == "portfolio" or target == "portfolio/":
                target = "index.html"
            elif target.startswith("portfolio/"):
                target = target[len("portfolio/"):]
            target_file = ROOT / target
            if target.endswith("/"):
                target_file = target_file / "index.html"
            if not target_file.is_file():
                errors.append(f"{filename}: broken local image: {src}")

    for filename in SVG_FILES:
        path = ROOT / filename
        if not path.is_file():
            errors.append(f"Missing SVG asset: {filename}")
            continue
        try:
            root = ET.parse(path).getroot()
        except (ET.ParseError, OSError) as exc:
            errors.append(f"{filename}: invalid SVG/XML: {exc}")
            continue
        local_name = root.tag.rsplit("}", 1)[-1]
        child_names = {child.tag.rsplit("}", 1)[-1].lower() for child in root}
        if local_name.lower() != "svg":
            errors.append(f"{filename}: root element is not <svg>")
        if not root.get("viewBox"):
            errors.append(f"{filename}: missing viewBox")
        if "title" not in child_names or "desc" not in child_names:
            errors.append(f"{filename}: missing accessible <title> or <desc>")

    for filename, parser in pages.items():
        for href in parser.links:
            parsed = urlparse(href)
            if parsed.scheme or parsed.netloc or href.startswith("//"):
                continue
            target_path = unquote(parsed.path)
            if target_path == "":
                target = filename
            else:
                target = target_path.lstrip("/")
                if target == "portfolio" or target == "portfolio/":
                    target = "index.html"
                elif target.startswith("portfolio/"):
                    target = target[len("portfolio/"):]
            target_file = ROOT / target
            if target.endswith("/"):
                target_file = target_file / "index.html"
                target = target + "index.html"
            if not target_file.is_file():
                errors.append(f"{filename}: broken local link: {href}")
                continue
            if parsed.fragment and target_file.suffix.lower() == ".html":
                target_parser = pages.get(target)
                if target_parser is None:
                    target_parser = PageParser()
                    target_parser.feed(target_file.read_text(encoding="utf-8"))
                available_ids = set(target_parser.ids)
                if target == "index.html" and (ROOT / "src" / "App.tsx").is_file():
                    available_ids.update(REACT_ANCHORS)
                if unquote(parsed.fragment) not in available_ids:
                    errors.append(f"{filename}: broken anchor: {href}")

    sitemap = ROOT / "sitemap.xml"
    if not sitemap.is_file():
        errors.append("Missing sitemap.xml")
    else:
        try:
            sitemap_root = ET.parse(sitemap).getroot()
            sitemap_urls = {
                child.text.strip()
                for node in sitemap_root
                if node.tag.rsplit("}", 1)[-1] == "url"
                for child in node
                if child.tag.rsplit("}", 1)[-1] == "loc" and child.text
            }
        except (ET.ParseError, OSError) as exc:
            errors.append(f"sitemap.xml: invalid XML: {exc}")
            sitemap_urls = set()
        for filename in ("index.html", "integration-qa.html", "integration-qa-ru.html", "payment-integration-checklist.html", "payment-integration-checklist-ru.html", "security-data-handling.html", "security-data-handling-ru.html"):
            expected = "https://blvxx.github.io/portfolio/" if filename == "index.html" else f"https://blvxx.github.io/portfolio/{filename}"
            if expected not in sitemap_urls:
                errors.append(f"sitemap.xml: missing {expected}")

    if errors:
        for error in errors:
            print("ERROR:", error)
        return 1

    total_ids = sum(len(parser.ids) for parser in pages.values())
    total_links = sum(len(parser.links) for parser in pages.values())
    print(f"OK: {len(pages)} HTML pages, {total_ids} IDs, {total_links} local/external links; metadata, anchors, sitemap and {len(PORTFOLIO_IMAGE_FILES)} portfolio images validated.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
