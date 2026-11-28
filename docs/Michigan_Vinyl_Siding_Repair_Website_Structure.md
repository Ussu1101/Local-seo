# Michigan — Vinyl Siding Repair & Partial Replacement: Complete Website Structure

**Niche (exact, locked 2026-11-25):** "Vinyl Siding Repair & Partial Replacement" and "Vinyl Siding Repair (Cracked, Warped & Loose Panels)" — supporting angles: panel matching and wood rot restoration. Evergreen, no brands, no seasonal/storm-only pages.

**Geography:** Michigan only. 110 cities with LeadSmart Siding payout >= $70.
- Oakland: 38 cities, $141.50
- Macomb: 19 cities, $139.00
- Washtenaw: 8 cities, $137.50
- Wayne: 18 cities, $120.00
- Livingston: 6 cities, $120.00
- Monroe: 9 cities, $120.00
- Lenawee: 12 cities, $120.00

**Michigan demographics (U.S. Census):** population 10,140,459 (July 2024), median household income $72,875, average household 2.42, median age 40.2, median home value $231,600.

**Deliverable:** `Michigan_Vinyl_Siding_Repair_Website_Structure.xlsx`
Sheets: Sitemap, City_Pages (110 rows), Neighbourhoods (550 rows), Issue_Pages (11), Build_Order, Sources.

## Top-level structure

- **Home / hub:** `/` — Vinyl Siding Repair & Partial Replacement in Michigan
- **County hubs (7):** Oakland, Macomb, Washtenaw, Wayne, Livingston, Monroe, Lenawee — `/michigan/<county>-county/`
- **City pages (110):** `/michigan/<county>-county/<city>-vinyl-siding-repair/` — each with title, H1, target keyword (`vinyl siding repair <City> MI`), zip codes, LeadSmart payout, 2020 Census population, top 3 local issues, neighbourhoods covered.
- **Issue pages (11):** cracked panels, warped panels, loose panels, partial replacement, discontinued / faded panel matching, wood rot behind siding, soffit & fascia rot, corner post & J-channel, second-story brick-front, HOA violation repair, pre-sale inspection repair.
- **Supporting pages (6):** cost in Michigan, repair vs replacement (30% rule), how to match discontinued vinyl, what home inspectors flag, HOA approval process, wood rot behind siding.
- **Neighbourhood pages:** only where a neighbourhood is distinct AND verified (e.g. Ann Arbor / Ypsilanti / Saline historic districts, Brighton / Howell subdivisions, Sterling Heights / Macomb 1990s subdivisions). All other neighbourhoods are sections inside the city page — see Neighbourhoods sheet, Verification column. 19 small towns in Livingston/Monroe/Lenawee have no distinct neighbourhood at all.

## Real-issue evidence (Michigan residents)

- **Freeze-thaw cracked / warped / loose panels — county-wide.** NEXT Exteriors (SE Michigan contractor): freeze-thaw turns a hairline crack into a major failure in one season; vinyl goes brittle in extreme cold. Caveat: their freeze-thaw cycle counts disagree between articles (40–60/winter vs 25–35/month) — do not quote a single settled number.
- **Discontinued / faded vinyl matching — strongest in 1990s stock.** Vinyl fades measurably in 5–10 years; exact match harder after 15 years, may be impossible after 20+ years; partial jobs must end at an outside corner, or move panels from a hidden wall. Sources: Angi, NEXT Exteriors, Advantage Roofing, Anchor Siding. Strongest in Macomb Twp, Clinton Twp, Washington Twp, New Baltimore, Dexter, Saline, Brighton — 1990s subdivisions now 25–35 years old.
- **Wood rot behind siding / soffit & fascia rot — strongest in oldest stock.** Panels do not rot, the wood behind them does; gutter overflow, rotted fascia, ice dams. Sources: Nolin Premier. Lenawee median built 1968, 66% pre-1980; Ypsilanti median built 1956, 80% pre-1980; Ann Arbor historic districts, median 1971, 63% pre-1980; Eastpointe median 1954, 94.1% pre-1980; Mount Clemens median 1955, 62% pre-1960.
- **Second-story brick-front colonials.** Brick first floor + aging wood/aluminum second story and gables. Strongest in Sterling Heights (median built 1977), Clinton / Macomb / Washington townships, Saline, Ann Arbor, Brighton, Howell Township.
- **HOA violation repair — only where verified.** HOAs set colours/profiles and require approval before ordering; 30-day violation notices. Verified in Macomb, Washington, Clinton, New Baltimore, Novi, Rochester Hills, Troy, Brighton, Howell. Do NOT claim county-wide, and do NOT claim in St. Clair Shores (mostly no HOA).
- **Pre-sale inspection repair.** Inspectors flag cracked/warped/missing vinyl, rotted trim, failed caulk/flashing, staining. Source: Pre-Closing Inspections (SE Michigan). Strongest in Eastpointe, St. Clair Shores, Mount Clemens, Warren, Roseville, Lenawee pre-war stock.

