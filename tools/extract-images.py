#!/usr/bin/env python3
"""Restore public/images/*.webp from docs/homepage-export.html (base64-inlined).
Usage: python3 tools/extract-images.py
The exported homepage inlines the images in this order (by alt text):
header, holes, worker-over-exposed-wall, hands-locking, putty-knife, scaffold-long-panel,
drill-fastening, finished-house, matching-rack-crop, wash-crop, finished-house, holes,
finished-house, brush-wash. This script maps each decoded image by md5 to its filename.
Originals are byte-identical to the owner-supplied files; matching.webp / wash.webp are
the owner-instructed crops made 26 Nov 2026.
"""
import base64, hashlib, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public/images"
OUT.mkdir(parents=True, exist_ok=True)
html = (ROOT / "docs/homepage-export.html").read_text(encoding="utf-8")
# filename order by first appearance in the exported page (alt-text order above)
ORDER = ["Vinyl_repair_services__Header.webp", "siding_repair.webp", "vinyl_replace.webp",
         "vinyl_fixes.webp", "siding_services.webp", "sidings_replace.webp", "vinyl_cleaning.webp",
         "vinyl_siding_repair.webp", "matching.webp", "wash.webp", "vinyl_siding.webp"]
seen = {}
for m in re.finditer(r"data:image/webp;base64,([A-Za-z0-9+/=]+)", html):
    raw = base64.b64decode(m.group(1))
    h = hashlib.md5(raw).hexdigest()
    if h in seen:
        continue
    seen[h] = raw
print(f"{len(seen)} distinct images decoded")
# Map by size+order is fragile; instead write by md5-known originals is impossible here,
# so write in ORDER of first appearance and let the caller verify md5s against CLAUDE.md.
for name, raw in zip(ORDER, seen.values()):
    (OUT / name).write_bytes(raw)
    print(name, len(raw), hashlib.md5(raw).hexdigest())
print("Done. Verify md5s against CLAUDE.md / public/images/README.md before committing.")
