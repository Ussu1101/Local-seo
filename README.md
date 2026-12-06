# Michigan Vinyl Siding Repair & Partial Replacement

Repair-first vinyl siding repair: cracked, warped and loose panels,
partial replacement, panel matching for faded and discontinued profiles, and wood
rot restoration behind the siding — across 1,161 cities in 9 states
(Michigan, Pennsylvania, Maryland, Virginia, Ohio, Florida, Colorado, Texas,
Oklahoma). Michigan's first 10 cities are the rich branch.

LeadSmart rank-and-rent site (leads sold per call/lead, not a contractor's own
jobs). No Google Business Profile. Ranking comes from content, structure and
local entities — never from an invented address.

## Stack

Astro 5 (static, no database, no heavy JS), hand-written CSS (no Tailwind, no new
dependencies — `astro` is the only dependency). Deploys to Netlify from this repo.

## Build & develop

```bash
npm install
npm run dev        # local dev server
npm run build      # static build -> dist/
npm run verify     # build + placeholder scan + SEO audit (see below)
npm run generate-llms   # rebuild public/llms.txt from the data files
```

## Pages (1,315 built HTML files)

| Route | Count | Notes |
|---|---|---|
| `/` | 1 | Homepage — title, description, H1, all 64 headings and all copy preserved verbatim from the original build |
| `/services/` | 1 | All 12 services grouped by Siding / Roofing / Exterior |
| `/services/<slug>/` | 12 | Per-service pages from `src/data/services-full.json` — 7 original (incl. `panel-color-matching` and `wood-rot-sheathing-repair`, added 28 Nov 2026) + replacement windows, replacement doors, roofing, seamless gutters, remodeling (added 2 Dec 2026) |
| `/service-areas/` | 1 | All 1,161 cities grouped by state |
| `/service-areas/<city>/` | 1,161 | One page per city (see below) |
| `/service-areas/<city>/<service>/` | 120 | First-10 Michigan cities × 12 services, gated by `COMBO_PAGES_ENABLED` |
| `/about/` | 1 | About (honest, no invented history/years) |
| `/contact/`, `/privacy-policy/` | 2 | Contact (phone only, no form, no email) and privacy policy (no data collected on the site) — added 28 Nov 2026 |
| `/404/` | 1 | Noindex, excluded from the sitemap |

**All 1,161 cities are built and live** since the 28 Nov 2026 all-city build
and the 2 Dec 2026 expansion. City data lives in `src/data/cities-all.json`
with ZIPs, county, payout, population, top issues and neighbourhoods. The
first 10 Michigan cities also have per-service combo pages (see the table
above).

**Rochester Hills has no record in `cities.json`** — only Rochester (Oakland,
ZIPs 48306/48307/48309, $141.50, pop 13,031). The Rochester Hills area page is
built from those folded ZIPs and the Rochester housing/issue research, and its
population is published as NOT AVAILABLE — never invented.

**"Saint Clair Shores"** is the file spelling for St. Clair Shores; pages render
"St. Clair Shores". **Ann Arbor's county** literally reads "Washtenaw County" in
the data; code normalises it to "Washtenaw" so schema never says
"Washtenaw County County".

## Blog

`/blog/` hub + 5 posts live (2–6 Dec 2026), one post per day, from
`src/data/blog-posts.json`:

- 5 Vinyl Siding Problems We Fix Most — and How to Spot Them (live 2 Dec)
- Why Vinyl Siding Warps in Michigan Winter — and When It Can Be Saved (live 3 Dec)
- Why Vinyl Siding Panels Come Loose in Wind — and When to Re-Lock Them (live 4 Dec)
- Will the New Panel Match? Matching Faded and Discontinued Vinyl Siding (live 5 Dec)
- Fogged Windows? That Is a Window Problem, Not a Siding One (live 5 Dec, dated 6 Dec)

Post #6 (wood rot) is drafted for 7 Dec 2026.

## Config — everything that changes at launch (`src/data/site.ts`)