## Phase 1 — first 10 cities

Troy, Warren, Sterling Heights, Ann Arbor, Clinton Township, Livonia, Southfield, Westland, Dearborn, Macomb.
Highest payout + largest populations, across Oakland / Macomb / Washtenaw / Wayne. Build hub + 7 county hubs + 11 issue pages first, then these 10 city pages.

**Phase 2 — next 25 cities:** Rochester, Royal Oak, Birmingham, Novi, West Bloomfield, Waterford, Pontiac, Saint Clair Shores, Roseville, Eastpointe, Dearborn Heights, Redford, Ypsilanti, Saline, Farmington, Madison Heights, Oak Park, Ferndale, Berkley, Hazel Park, Mount Clemens, Fraser, Harrison Township, New Baltimore, Grosse Pointe.

**Phase 3 — rest 75 cities:** all remaining Michigan cities, short pages for sub-1,000-population villages, combined with county hubs where demand is thin.

## What was NOT invented

- Search volumes / keyword demand: NOT AVAILABLE, none invented.
- Per-subdivision siding-failure rates: NOT AVAILABLE.
- Specific HOA covenants / fees / colour lists: NOT AVAILABLE.
- Population 2020: NOT AVAILABLE for New Hudson, Davisburg, Willis, New Boston, Gregory, Ottawa Lake, Riga, Sand Creek, Tipton.
- No brand names anywhere in the structure (checked). No seasonal/storm-only pages.
- Detroit, MI is NOT a city page — population over 150k, excluded from the original list.

## Blueprint merged (user-supplied, 25 Nov)

The user's pasted blueprint was merged into this structure with verification, not copied as fact. New sheets in the xlsx: Blueprint_Architecture (22 rows), Blueprint_Neighbourhoods (96 rows — renamed from Blueprint_Neighbourhoods_Verified because Excel sheet names cap at 31 characters), City_Wireframe (13 rows), Pricing_Comparison (9 rows), Publishing_Waves (6 rows). All original sheets are intact.

### Scope reconciliation — 65 vs 110
- Blueprint covers **Phase A: 65 cities, 114 zips** — Oakland 38, Macomb 19, Washtenaw 8 — at $141.50 / $139.00 / $137.50.
- Existing structure covers **110 cities, 171 zips**. The **45 expansion cities were NOT dropped** — they are **Phase B: Wayne 18, Livingston 6, Monroe 9, Lenawee 12, 57 zips, all $120.00**, with their 4 county hubs added in Wave 1 as hubs only.
- ~~Zip-count discrepancy to check before publishing: blueprint says Oakland 62 zips / Macomb 40 zips; the existing file says Oakland 66 / Macomb 36. Total still matches at 114 for Phase A. Verify zip assignment per city before publishing.~~ **RESOLVED 25 Nov:** the blueprint ZIP sets are identical to the file — Oakland 66, Macomb 36, Washtenaw 12, Phase A 114. The earlier 62/40 split was a miscount; no ZIP discrepancy exists. **Open instead:** Farmington Hills (~84k, 2020 Census), Rochester Hills (~76k) and Shelby Township (~80k) have no dedicated city row — their ZIPs sit inside the Farmington (pop 11,593), Rochester (pop 13,031) and Utica (pop 5,240) rows. Rochester Hills is in the deep-research first-10 list but has no page row. Decide before Wave 1: split them into their own pages (110 → 113) or keep folded. ZIPs overlap across the pairs (e.g. 48306/48307/48309 span Rochester + Rochester Hills), so a split page is distinguished by city/neighbourhoods, not by moving ZIPs.
- Blueprint Wave 1 city names use short forms (Clinton Twp = Clinton Township, St. Clair Shores = Saint Clair Shores, Commerce Twp = Commerce Township, Washington Twp = Washington Township) — all exist in City_Pages under full names.

### What was added
- **6 service pillar pages** under `/services/`: cracked/split/loose repair, warped/melted replacement, color/profile matching, wood-rot/sheathing repair, partial replacement, soffit/fascia/trim/J-channel repair — each mapped to the existing issue pages.
- **4 guide pages** under `/guides/`: how to match discontinued vinyl, Michigan repair cost guide, HOA violation repair checklist, about/vetting standards (E-E-A-T, no fake street address, no fake GBP).
- **Technical SEO plan:** nested @graph JSON-LD (HomeAndConstructionBusiness + Service + OfferCatalog + FAQPage, areaServed = exact PostalCode array + Neighborhood entities, no fake address) and `llms.txt` at root listing all 110 cities, not only the blueprint 65.
- **City page wireframe:** H1 "Vinyl Siding Repair & Partial Replacement in [City], MI", subheadline, CTA (phone is a placeholder — replace with the real tracking number), AEO cost block, 3-column services grid, neighbourhood/housing block, spot-repair vs single-wall decision table (verified 30% rule), 4 FAQ schema questions (match 20-year-old faded vinyl, wood rot check, permit, second-story brick-front).
- **URL decision needed:** blueprint city URLs are `/mi/[city]-vinyl-siding-repair/`; existing structure uses `/michigan/<county>-county/<city>-vinyl-siding-repair/`. Recommendation: keep the existing `/michigan/<county>/` pattern (county in path = topical silo, already built). Do NOT run both patterns — pick one before publishing.

