# Redesign notes (28 Nov 2026)

**Launch checklist** — all in `src/data/site.ts` + `astro.config.mjs`:
1. `astro.config.mjs` → replace `site:` placeholder with the real domain (canonicals, OG, sitemap, schema all follow it).
2. `site.ts` → set final phone/address (`CONTACT`), then `CONTACT_CONFIRMED = true` to publish them in schema.org data.
3. `site.ts` → `SHOW_PLACEHOLDER_LABELS = false` once testimonials/case studies are real & verified.
4. `site.ts` → set `FORM_ENDPOINT` to a real form endpoint (Netlify Forms / Formspree) and test a real submission; until then the form shows a call fallback, never a fake success.
**Image filename warning:** `vinyl_repair.webp` = store rack WITH "Vision Pro" brand (unused). `vinyl_replace.webp` = clean worker photo (used). `vinyl_services.webp` has a YouTube banner (unused; `wash.webp` is the cropped version).
**Structured data** (JSON-LD, generated from the same data that renders the page): WebSite, HomeAndConstructionBusiness (areaServed = all 110 cities from cities.json, offer catalog), WebPage, BreadcrumbList, FAQPage (12), HowTo (6 steps). No Review/AggregateRating markup on purpose (the reviews are placeholders).
**Data files:** FAQ/steps/services copy lives in `src/data/*.json` (moved verbatim from the old page). Edit there.

## Premium build — 28 Nov 2026 (Phases 2–6, 8, 11)

- **Phase 2 — design system (`src/styles/global.css`):** deep navy/charcoal `#0f1d36` / `#26467f`, warm ivory paper `#fbf9f4`, stone grey, muted bronze/copper accent `#a9702f` replacing the Jay-Bilt red as the primary accent (the old `--red` variable is kept as a bronze alias). Barlow Condensed headings, Barlow body, generous whitespace, subtle reveal-on-scroll (disabled under `prefers-reduced-motion`), `:focus-visible` bronze outlines, 44px min touch targets. No new dependencies, no Tailwind — hand CSS only.
- **Phase 3 — homepage rebuilt with shared components** (`src/components/`: Header, Footer, AnnouncementBar, StickyCallBar, Hero, SectionHeading, ServiceCard, FaqAccordion, EstimateForm, Breadcrumbs, CtaBand, BeforeAfter). All 18 sections present; title, description, H1, all 64 headings (1 H1 / 27 H2 / 36 H3) and all copy preserved verbatim — verified against the pre-rebuild build. Primary CTA is now "Request a Free Estimate" (`/quote/`), secondary is Call Now. First-10 city names link to their city pages; the estimate form sits in the final CTA section.
- **Phase 4 — service pages:** `src/data/services-full.json` (15 services: 6 siding, 5 roofing, 4 exterior). Siding content uses the project's researched facts (cost table, process measurements, matching process). Roofing/exterior have no researched content yet, so their pages are clearly-scoped honest generic service copy — prices marked "priced after inspection — no published Michigan figure for this service", no invented price, rating, warranty or year. Services with no real photo get a labelled placeholder slot, never a fake project photo. `src/pages/services/index.astro` + `src/pages/services/[slug].astro` (Service + BreadcrumbList + FAQPage JSON-LD).
- **Phase 5 — Local SEO:** `/service-areas/` lists all 110 cities grouped by county; `/service-areas/<city>/` built for the **first 10 cities only**, using each city's Top_Issue_1–3, Neighbourhoods, ZIPs, payout and population from `cities.json`; combo pages `/service-areas/<city>/<service>/` built only for first-10 × 6 siding pillars (**60 pages**, gated by `COMBO_PAGES_ENABLED` in `site.ts`). **The remaining 100 cities are data-ready, not built**, to avoid thin pages. Rochester Hills is built from the folded Rochester record with population NOT AVAILABLE (see README).
- **Phase 6 — technical SEO:** `src/lib/schema.ts` extended (BreadcrumbList per page, Service, FAQPage only where FAQs are shown, HowTo only on the homepage, `<` escaped as `\u003c`, Ann Arbor county normalised). New `404.astro` and `thank-you.astro` (both noindex), `about.astro` (honest, no invented history/years), `quote.astro` (estimate form). Sitemap lists all 90 built routes (not thank-you/404); robots disallows `/thank-you/` and `/404/`. `public/llms.txt` is now generated from the data (`node tools/generate-llms.mjs`).
- **Phase 8 — conversion:** `EstimateForm` (service select, city/ZIP, contact method, name, phone, message, validation, honeypot) posts to `FORM_ENDPOINT` in `site.ts` — default `''` (NOT CONNECTED), showing a "form not yet connected — call (888) 555-0147" fallback and never a fake success. Sticky mobile call bar on every page; click-to-call everywhere; NAP central in `site.ts`.
- **Repo 5 patterns (reimplemented, not copied — GPL-3.0):** `tools/check-placeholders.mjs` (post-build placeholder scan; reports known temporary placeholders, fails only on unexpected ones) and `tools/seo-audit.mjs` (1 H1, title/desc lengths, canonical, noindex-vs-sitemap, alt/dimensions, JSON-LD parse + FAQ-visible check, broken links, orphans). `npm run verify` = build + both checks. The before/after section stays honestly labelled ("not the same house") and is not hidden.
- **Phase 11 — test results (28 Nov 2026):** `npm run build` passes — **92 pages**. `npm run seo-audit`: **0 errors, 1 warning** (homepage description 284 chars — preserved verbatim by instruction). `npm run check-placeholders`: no unexpected placeholders. Headings: homepage 64 (1/27/36) — unchanged. Titles: 92 unique, descriptions: 92 unique. Sitemap: 90 URLs. JSON-LD: 90 blocks, all parse. Broken internal links: none. Banned images (`vinyl_repair.webp`, `vinyl_services.webp`): 0 references. "Washtenaw County County": 0 occurrences.

