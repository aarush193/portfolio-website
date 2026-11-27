import { siteConfig } from '$lib/data/site';

export const OG_IMAGE = {
  url: `${siteConfig.url}/og-image.png`,
  width: '1200',
  height: '630',
  alt: `${siteConfig.name} — ${siteConfig.role}`
} as const;

/**
 * Serializes a schema.org JSON-LD object safely into a `<script type="application/ld+json">` tag.
 */
export function buildJsonLdScript(schema: Record<string, unknown>): string {
  const safeJson = JSON.stringify(schema).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${safeJson}</scr` + `ipt>`;
}
