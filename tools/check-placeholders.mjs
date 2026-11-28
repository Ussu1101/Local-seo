/**
 * check-placeholders.mjs — post-build scan of dist/ for unreplaced placeholders.
 * Pattern borrowed from repo 5 (jonblakesilva/local-service-template-lite,
 * GPL-3.0 — reimplemented here in our own code, not copied verbatim).
 * It REPORTS and exits 0: the temporary placeholders on this site
 * ((888) 555-0147, the Hall Road address, example.com) are owner-instructed
 * and known, so they must be listed, not fail the build. Exit 1 only for
 * unexpected placeholders (REPLACE_WITH, TODO, LIC-000000, demo names,
 * invented trust numbers like 4.9/5 or 200+ customers).
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;

const KNOWN_TEMPORARY = [
  '(888) 555-0147', '8885550147', '12480 Hall Road', 'Suite 210',
  'michigan-vinyl-siding-repair.example.com', 'example.com',
];
const UNEXPECTED = [
  'REPLACE_WITH', 'REPLACE-ME', 'TODO', 'FIXME', 'LIC-000000',
  'Your Business Name', 'Your City', 'Service One', '555-555-5555',
  'hello@yourbusiness.com', '4.9/5', '200+ customers', '500 jobs',
  '15 years in business', '98% satisfaction', 'fully licensed, bonded, and insured',
  'Sarah M.', 'David R.', 'Jennifer L.',
  // Removed 28 Nov 2026 with the audit fixes — these must never appear in dist/ again:
  'Placeholder', 'placeholder-slot', 'temporary working details', 'src/data/site.ts',
  'form not yet connected', 'Mark D.', 'Sarah L.', 'James R.',
];

function walk(dir, out = []) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (['.html', '.txt', '.xml'].includes(extname(p))) out.push(p);
  }
  return out;
}

const files = walk(DIST);
let known = [];
let bad = [];
for (const f of files) {
  const text = readFileSync(f, 'utf8');
  for (const needle of KNOWN_TEMPORARY) {
    if (text.includes(needle)) known.push(`${f.replace(DIST, '')}: known temporary — ${needle}`);
  }
  for (const needle of UNEXPECTED) {
    if (text.includes(needle)) bad.push(`${f.replace(DIST, '')}: UNEXPECTED placeholder — ${needle}`);
  }
}

console.log(`check-placeholders: scanned ${files.length} files in dist/`);
console.log(`known temporary placeholders found: ${known.length} (expected — owner-instructed, replace before launch)`);
for (const k of [...new Set(known)].slice(0, 20)) console.log('  [known] ' + k);
if (bad.length) {
  console.error(`UNEXPECTED placeholders: ${bad.length}`);
  for (const b of [...new Set(bad)]) console.error('  [FAIL] ' + b);
  process.exit(1);
}
console.log('check-placeholders: no unexpected placeholders.');
