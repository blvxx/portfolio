#!/usr/bin/env python3
"""Focused checks for the self-contained NovaSkill assignment dashboard."""

from __future__ import annotations

import re
import shutil
import subprocess
import sys
import tempfile
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / "novaskill-sales-dashboard" / "index.html"
REQUIRED_IDS = {
    "top", "page-title", "trend-chart", "kpi-warm", "kpi-hot", "kpi-rate",
    "kpi-rate-note", "kpi-scenario", "funnel-caption", "funnel-stages",
    "manager-range", "manager-output", "team-status", "open-recommendation",
    "recommendation-modal", "close-recommendation",
}


class DashboardParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.ids: list[str] = []
        self.anchor_targets: list[str] = []
        self.sections = 0
        self.lang: str | None = None
        self.title = False
        self.title_text = ""
        self.viewport = False
        self.description = False
        self.canonical = False

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        if tag == "html":
            self.lang = values.get("lang")
        if values.get("id"):
            self.ids.append(values["id"] or "")
        if tag == "section":
            self.sections += 1
        if tag == "a" and (values.get("href") or "").startswith("#"):
            self.anchor_targets.append((values.get("href") or "")[1:])
        if tag == "meta" and values.get("name") == "viewport":
            self.viewport = bool(values.get("content"))
        if tag == "meta" and values.get("name") == "description":
            self.description = bool(values.get("content", "").strip())
        if tag == "link" and values.get("rel") == "canonical":
            self.canonical = bool(values.get("href"))

    def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        self.handle_starttag(tag, attrs)

    def handle_endtag(self, tag: str) -> None:
        if tag == "title":
            self.title = False

    def handle_data(self, data: str) -> None:
        if self.title:
            self.title_text += data.strip()


def main() -> int:
    errors: list[str] = []
    if not PAGE.is_file():
        print(f"ERROR: missing {PAGE.relative_to(ROOT)}")
        return 1

    source = PAGE.read_text(encoding="utf-8")
    parser = DashboardParser()
    parser.feed(source)
    parser.close()

    duplicates = sorted({item for item in parser.ids if parser.ids.count(item) > 1})
    if duplicates:
        errors.append("duplicate IDs: " + ", ".join(duplicates))
    missing = sorted(REQUIRED_IDS - set(parser.ids))
    if missing:
        errors.append("missing required IDs: " + ", ".join(missing))
    missing_anchors = sorted(set(parser.anchor_targets) - set(parser.ids))
    if missing_anchors:
        errors.append("broken local anchors: " + ", ".join(missing_anchors))
    if parser.lang != "ru":
        errors.append("expected html lang=ru")
    if not re.search(r"<title>[^<]+</title>", source, re.I):
        errors.append("missing document title")
    if not parser.viewport:
        errors.append("missing viewport metadata")
    if not parser.description:
        errors.append("missing meta description")
    if not parser.canonical:
        errors.append("missing canonical URL")
    if not 5 <= parser.sections <= 7:
        errors.append(f"expected 5–7 main sections, got {parser.sections}")

    script_match = re.search(r"<script>(.*?)</script>", source, re.S | re.I)
    if not script_match:
        errors.append("missing inline JavaScript")
    else:
        node = shutil.which("node")
        if not node:
            errors.append("Node.js is required for JavaScript syntax validation")
        else:
            with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8") as handle:
                handle.write(script_match.group(1))
                handle.flush()
                result = subprocess.run(
                    [node, "--check", handle.name],
                    capture_output=True,
                    text=True,
                    check=False,
                )
                if result.returncode:
                    errors.append("JavaScript syntax check failed: " + result.stderr.strip())

    if errors:
        for error in errors:
            print("ERROR:", error)
        return 1

    print(
        f"OK: NovaSkill dashboard validated — {parser.sections} sections, "
        f"{len(parser.ids)} unique IDs, responsive metadata and JavaScript syntax."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
