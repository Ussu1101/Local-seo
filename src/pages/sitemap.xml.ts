import type { APIRoute } from 'astro';
import servicesFull from '../data/services-full.json';
import blogPosts from '../data/blog-posts.json';
import { FIRST_TEN, SIDING_PILLARS, BUILT_CITY_SLUGS, STATES } from '../lib/cities';
import { COMBO_PAGES_ENABLED } from '../data/site';
import { stateUrl } from '../lib/urls';

// Every route the build actually produces. thank-you and 404 are NOT listed.
// Built city pages: all 1,161 city-page URLs (1,160 listed cities + the
// Rochester Hills folded area page). BUILT_CITY_SLUGS is the source of truth;
// combo pages stay MI first-10 only.
const paths = ['/', '/services/', '/service-areas/', '/blog/', '/about/', '/contact/', '/privacy-policy/'];
for (const s of servicesFull as any[]) paths.push(`/services/${s.slug}/`);
for (const p of blogPosts as any[]) paths.push(`/blog/${p.slug}/`);
for (const st of STATES) paths.push(stateUrl(st.slug));
for (const slug of BUILT_CITY_SLUGS) paths.push(`/service-areas/${slug}/`);
for (const c of FIRST_TEN) {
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
