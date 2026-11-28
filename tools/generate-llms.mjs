/**
 * generate-llms.mjs — rebuilds public/llms.txt from the site data so it never
 * goes stale (pattern from repo 5's generated llms.txt; our own code).
 * Usage: node tools/generate-llms.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const cities = JSON.parse(readFileSync(join(root, 'src/data/cities.json'), 'utf8'));
const services = JSON.parse(readFileSync(join(root, 'src/data/services-full.json'), 'utf8'));
const site = { base: 'https://michigan-vinyl-siding-repair.example.com' }; // placeholder domain — replace at launch

const normCounty = (c) => c.replace(/\s+County$/i, '');
const lines = [];
lines.push('# Michigan Vinyl Siding Repair & Partial Replacement');
lines.push('');
lines.push('Vinyl Siding Repair & Partial Replacement in Michigan. Cracked, warped and loose panels,');
lines.push('partial replacement, discontinued / faded panel matching, wood rot behind siding,');
lines.push('soffit, fascia, trim and J-channel repair. No Google Business Profile. LeadSmart Siding');
lines.push('Services payouts $120.00-$141.50 in Michigan.');
lines.push('');
lines.push('## Pages');
lines.push(`- Home: ${site.base}/`);
lines.push(`- Services: ${site.base}/services/`);
for (const s of services) lines.push(`- ${s.name}: ${site.base}/services/${s.slug}/`);
lines.push(`- Service areas: ${site.base}/service-areas/`);
lines.push(`- About: ${site.base}/about/`);
lines.push(`- Contact (phone only, no form): ${site.base}/contact/`);
lines.push(`- Privacy policy: ${site.base}/privacy-policy/`);
lines.push('');
lines.push('## Services');
for (const s of services) lines.push(`- ${s.name} — ${s.description}`);
lines.push('');
lines.push('## Verified Michigan repair pricing (NEXT Exteriors, SE Michigan 2026)');
lines.push('- Single vinyl panel: $150-$300');
lines.push('- Small section (3-5 panels): $400-$800');
lines.push('- Corner trim / J-channel: $300-$600');
lines.push('- Sheathing: $200-$400 per 4x8 sheet, typical $800-$2,500');
lines.push('- Full vinyl replacement: $8,000-$14,000 mid-grade / $12,000-$18,000 premium insulated');
lines.push('- Repair if <30% damaged; replace if 40-50%+ damaged, 25+ years old, or rot/moisture behind siding.');
lines.push('- Roofing and other exterior services: priced after inspection — no published Michigan figure for those services.');
lines.push('');
lines.push('## Cities (110)');
const firstTen = ['Sterling Heights', 'Warren', 'Troy', 'Livonia', 'Novi', 'Ann Arbor', 'Clinton Township', 'Royal Oak', 'Rochester Hills', 'Saint Clair Shores'];
const slug = (n) => n.toLowerCase().replace(/saint/g, 'st').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
for (const c of cities) {
  const display = c.City === 'Saint Clair Shores' ? 'St. Clair Shores' : c.City;
  const pop = /NOT AVAILABLE/i.test(c.Population_2020 || '') ? 'NOT AVAILABLE' : c.Population_2020;
  const built = firstTen.includes(c.City) || c.City === 'Rochester';
  const page = c.City === 'Rochester'
    ? `${site.base}/service-areas/rochester-hills/ (Rochester Hills area page, built from Rochester data; population NOT AVAILABLE)`
    : built ? `${site.base}/service-areas/${slug(display)}/` : 'city page in a later wave — data-ready, not built';
  lines.push(`- ${display}, ${normCounty(c.County)} County, MI — vinyl siding repair ${display.toLowerCase()} mi — ZIPs ${c.Zips} — payout $${c.Payout} — pop 2020: ${pop} — ${page}`);
}
lines.push('');
lines.push('## All ZIPs served');
const zips = [...new Set(cities.flatMap((c) => c.Zips.split(';').map((z) => z.trim())))].sort();
lines.push(zips.join(', '));
lines.push('');

writeFileSync(join(root, 'public/llms.txt'), lines.join('\n'));
console.log(`llms.txt written: ${cities.length} cities, ${services.length} services, ${zips.length} ZIPs`);
