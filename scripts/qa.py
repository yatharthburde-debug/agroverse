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

# Validate Firebase deployment configuration and required feed indexes.
import json

for config_name in ("firebase.json", "firestore.indexes.json", "manifest.json"):
    config_path = ROOT / config_name
    try:
        json.loads(config_path.read_text(encoding="utf-8"))
    except Exception as exc:
        errors.append(f"{config_name}: invalid or unreadable JSON: {exc}")

try:
    firebase_config = json.loads((ROOT / "firebase.json").read_text(encoding="utf-8"))
    if firebase_config.get("firestore", {}).get("rules") != "firestore.rules":
        errors.append("firebase.json: Firestore rules deployment path is missing")
    if firebase_config.get("firestore", {}).get("indexes") != "firestore.indexes.json":
        errors.append("firebase.json: Firestore indexes deployment path is missing")
    index_config = json.loads((ROOT / "firestore.indexes.json").read_text(encoding="utf-8"))
    required_indexes = {"communityPosts", "marketListings"}
    present_indexes = {
        item.get("collectionGroup")
        for item in index_config.get("indexes", [])
        if any(field.get("fieldPath") == "status" for field in item.get("fields", []))
        and any(field.get("fieldPath") == "createdAt" for field in item.get("fields", []))
    }
    missing_indexes = required_indexes - present_indexes
    if missing_indexes:
        errors.append("firestore.indexes.json: missing status/createdAt feed indexes for " + ", ".join(sorted(missing_indexes)))
except Exception as exc:
    errors.append(f"Firebase configuration audit failed: {exc}")

rules_path = ROOT / "firestore.rules"
try:
    rules_text = rules_path.read_text(encoding="utf-8")
    if "allow read, write: if true" in rules_text or "allow read,write:if true" in rules_text:
        errors.append("firestore.rules: public unrestricted access rule detected")
    for required in ("function owner(uid)", "function validProfile(data)", "function validFarmRecord(data)", "request.resource.data.diff(resource.data).affectedKeys().hasOnly"):
        if required not in rules_text:
            errors.append(f"firestore.rules: required security control missing: {required}")
except Exception as exc:
    errors.append(f"firestore.rules: unable to audit rules: {exc}")

# Ensure every pre-cached app-shell resource exists before service-worker install.
try:
    worker_text = (ROOT / "sw.js").read_text(encoding="utf-8")
    import re
    match = re.search(r"const\\s+APP_FILES\\s*=\\s*\\[(.*?)\\];", worker_text, re.S)
    if not match:
        errors.append("sw.js: APP_FILES cache list not found")
    else:
        cached_paths = re.findall(r"""["']([^"']+)["']""", match.group(1))
        for cached in cached_paths:
            local = (ROOT / cached.removeprefix("./")).resolve()
            if not local.exists():
                errors.append(f"sw.js: precache entry does not exist: {cached}")
except Exception as exc:
    errors.append(f"sw.js: unable to audit precache list: {exc}")

if errors:
    print("AGROVERSE QA failed:")
    for item in errors:
        print(" - " + item)
    sys.exit(1)

print(f"AGROVERSE QA passed: {len(HTML_FILES)} HTML pages, local links, JSON configs, Firestore indexes, baseline security controls and service-worker precache files.")
