# Redesign notes (28 Nov 2026)
**Launch checklist** — all in `src/data/site.ts` + `astro.config.mjs`:
1. `astro.config.mjs` → replace `site:` placeholder with the real domain (canonicals, OG, sitemap, schema all follow it).
2. `site.ts` → set final phone/address (`CONTACT`), then `CONTACT_CONFIRMED = true` to publish them in schema.org data.
3. `site.ts` → `SHOW_PLACEHOLDER_LABELS = false` once testimonials/case studies are real & verified.
**Image filename warning:** `vinyl_repair.webp` = store rack WITH "Vision Pro" brand (unused). `vinyl_replace.webp` = clean worker photo (used). `vinyl_services.webp` has a YouTube banner (unused; `wash.webp` is the cropped version).
**Structured data** (JSON-LD, generated from the same data that renders the page): WebSite, HomeAndConstructionBusiness (areaServed = all 110 cities from cities.json, offer catalog), WebPage, BreadcrumbList, FAQPage (12), HowTo (6 steps). No Review/AggregateRating markup on purpose (the reviews are placeholders).
**Data files:** FAQ/steps/services copy lives in `src/data/*.json` (moved verbatim from the old page). Edit there.
