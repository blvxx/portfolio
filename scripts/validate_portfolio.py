#!/usr/bin/env python3
"""Validate all public HTML pages and their local navigation using stdlib only."""

from __future__ import annotations

import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parents[1]
HTML_FILES = ("index.html", "now.html", "journal.html", "case-studies.html", "404.html")
REQUIRED_IDS = {
    "index.html": {"focus", "projects", "architecture", "approach", "toolkit", "transparency", "contact"},
    "now.html": {"focus", "next"},
    "journal.html": {"log"},
    "case-studies.html": {"hookstorm", "smartstock", "qa", "support", "backend"},
}


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.ids: list[str] = []
        self.links: list[str] = []
        self.images_without_alt: list[str] = []
        self.title_text = ""
        self.in_title = False
        self.canonical: str | None = None
        self.description = False

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        element_id = values.get("id")
        if element_id:
            self.ids.append(element_id)
        if tag == "a" and values.get("href"):
            self.links.append(values["href"] or "")
        if tag == "img" and values.get("alt") is None:
            self.images_without_alt.append(values.get("src") or "<unknown src>")
        if tag == "title":
            self.in_title = True
        if tag == "link" and values.get("rel") == "canonical":
            self.canonical = values.get("href")
        if tag == "meta" and values.get("name") == "description" and values.get("content", "").strip():
            self.description = True

    def handle_endtag(self, tag: str) -> None:
        if tag == "title":
            self.in_title = False

    def handle_data(self, data: str) -> None:
        if self.in_title:
            self.title_text += data.strip()


def main() -> int:
    errors: list[str] = []
    pages: dict[str, PageParser] = {}

    for filename in HTML_FILES:
        path = ROOT / filename
        if not path.is_file():
            errors.append(f"Missing public page: {filename}")
            continue
        parser = PageParser()
        try:
            parser.feed(path.read_text(encoding="utf-8"))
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
        if not parser.title_text:
            errors.append(f"{filename}: missing title")
        if not parser.description:
            errors.append(f"{filename}: missing meta description")
        if filename != "404.html" and not parser.canonical:
            errors.append(f"{filename}: missing canonical URL")
        if parser.images_without_alt:
            errors.append(f"{filename}: images missing alt: {', '.join(parser.images_without_alt)}")
        pages[filename] = parser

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
                if unquote(parsed.fragment) not in set(target_parser.ids):
                    errors.append(f"{filename}: broken anchor: {href}")

    sitemap = ROOT / "sitemap.xml"
    if not sitemap.is_file():
        errors.append("Missing sitemap.xml")
    else:
        sitemap_text = sitemap.read_text(encoding="utf-8")
        for filename in ("index.html", "now.html", "journal.html", "case-studies.html"):
            expected = "https://blvxx.github.io/portfolio/" if filename == "index.html" else f"https://blvxx.github.io/portfolio/{filename}"
            if expected not in sitemap_text:
                errors.append(f"sitemap.xml: missing {expected}")

    if errors:
        for error in errors:
            print("ERROR:", error)
        return 1

    total_ids = sum(len(parser.ids) for parser in pages.values())
    total_links = sum(len(parser.links) for parser in pages.values())
    print(f"OK: {len(pages)} HTML pages, {total_ids} IDs, {total_links} local/external links; metadata, anchors and sitemap validated.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