### Neighbourhood verification — 96 blueprint names checked
- **VERIFIED: 40** — found in the existing Neighbourhoods sheet (same city) or deep research report §3. Includes Troy (Somerset North, Northfield Hills, Emerald Lakes, Sylvan Glen), Novi (Island Lake, Meadowbrook Glens, Chase Farms, Willowbrook), Ann Arbor (Burns Park, Old West Side, Water Hill, Kerrytown, Ann Arbor Hills), Ypsilanti (Normal Park, College Heights, Depot Town, West Willow), Warren (Warren Woods, Fitzgerald, Bear Creek), Sterling Heights (Dodge Park, Plumbrook, Lakeside, Moravian).
- **USER-SUPPLIED UNVERIFIED: 56** — blueprint only, not verified in research or the existing sheet for that city. Worst clusters: Macomb Township 4/4 unverified (Waldenburg, Wolverine Country Club, Lanse Creuse, Cracklewood), Clinton Township 4/4 unverified (Moravian Hills, Partridge Creek, Canal Rd Corridor, Chippewa Valley), Commerce Twp 4/5 unverified, Farmington 3/4, Rochester 4/5, St. Clair Shores 3/4 (Nautical Mile is only a similar-name partial match elsewhere), Saline 2/4 plus 2 partial matches. These are kept in the file, clearly flagged — verify from an original source before publishing them as fact.
- Note: the existing structure already had verified neighbourhoods for many of these cities that the blueprint did not name (e.g. Southfield 15, Waterford 14, Sterling Heights 17) — the blueprint names are an addition, not a replacement.

### Pricing conflicts — blueprint vs verified
- Blueprint (user-supplied, unverified): $250–$1,500 repair; AEO $275–$950 cracked/warped/loose sections, $850–$2,400 with OSB rot/house-wrap, $3,500–$8,000+ single-elevation partial.
- Verified (NEXT Exteriors, verified live 25 Nov 2026): single panel $150–$300; small section 3–5 panels $400–$800; corner trim/J-channel $300–$600; sheathing $200–$400 per 4×8 sheet, typical $800–$2,500; full vinyl $8,000–$14,000 mid-grade / $12,000–$18,000 premium. Flint: $350–$1,200 small / $1,200–$2,500 larger.
- Conflicts: blueprint $250 low end is above verified single-panel $150; blueprint $275–$950 overlaps but is wider than verified $400–$800 and unsourced; $850–$2,400 is an unverified combined job price (verified figure is sheathing-only); $3,500–$8,000+ partial has NO verified source and its top overlaps the verified full-replacement low end ($8,000). **The AEO cost answer in the wireframe must be rewritten with verified figures — do not publish blueprint prices as verified.**
- Also flagged: window-reflection melting (Pillar 2, Novi/Royal Oak/Macomb Twp) is USER-SUPPLIED UNVERIFIED — heat buckling from expansion is verified, Low-E reflection melting as a Michigan cause is not in deep research. Profile sizes (Dutch lap 4.5"/5", double-4, triple-3) and UV chalking colours (clay, slate blue, forest green, tan) are likewise user-supplied, not verified in research.

### Publishing waves — blueprint vs existing
- Blueprint Waves 1–3 cover only the 65 Phase A cities (20 + 25 + 20). Existing Phases 1–3 cover all 110.
- Conflict: Ann Arbor is existing Phase 1 (first 10) but blueprint Wave 2. Follow the existing Phase 1 order for Ann Arbor.
- Phase B is Waves 4–5 after Wave 3, except Livonia, Westland and Dearborn (already existing Phase 1) which stay in Phase 1.

## Cluster source files

- `workspace/mi_website/oakland.csv` + `oakland_neighbourhoods.md` (38 cities)
- `workspace/mi_website/macomb.csv` + `macomb_neighbourhoods.md` (19 cities)
- `workspace/mi_website/washtenaw.csv` + `washtenaw_neighbourhoods.md` (8 cities)
- `workspace/mi_website/wayne.csv` + `wayne_neighbourhoods.md` (18 cities)
- `workspace/mi_website/livingston_monroe_lenawee.csv` + `livingston_monroe_lenawee_neighbourhoods.md` (27 cities)
- Merged: `workspace/mi_website/city_pages_merged.csv` (110 rows)
