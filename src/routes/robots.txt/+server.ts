import { siteConfig } from '$lib/data/site';

export const prerender = true;

export function GET() {
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${siteConfig.url}/sitemap.xml\n`;
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain'
    }
  });
}
