import type { APIRoute } from 'astro';
import servicesFull from '../data/services-full.json';
import { FIRST_TEN, SIDING_PILLARS } from '../lib/cities';
import { COMBO_PAGES_ENABLED } from '../data/site';

// Every route the build actually produces. thank-you and 404 are NOT listed.
const paths = ['/', '/services/', '/service-areas/', '/about/', '/contact/', '/privacy-policy/'];
for (const s of servicesFull as any[]) paths.push(`/services/${s.slug}/`);
for (const c of FIRST_TEN) {
  paths.push(`/service-areas/${c.slug}/`);
  if (COMBO_PAGES_ENABLED) {
    for (const slug of SIDING_PILLARS) paths.push(`/service-areas/${c.slug}/${slug}/`);
  }
}

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('http://localhost');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    paths.map((p) => `  <url><loc>${new URL(p, base).href}</loc></url>`).join('\n') + `\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
