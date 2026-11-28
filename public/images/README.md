# Images

Only the site owner's 11 supplied images are used on this site — no stock, generated, dummy or remote images.

The 11 originals (byte-identical to the owner's files, geotags untouched — do NOT re-tag):
- Vinyl_repair_services__Header.webp — header / hero (peeling painted WOOD siding, not vinyl — caption as damaged siding only)
- siding_repair.webp — small holes in a beige vinyl panel beside a corner post (BEFORE)
- siding_services.webp — putty knife smoothing filler on a vinyl panel
- sidings_replace.webp — worker on scaffold holding a long white panel, house wrap visible
- vinyl_cleaning.webp — worker with drill/driver fastening trim beside a window (fastening, NOT cleaning)
- vinyl_fixes.webp — hands locking a new vinyl panel into place, sheathing exposed
- vinyl_repair.webp — CORRECTION (verified visually 28 Nov 2026): this file is the STORE RACK with the Vision Pro brand visible — do NOT use on the site (matching.webp is the cropped, brand-free version of it)
- vinyl_replace.webp — CORRECTION: this file is the worker on a scaffold installing a panel over an exposed wall, blue foam board visible (clean, used in the 'Warped, Buckled & Melted Panels' card)
- vinyl_services.webp — pressure washing vinyl siding (YouTube banner burned into the top — use ONLY cropped, see below)
- vinyl_siding_repair.webp — two-storey house, clean beige vinyl siding, front view (AFTER)
- vinyl_siding.webp — scrubbing/washing vinyl siding with a brush, soap foam

Cropped derivatives (made from the owner's files on the owner's instruction, 26 Nov 2026):
- matching.webp — store-rack photo cropped to the top panels only; no Vision Pro brand visible
- wash.webp — pressure-wash photo with the top 60px YouTube banner cropped off

NOTE FOR MAINTAINER: .webp binaries cannot be pushed through the Muse GitHub MCP snapshot (UTF-8 text only). If public/images/ is empty in this repo, restore the images with: node tools/extract-images.mjs (runs automatically as the npm prebuild step — it decodes them from docs/homepage-export.html, which inlines all 11 images as base64), or upload the 11 originals from the owner's media library and the 2 crops. Verify with md5sum against this table (verified 28 Nov 2026):

| File | MD5 |
|---|---|
| Vinyl_repair_services__Header.webp | c9e3dc6ec26869ebc5296f804bc9f7c5 |
| matching.webp | 1c323aad2e86589a0272e42cfce5d821 |
| siding_repair.webp | 6574ca467bdd7cdfb0264d3776a425d6 |
| siding_services.webp | a8eb0ed17e15cbcd757be516d4ed95e7 |
| sidings_replace.webp | 30a0761d28304eb28cb9b32c1f4add3c |
| vinyl_cleaning.webp | 2be6c7b95bec074d8db316d944b74414 |
| vinyl_fixes.webp | 3ec5170b3b992a8277b98b1e6e0ad8a4 |
| vinyl_repair.webp (banned — Vision Pro brand, never referenced) | d94c665150fc72e559513e452b64319d |
| vinyl_replace.webp | 55e1012866082a9fa171abe195a7e9a7 |
| vinyl_services.webp (banned — YouTube banner, never referenced) | fb76df69d86536e50421bbad44a9f41f |
| vinyl_siding.webp | 0dbae1411369fc2c3c8c9d60747624d3 |
| vinyl_siding_repair.webp | 5de91942facc9e9231ffd821a00bdbd4 |
| wash.webp | 1442aae256f6645b8a63ad35a4cce7e6 |
