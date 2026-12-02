#!/usr/bin/env python3
"""Lightweight, dependency-free AGROVERSE static-site checks."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import sys

ROOT = Path(__file__).resolve().parents[1]
HTML_FILES = sorted(ROOT.glob("*.html"))
errors = []

class PageAudit(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.ids = set()
        self.links = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        element_id = attrs.get("id")
        if element_id:
            if element_id in self.ids:
                errors.append(f"{self.path.name}: duplicate id '{element_id}'")
            self.ids.add(element_id)
        for attr in ("href", "src"):
            value = attrs.get(attr)
            if value:
                self.links.append((tag, attr, value))

audits = {}
for page in HTML_FILES:
    parser = PageAudit(page)
    try:
        parser.feed(page.read_text(encoding="utf-8"))
        parser.close()
    except Exception as exc:
        errors.append(f"{page.name}: HTML parsing failed: {exc}")
    audits[page.resolve()] = parser

for page, parser in audits.items():
    for tag, attr, raw in parser.links:
        parts = urlsplit(raw.strip())
        if parts.scheme or parts.netloc or raw.startswith(("data:", "mailto:", "tel:", "javascript:")):
            continue
        target_path = unquote(parts.path)
        target = (page.parent / target_path).resolve() if target_path else page
        if target_path and not target.exists():
            errors.append(f"{page.name}: missing local {attr} target '{raw}'")
            continue
        if parts.fragment and target.suffix.lower() == ".html" and target.exists():
            target_parser = audits.get(target)
            if target_parser and unquote(parts.fragment) not in target_parser.ids:
                errors.append(f"{page.name}: missing anchor '{parts.fragment}' in '{target.name}'")

if errors:
    print("AGROVERSE QA failed:")
    for item in errors:
        print(" - " + item)
    sys.exit(1)

print(f"AGROVERSE QA passed: {len(HTML_FILES)} HTML pages; no duplicate IDs or broken local links.")
