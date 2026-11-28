import type { APIRoute } from 'astro';
// Homepage only today. Add city/pillar URLs here only once those pages actually exist.
const paths = ['/'];
export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('http://localhost');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    paths.map((p) => `  <url><loc>${new URL(p, base).href}</loc></url>`).join('\n') + `\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
