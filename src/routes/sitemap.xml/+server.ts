import { projects } from '$lib/data/projects';
import { siteConfig } from '$lib/data/site';

export const prerender = true;

export function GET() {
  const lastMod = '2026-11-30';
  const entries = [
    { path: '', priority: '1.0', changefreq: 'weekly' },
    ...projects.map((p) => ({
      path: `/projects/${p.slug}`,
      priority: p.flagship ? '0.9' : '0.7',
      changefreq: 'monthly'
    }))
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) => `  <url>
    <loc>${siteConfig.url}${entry.path}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8'
    }
  });
}
