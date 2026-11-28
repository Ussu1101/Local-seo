/**
 * seo-audit.mjs — post-build verification of dist/ (run after `npm run build`).
 * Checklist borrowed from repo 5's seo-audit.js (jonblakesilva/local-service-template-lite,
 * GPL-3.0 — reimplemented here in our own code, not copied verbatim), adapted
 * to this site's rules: exactly 1 H1, title/description lengths, canonical
 * present, noindex pages excluded from the sitemap, images need alt + width/
 * height, JSON-LD must parse, FAQ schema questions must be visible on the
 * page, no Review/AggregateRating in schema (no reviews exist on the site),
 * broken internal links, orphan pages, required files present.
 * Exits 1 when any check fails.
 */
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, extname, relative } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const errors = [];
const warnings = [];
const fail = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

function walk(dir, out = []) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (extname(p) === '.html') out.push(p);
  }
  return out;
}

const pages = walk(DIST);
const pageSet = new Set(pages.map((p) => '/' + relative(DIST, p).replace(/\\/g, '/').replace(/index\.html$/, '')));
// sitemap routes
const sitemap = existsSync(join(DIST, 'sitemap.xml')) ? readFileSync(join(DIST, 'sitemap.xml'), 'utf8') : '';
const sitemapUrls = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname));

for (const f of pages) {
  const rel = '/' + relative(DIST, f).replace(/\\/g, '/');
  const html = readFileSync(f, 'utf8');
  const h1 = [...html.matchAll(/<h1[^>]*>/g)].length;
  if (h1 !== 1) fail(`${rel}: ${h1} H1 tags (want exactly 1)`);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const titleText = title.replace(/&amp;/g, '&');
  if (titleText.length > 70) warn(`${rel}: title ${titleText.length} chars (>70)`);
  if (titleText.length < 10) fail(`${rel}: title too short`);
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  if (desc.length < 70 || desc.length > 200) warn(`${rel}: description ${desc.length} chars (want 70–200)`);
  if (!html.includes('rel="canonical"')) fail(`${rel}: no canonical`);
  const noindex = /noindex/.test(html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? '');
  const urlPath = rel.replace(/index\.html$/, '');
  if (noindex && sitemapUrls.has(urlPath)) fail(`${rel}: noindex page is in the sitemap`);
  if (!noindex && !sitemapUrls.has(urlPath) && !urlPath.endsWith('/404/')) {
    warn(`${rel}: indexable page missing from sitemap`);
  }
  // images: alt + width/height
  for (const img of html.matchAll(/<img[^>]*>/g)) {
    const tag = img[0];
    if (!/alt="[^"]*"/.test(tag)) fail(`${rel}: img without alt — ${tag.slice(0, 80)}`);
    if (!/width="/.test(tag) || !/height="/.test(tag)) warn(`${rel}: img without width/height — ${tag.slice(0, 80)}`);
    if (/\.jpg|\.png/.test(tag) && !/\.webp/.test(tag)) warn(`${rel}: non-WebP image — ${tag.slice(0, 80)}`);
  }
  // JSON-LD
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]);
      const flat = JSON.stringify(data);
      if (/AggregateRating|Review/.test(flat)) fail(`${rel}: schema contains Review/AggregateRating — no reviews exist on the site, must stay out of schema`);
      const faq = (data['@graph'] || []).find((n) => n['@type'] === 'FAQPage');
      if (faq) {
        for (const q of faq.mainEntity || []) {
          const qText = q.name.replace(/&amp;/g, '&');
          const plain = html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&');
          if (!plain.includes(qText.slice(0, 40))) warn(`${rel}: FAQ schema question not visible on page — ${qText.slice(0, 60)}`);
        }
      }
    } catch (e) {
      fail(`${rel}: JSON-LD does not parse — ${e.message}`);
    }
  }
  // broken internal links
  for (const m of html.matchAll(/href="(\/[^"#"]*)"/g)) {
    const target = m[1];
    if (target.startsWith('/images/') || target.startsWith('/llms.txt')) continue;
    const file = join(DIST, target.replace(/^\//, ''), target.endsWith('/') ? 'index.html' : '');
    if (target.endsWith('/')) {
      if (!existsSync(file)) fail(`${rel}: broken internal link → ${target}`);
    }
  }
  // orphans: every built page should be reachable from the sitemap or be 404/thank-you
  if (!sitemapUrls.has(urlPath) && !['/404/', '/thank-you/', '/404.html'].includes(urlPath)) {
    warn(`${rel}: page not in sitemap (orphan check)`);
  }
}

for (const req of ['robots.txt', 'llms.txt', 'sitemap.xml', '404.html']) {
  if (!existsSync(join(DIST, req))) fail(`missing required file: ${req}`);
}

console.log(`seo-audit: ${pages.length} pages checked, ${errors.length} errors, ${warnings.length} warnings`);
for (const w of warnings) console.log('  [warn] ' + w);
for (const e of errors) console.log('  [FAIL] ' + e);
if (errors.length) process.exit(1);
console.log('seo-audit: PASS');
