/**
 * generate-llms.mjs — rebuilds public/llms.txt from the site data so it never
 * goes stale (pattern from repo 5's generated llms.txt; our own code).
 * 8-state scope (Nov 2026): 1,155 cities, 1,347 ZIPs, LeadSmart Siding
 * payouts $108.50-$141.50, verified 2026-11-23. Built city pages: 1,154
 * (every city except USAF Academy, Colorado — a federal military base with
 * no dedicated page). The Rochester Hills area page is an additional folded
 * page built from Rochester data.
 * Usage: node tools/generate-llms.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const citiesAll = JSON.parse(readFileSync(join(root, 'src/data/cities-all.json'), 'utf8'));
const states = JSON.parse(readFileSync(join(root, 'src/data/states.json'), 'utf8'));
const services = JSON.parse(readFileSync(join(root, 'src/data/services-full.json'), 'utf8'));
const site = { base: 'https://michigan-vinyl-siding-repair.example.com' }; // placeholder domain — replace at launch

const normCounty = (c) => (c || '').replace(/\s+County$/i, '');
const fmt = (n) => `$${Number(n).toFixed(2)}`;
const popOf = (c) => (/NOT AVAILABLE/i.test(c.Population_2020 || '') ? 'NOT AVAILABLE' : c.Population_2020);

// Built set: every city except USAF Academy (CO) — a federal military base
// with no private homeowner market, excluded by user decision (28 Nov 2026).
// The Rochester Hills area page is an additional folded page built from
// Rochester data; Rochester itself now has its own page too.
const built = new Set(citiesAll.map((c) => c.Slug));
built.delete('usaf-academy-co');
const pageFor = (c) => {
  if (c.Slug === 'usaf-academy-co') {
    return 'no dedicated page — federal military base, no private homeowner market; see the Colorado hub';
  }
  return `${site.base}/service-areas/${c.Slug}/`;
};

const totalZips = citiesAll.reduce((n, c) => n + (c.ZipsList?.length ?? 0), 0);
const stateByCode = Object.fromEntries(states.map((s) => [s.code, s]));

const lines = [];
lines.push('# Vinyl Siding Repair & Partial Replacement — 8 States');
lines.push('');
lines.push('Vinyl Siding Repair & Partial Replacement. Cracked, warped and loose panels,');
lines.push('partial replacement, discontinued / faded panel matching, wood rot behind siding,');
lines.push('soffit, fascia, trim and J-channel repair. No Google Business Profile. LeadSmart Siding');
lines.push(`Services payouts $108.50-$141.50 across 8 states (PA, MD, VA, OH, MI, FL, CO, TX), verified 2026-11-23.`);
lines.push(`Coverage: 1,155 cities, ${totalZips} ZIP codes. ${built.size} city pages built (every city except USAF Academy, Colorado — a federal military base with no dedicated page).`);
lines.push('');
lines.push('## Pages');
lines.push(`- Home: ${site.base}/`);
lines.push(`- Services: ${site.base}/services/`);
for (const s of services) lines.push(`- ${s.name}: ${site.base}/services/${s.slug}/`);
lines.push(`- Service areas: ${site.base}/service-areas/`);
for (const s of states) lines.push(`- ${s.name} (${s.cities} cities, ${s.zips} ZIPs, payout ${fmt(s.payoutMin)}-${fmt(s.payoutMax)}): ${site.base}/service-areas/${s.slug}/`);
lines.push(`- About: ${site.base}/about/`);
lines.push(`- Contact (phone only, no form): ${site.base}/contact/`);
lines.push(`- Privacy policy: ${site.base}/privacy-policy/`);
lines.push('');
lines.push('## Services');
for (const s of services) lines.push(`- ${s.name} — ${s.description}`);
lines.push('');
lines.push('## Verified repair pricing (NEXT Exteriors, SE Michigan 2026)');
lines.push('- Single vinyl panel: $150-$300');
lines.push('- Small section (3-5 panels): $400-$800');
lines.push('- Corner trim / J-channel: $300-$600');
lines.push('- Sheathing: $200-$400 per 4x8 sheet, typical $800-$2,500');
lines.push('- Full vinyl replacement: $8,000-$14,000 mid-grade / $12,000-$18,000 premium insulated');
lines.push('- Repair if <30% damaged; replace if 40-50%+ damaged, 25+ years old, or rot/moisture behind siding.');
lines.push('- These are published Southeast Michigan contractor figures, not prices for the other 7 states; local prices outside Michigan are NOT AVAILABLE.');
lines.push('- All 7 services are repair services: priced after inspection — no published figure beyond the repair ranges above.');
lines.push('');
lines.push(`## Cities by state (1,155)`);
for (const st of states) {
  lines.push('');
  lines.push(`### ${st.name} (${st.code}) — ${st.cities} cities, ${st.zips} ZIPs, payout ${fmt(st.payoutMin)}-${fmt(st.payoutMax)}`);
  for (const c of citiesAll.filter((x) => x.State === st.code)) {
    const display = c.City === 'Saint Clair Shores' ? 'St. Clair Shores' : c.City;
    const county = st.code === 'MI' ? `, ${normCounty(c.County)} County` : ', county NOT AVAILABLE';
    lines.push(`- ${display}${county}, ${st.code} — vinyl siding repair ${display.toLowerCase()} ${st.code.toLowerCase()} — ZIPs ${c.Zips} — payout ${fmt(c.PayoutMax)} — pop 2020: ${popOf(c)} — ${pageFor(c)}`);
  }
}
lines.push('');
lines.push('## All ZIPs served');
const zips = [...new Set(citiesAll.flatMap((c) => c.ZipsList ?? []))].sort();
lines.push(zips.join(', '));
lines.push('');

writeFileSync(join(root, 'public/llms.txt'), lines.join('\n'));
console.log(`llms.txt written: ${citiesAll.length} cities, ${totalZips} ZIPs (${zips.length} unique), ${built.size} built city pages, ${services.length} services`);