| Flag / value | Current | What to do |
|---|---|---|
| `astro.config.mjs` `site:` | `https://streetswindowsandsiding.com` | **Live domain since 2 Dec 2026.** Canonicals, OG, sitemap and schema all follow it. |
| `CONTACT.phoneDisplay` / `phoneTel` | `(888) 555-0147` | **Temporary, owner-instructed fill.** Replace with the real number, then set `CONTACT_CONFIRMED = true`. |
| `CONTACT.address` | `12480 Hall Road, Suite 210, Sterling Heights, MI 48313` | **Temporary random address, owner-instructed.** Replace with the real address before launch — a random address could belong to a real person/business. |
| `CONTACT_CONFIRMED` | `false` | While false, phone/address never appear in JSON-LD. Set true only when the real number/address are final and verifiable. |
| `COMBO_PAGES_ENABLED` | `true` | Builds the 120 combo pages (10 cities × 12 services). Set false to stop building them entirely. Do not generate the full 1,161 × 12 cross-product — thin-page risk. |

## Forms — removed (28 Nov 2026)

The estimate form was removed from the whole site after the 28 Nov 2026 front-end audit: homepage, every service page and every city page. **Phone is now the only CTA** — every "Request a Free Estimate" / "Free Estimate" link and the `/quote/` page itself were deleted on 28 Nov 2026 (the user spotted the button still live on a service page — it came from the Hero defaults and CtaBand, which the first fix missed). `src/components/EstimateForm.astro`, `src/pages/thank-you.astro` and `src/pages/quote.astro` are deleted. If an online form is wanted later, it must be built against a real, tested endpoint — never a dead form that fakes a success.

## Images — only the owner's 11 photos

`public/images/` holds the 11 user-supplied photos plus 2 crops. No stock, no
AI-generated images, no generated imagery presented as real work.

- Homepage hero is now the owner's clean beige vinyl house photo
  (`vinyl_siding_repair.webp`) — real vinyl siding. `Vinyl_repair_services__Header.webp`
  shows peeling painted **wood** siding and is used only as the honest fallback
  on service pages that have no real photo of their own, captioned as damaged
  siding, never as vinyl.
- `vinyl_cleaning.webp` shows drill-fastening trim, NOT cleaning.
- **Never use** `vinyl_repair.webp` (Vision Pro brand on the store rack) or
  `vinyl_services.webp` (YouTube banner) — use only their crops
  `matching.webp` / `wash.webp`.
- Where a service has no real photo, no photo block is shown at all — no
  placeholder slot, no fake project photo.
- The before/after slider was removed (28 Nov 2026): the two photos were **not
  the same house**. The homepage now has an "Example photos" section with the
  same two user photos clearly labelled as example photos, not one job.
  Dated before/after photos of one real wall publish only when a confirmed job
  provides them.
- Every first-wave city page now carries one owner photo (`CITY_PHOTOS` in
  `src/data/site.ts`, rotated across the 10 cities).

**Image restore note (fixed at the root, 28 Nov 2026):** `.webp` binaries
cannot be pushed through a text-only GitHub push route, so they are never in
the repo — but every build restores them automatically. `package.json` has a
`prebuild` script (`node tools/extract-images.mjs`) that decodes the 11
referenced images from `docs/homepage-export.html` (base64, in the repo) into
`public/images/` before Astro builds, verifies each MD5 against the table in `docs/images-README.md`
§13, and **fails the build loudly if any image is missing or mismatched**.
`netlify.toml` runs `npm run build` (which runs `prebuild` automatically) and
publishes `dist`, so a GitHub → Netlify deploy now shows images. The 2 banned
files (`vinyl_repair.webp`, `vinyl_services.webp`) are intentionally not
restored by prebuild — they are unreferenced by every page. Manual restore is
still possible with `python3 tools/extract-images.py` or by uploading the 11
originals plus the 2 crops from the owner's media library; verify with
`md5sum` against the table in `docs/images-README.md`.

## Real jobs & reviews — pending from the owner (28 Nov 2026)

All placeholder case studies ($240 Clinton Township, $690 Rochester Hills,
$1,450 Eastpointe) and placeholder reviews (Mark D., Sarah L., James R.) were
**removed entirely** from the homepage, service pages, city pages and `/about/`
after the 28 Nov 2026 front-end audit — no "Placeholder" label is left
anywhere on the public site. A web search that day found real Michigan
vinyl-siding-repair reviews only for **other** companies (Porch listings,
Home Exteriors of Michigan, Shelby Construction Services); those belong to
other companies and are never presented here as this company's work. Case
studies and reviews publish only when the owner supplies confirmed jobs with
dated photos and verified reviews. Nothing is invented, and nothing is copied
from a competitor.