## Audit fixes — 28 Nov 2026 (front-end audit of the live Netlify site)

- **Estimate form removed everywhere** (homepage, `/quote/`, service, city and
  combo pages). Phone is the only CTA. `/quote/` is now a call-to-book page.
  `EstimateForm.astro` and `thank-you.astro` deleted; `FORM_ENDPOINT` /
  `FORM_PROVIDER` removed from `src/data/site.ts`.
- **Temporary-details sentence removed** from the footer on every page. The
  (888) 555-0147 number and Sterling Heights address themselves stay as
  owner-instructed temporary fill until the owner supplies real ones.
- **Placeholder case studies and reviews removed entirely** (homepage, service,
  city, combo and `/about/` pages). Web search found real Michigan reviews
  only for other companies — never presented as this company's work. Real
  jobs/reviews publish only when the owner supplies confirmed jobs with dated
  photos and verified reviews. Before/after slider replaced by an honest
  "Example photos" section (same two user photos, labelled as examples, not
  one job). `SHOW_PLACEHOLDER_LABELS` removed.
- **New dedicated pages:** `/services/panel-color-matching/` and
  `/services/wood-rot-sheathing-repair/` (unique content from the project's
  researched material). Homepage cards and footer now point to them.
  Site is 17 services / 94 built pages; sitemap 92 URLs.
- **Owner Note and E-E-A-T sourcing sections removed** from the homepage and
  the README/launch-checklist section from `/about/`. Nothing in the repo adds
  a "Powered by Netlify" badge — if it shows on the live site it is injected
  by Netlify's hosting layer, not by any file we control.
- **US spelling throughout** (Color, favor, neighbor, two-story, license) incl.
  `cities.json` data and the `Neighborhoods` key. **FAQ questions are now H3**
  (were H2) — accordion still works, FAQPage JSON-LD unchanged.
- **Homepage hero** is now the owner's clean beige vinyl house photo
  (`vinyl_siding_repair.webp`); the peeling painted-wood header photo stays
  only as the honest fallback on service pages with no real photo. Each of the
  10 city pages now carries one owner photo (`CITY_PHOTOS`).

## Estimate CTA removal + contact/privacy pages — 28 Nov 2026

- The user spotted "Request a Free Estimate" still live (navy button, from the Hero defaults and CtaBand on service pages — the first fix only changed the homepage Hero instance). Removed everywhere: Hero defaults now "Call (888) 555-0147" (`tel:+18885550147`), header nav "Call Now", CtaBand single Call CTA, footer Quick Links now Contact Us + Privacy Policy, 404 now a Call button, AnnouncementBar "Free inspection", "Call to book your free estimate" headings reworded to "Call to book your free inspection". `src/pages/quote.astro` deleted; `/quote/` removed from the sitemap, `quoteUrl` removed from `src/lib/urls.ts`, llms.txt regenerated. Footer "Sources cited on this site" line removed entirely from the public site (sources stay documented in README only).
- New pages: `/contact/` (phone only — no form, no email) and `/privacy-policy/` (effective 28 Nov 2026; no data collected on the site, no GA/Clarity, Netlify hosting only). Both in the sitemap and footer.

## Michigan de-spam + CLAUDE.md removal + trust-line fix — 28 Nov 2026

- **Michigan de-spam:** "Michigan" was repeated in nearly every heading, card, CTA band and boilerplate line. Removed from all repeated visible copy — service descriptions/answers/price notes, FAQ questions/answers, homepage headings and cards, city-page boilerplate, header/footer/announcement lines. Kept ONLY where it matters: page <title> + H1, the business/brand name, the one Census state-fact sentence ("Michigan has 10,140,459 residents…"), city H1s ("…in Troy, Michigan"), and JSON-LD areaServed ("Southeast Michigan", machine-readable only). Real local facts untouched (city names, counties, ZIPs, populations, housing eras). Visible "Michigan" count: homepage 50 → 6, service pages 25 → 5, services index 42 → 5. Raw dist count is still high (6,354 → 4,073) only because the placeholder domain michigan-vinyl-siding-repair.example.com and JSON-LD repeat on every page — that goes away when the real domain is set.
- **CLAUDE.md removed from the repo** on the owner's instruction (it confused the workflow). Local copy stays in the workspace only. README/docs pointers to it removed; the image MD5 table now lives in public/images/README.md.
- **Trust line:** "Small jobs welcome — even a few panels" shortened to "Small jobs welcome" (proof strip + chip + service benefit) and `.proof span` given `white-space:nowrap` so it renders on one line at desktop width.
