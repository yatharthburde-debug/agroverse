#!/usr/bin/env python3
"""Syntax-check inline JavaScript in every AGROVERSE HTML page with Node.js."""
from html.parser import HTMLParser
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
errors = []

class ScriptCollector(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=False)
        self.path = path
        self.current = None
        self.scripts = []
    def handle_starttag(self, tag, attrs):
        if tag.lower() != "script":
            return
        attrs = dict(attrs)
        if attrs.get("src"):
            self.current = None
            return
        kind = attrs.get("type", "").strip().lower()
        if kind in ("application/ld+json", "application/json", "importmap"):
            self.current = None
            return
        self.current = {"kind": kind, "parts": []}
        self.scripts.append(self.current)
    def handle_data(self, data):
        if self.current is not None:
            self.current["parts"].append(data)
    def handle_endtag(self, tag):
        if tag.lower() == "script":
            self.current = None

for page in sorted(ROOT.glob("*.html")):
    parser = ScriptCollector(page)
    try:
        parser.feed(page.read_text(encoding="utf-8"))
        parser.close()
    except Exception as exc:
        errors.append(f"{page.name}: could not parse script tags: {exc}")
        continue
    for number, script in enumerate(parser.scripts, 1):
        source = "".join(script["parts"]).strip()
        if not source:
            continue
        module = script["kind"] == "module"
        command = ["node", "--input-type=module", "--check"] if module else ["node", "--check"]
        result = subprocess.run(command, input=source, text=True, capture_output=True)
        if result.returncode:
            details = (result.stderr or result.stdout).strip()
            errors.append(f"{page.name}: inline script {number} syntax error: {details}")

if errors:
    print("Inline JavaScript syntax check failed:")
    for error in errors:
        print(" - " + error)
    sys.exit(1)

print("Inline JavaScript syntax check passed for all HTML pages.")
