import { LANGS, PAGES, path } from '../lib/pages.js';
export const GET = ({ site }) => {
  const u = (l, p) => new URL(path(l, p), site).href;
  const rows = Object.keys(PAGES).flatMap((p) => Object.keys(LANGS).map((l) => `<url><loc>${u(l, p)}</loc>${Object.keys(LANGS).map((x) => `<xhtml:link rel="alternate" hreflang="${x}" href="${u(x, p)}"/>`).join('')}</url>`));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${rows.join('\n')}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
};