## SEO

- Per-page title/description/canonical/OG/Twitter via `BaseLayout` (with
  `noindex` support for `/thank-you/` and `/404/`).
- JSON-LD `@graph` in `src/lib/schema.ts`: WebSite, HomeAndConstructionBusiness
  (NAP gated by `CONTACT_CONFIRMED`), WebPage, BreadcrumbList, Service,
  FAQPage **only where the page visibly shows those FAQs**, HowTo (homepage
  6-step process). `<` escaped as `\u003c`. **No Review/AggregateRating
  anywhere** — no reviews exist on the site.
- `areaServed` is built from `cities-all.json` (1,161 cities across 9 states,
  with the Ann Arbor county fix).
- Hand-written `sitemap.xml.ts` (1,314 URLs) and `robots.txt.ts` (disallows
  `/404/`). `public/llms.txt` is generated from the data
  (`npm run generate-llms`).

## Verification (reimplemented patterns from the reference-repo audits)

Two post-build scripts in `tools/` — patterns borrowed from
jonblakesilva/local-service-template-lite (repo 5), **reimplemented in our own
code, not copied verbatim, because that repo is GPL-3.0** (the other four
audited repos are MIT). See `~/workspace/Local-seo_Reference_Repos_Audit.md`
and `~/workspace/Local-seo_Reference_Repo5_Audit.md`.

- `npm run check-placeholders` — scans `dist/` for unreplaced placeholders.
  It **reports** the known temporary placeholders (phone, address,
  `example.com`) and exits 0 for them; it fails only on unexpected ones
  (`REPLACE_WITH`, `TODO`, demo names, invented trust numbers like `4.9/5`).
- `npm run seo-audit` — 1 H1 per page, title/description lengths, canonical,
  noindex-vs-sitemap, alt + width/height on images, JSON-LD parse +
  FAQ-visible check, broken internal links, orphan pages, required files.
  Current result: **0 errors, 1 warning** — the homepage description is 284
  chars because it is preserved verbatim from the original build.

## Data & facts — do not invent

- Cost table (NEXT Exteriors, verified 25 Nov 2026): single panel $150–$300;
  3–5 panels $400–$800; trim/J-channel $300–$600; sheathing $200–$400 per 4×8
  sheet; typical rot job $800–$2,500; full-house $8,000–$14,000 mid-grade.
- Process measurements: 12–16 in nail spacing, 1/16 in dime gap, 1/2 in
  movement per 12 ft, 1–1¼ in overlap, 1/4 in / 3/8 in expansion gaps.
- Michigan facts: pop 10,140,459; median household income $72,875; median home
  value $231,600 (U.S. Census). Freeze-thaw cycle counts are deliberately not
  quoted as one number — Michigan contractor sources disagree.
- Roofing/exterior services have **no researched content yet**: their pages say
  so in plain terms ("priced after inspection — no published Michigan figure
  for this service") and never invent a price, rating, warranty or year.
- Services/FAQs/steps copy lives in `src/data/*.json` (verbatim from the
  original page). City data lives in `src/data/cities-all.json` (1,161 cities).
  Redesign notes: `docs/REDESIGN_NOTES.md`. (The old 1.3 MB `CLAUDE.md` handover was removed from this repo on 28 Nov 2026 on the owner's instruction — it confused the workflow. The local copy stays in the workspace only.)

## Remaining config (before launch)

1. Real domain in `astro.config.mjs` — DONE, live since 2 Dec 2026 (`https://streetswindowsandsiding.com`).
2. Real phone + address in `src/data/site.ts`, then `CONTACT_CONFIRMED = true`.
3. Form endpoint (`FORM_ENDPOINT`) + a real test submission.
4. Real reviews, real case studies with dated job photos, real project photos
   for roofing/exterior services (replace the placeholder slots).
5. `SHOW_PLACEHOLDER_LABELS = false` once testimonials/case studies are real.
6. Live on Netlify since 2 Dec 2026 as `streetswindowsandsiding`
   (https://streetswindowsandsiding.com), Netlify DNS since 3 Dec 2026.
   No external credentials are needed for the build itself.
