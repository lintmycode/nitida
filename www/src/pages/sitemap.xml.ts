import type { APIRoute } from 'astro';
import { routes } from '../i18n';

// Built from the same `routes` map the site links with, so a new page there
// shows up here by itself. Each URL lists both languages, as Google asks.
// /qrn/ is left out on purpose: it only redirects to WhatsApp.
const englishOnly = ['/hosting/'];

export const GET: APIRoute = ({ site }) => {
  const abs = (path: string) => new URL(path, site).href;

  const translated = Object.values(routes).flatMap(({ en, pt }) => {
    const alternates = [
      ['en', en],
      ['pt', pt],
      ['x-default', en],
    ]
      .map(([lang, path]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${abs(path)}"/>`)
      .join('\n');
    return [en, pt].map((path) => `  <url>\n    <loc>${abs(path)}</loc>\n${alternates}\n  </url>`);
  });
  const single = englishOnly.map((path) => `  <url>\n    <loc>${abs(path)}</loc>\n  </url>`);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...translated, ...single].join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
