#!/usr/bin/env python3
"""Validate the static portfolio page using only the Python standard library."""

from __future__ import annotations

import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
HTML_FILE = ROOT / "index.html"


class PortfolioParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.ids: list[str] = []
        self.hrefs: list[str] = []
        self.images_without_alt: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        element_id = values.get("id")
        if element_id:
            self.ids.append(element_id)
        href = values.get("href")
        if href:
            self.hrefs.append(href)
        if tag == "img" and values.get("alt") is None:
            self.images_without_alt.append(values.get("src") or "<unknown src>")


def main() -> int:
    if not HTML_FILE.is_file():
        print("ERROR: index.html is missing")
        return 1

    source = HTML_FILE.read_text(encoding="utf-8")
    parser = PortfolioParser()
    parser.feed(source)
    parser.close()

    errors: list[str] = []
    duplicates = sorted({item for item in parser.ids if parser.ids.count(item) > 1})
    if duplicates:
        errors.append("Duplicate HTML id values: " + ", ".join(duplicates))

    id_set = set(parser.ids)
    for href in parser.hrefs:
        parsed = urlparse(href)
        if parsed.scheme or parsed.netloc or not parsed.fragment:
            continue
        if parsed.path in ("", "index.html") and parsed.fragment not in id_set:
            errors.append(f"Broken in-page anchor: {href}")

    if parser.images_without_alt:
        errors.append("Images missing alt text: " + ", ".join(parser.images_without_alt))

    required_sections = {"focus", "experience", "projects", "architecture", "approach", "toolkit", "transparency", "contact"}
    missing = sorted(required_sections - id_set)
    if missing:
        errors.append("Required portfolio sections missing: " + ", ".join(missing))

    if errors:
        for error in errors:
            print("ERROR:", error)
        return 1

    print(f"OK: {len(id_set)} unique IDs, {len(parser.hrefs)} links, all image alt attributes present.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
