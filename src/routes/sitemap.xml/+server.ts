import { projects } from '$lib/data/projects';
import { siteConfig } from '$lib/data/site';

export const prerender = true;

export function GET() {
  const pages = ['', ...projects.map((p) => `/projects/${p.slug}`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (path) => `  <url>
    <loc>${siteConfig.url}${path}</loc>
    <changefreq>monthly</changefreq>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml'
    }
  });
}
