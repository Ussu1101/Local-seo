#!/usr/bin/env node
/**
 * Restore public/images/*.webp from docs/homepage-export.html (base64-inlined)
 * BEFORE Astro builds. This is the Netlify image fix at its root:
 * `github push-files` cannot push .webp binaries (UTF-8 text only), so the
 * images are never in the GitHub repo — but docs/homepage-export.html IS in
 * the repo and inlines them as base64. This script decodes them into
 * public/images/ on every build, so a GitHub -> Netlify deploy shows images.
 *
 * Usage: `node tools/extract-images.mjs` (also runs automatically as the
 * `prebuild` script before `npm run build`).
 *
 * Mapping is by MD5, not by order — each decoded blob is matched against the
 * checksums recorded in CLAUDE.md section 13 (owner-supplied files).
 * The script FAILS LOUDLY (exit 1) if any required image is missing from the
 * export or its MD5 does not match after writing.
 *
 * Intentionally NOT restored: vinyl_repair.webp (Vision Pro store rack) and
 * vinyl_services.webp (YouTube banner). They are banned from the site, are
 * referenced by NO page, and are not in the export. If they exist locally
 * (owner's originals) they are left untouched.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = join(ROOT, "public", "images");
const EXPORT_HTML = join(ROOT, "docs", "homepage-export.html");

// MD5 (CLAUDE.md section 13) -> filename. These 11 are the images the site
// actually references: 9 owner-supplied originals + the 2 owner crops.
const MD5_TO_FILE = {
  c9e3dc6ec26869ebc5296f804bc9f7c5: "Vinyl_repair_services__Header.webp",
  "6574ca467bdd7cdfb0264d3776a425d6": "siding_repair.webp",
  "55e1012866082a9fa171abe195a7e9a7": "vinyl_replace.webp",
  "3ec5170b3b992a8277b98b1e6e0ad8a4": "vinyl_fixes.webp",
  a8eb0ed17e15cbcd757be516d4ed95e7: "siding_services.webp",
  "30a0761d28304eb28cb9b32c1f4add3c": "sidings_replace.webp",
  "2be6c7b95bec074d8db316d944b74414": "vinyl_cleaning.webp",
  "5de91942facc9e9231ffd821a00bdbd4": "vinyl_siding_repair.webp",
  "1c323aad2e86589a0272e42cfce5d821": "matching.webp",
  "1442aae256f6645b8a63ad35a4cce7e6": "wash.webp",
  "0dbae1411369fc2c3c8c9d60747624d3": "vinyl_siding.webp",
};

// Banned files: never restored, never referenced by any page.
const BANNED = ["vinyl_repair.webp", "vinyl_services.webp"];

const md5 = (buf) => createHash("md5").update(buf).digest("hex");

function fail(message) {
  console.error(`[extract-images] ERROR: ${message}`);
  process.exit(1);
}

if (!existsSync(EXPORT_HTML)) {
  fail(`export file missing: docs/homepage-export.html — cannot restore images`);
}

const html = readFileSync(EXPORT_HTML, "utf-8");
const blobs = [...html.matchAll(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g)];
if (blobs.length === 0) {
  fail("no base64 webp images found in docs/homepage-export.html");
}

mkdirSync(OUT_DIR, { recursive: true });

const found = new Map(); // md5 -> Buffer
for (const [, b64] of blobs) {
  const raw = Buffer.from(b64, "base64");
  found.set(md5(raw), raw);
}

const errors = [];
let restored = 0;
let alreadyOk = 0;
for (const [expectedMd5, filename] of Object.entries(MD5_TO_FILE)) {
  const target = join(OUT_DIR, filename);
  if (existsSync(target)) {
    const current = md5(readFileSync(target));
    if (current === expectedMd5) {
      alreadyOk++;
      continue; // already correct on disk — leave it alone
    }
    console.error(
      `[extract-images] WARNING: ${filename} on disk has wrong md5 ${current}, restoring from export`,
    );
  }
  const raw = found.get(expectedMd5);
  if (!raw) {
    errors.push(`${filename} (md5 ${expectedMd5}) not found in docs/homepage-export.html`);
    continue;
  }
  writeFileSync(target, raw);
  if (md5(readFileSync(target)) !== expectedMd5) {
    errors.push(`${filename} failed MD5 verification after writing`);
    continue;
  }
  restored++;
}

if (errors.length > 0) {
  fail(`missing/mismatched images:\n  - ${errors.join("\n  - ")}`);
}

console.log(
  `[extract-images] OK: ${alreadyOk} already correct, ${restored} restored from docs/homepage-export.html, ${Object.keys(MD5_TO_FILE).length}/11 images verified by MD5. ` +
    `Banned files not restored (by design, unreferenced): ${BANNED.join(", ")}.`,
);
