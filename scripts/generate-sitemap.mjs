import fs from 'node:fs';
import path from 'node:path';
import { SEO_ROUTES, SITE_URL } from './seo-routes.mjs';

function xmlEscape(str) {
  return str.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

const now = new Date().toISOString();
const sitemapRoutes = SEO_ROUTES.filter((r) => r.sitemap !== false);

const urlsXml = sitemapRoutes
  .map((route) => {
    const loc = route.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
    return `  <url>\n    <loc>${xmlEscape(loc)}</loc>\n    <lastmod>${now}</lastmod>\n  </url>`;
  })
  .join('\n');

const sitemapXml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  `${urlsXml}\n` +
  `</urlset>\n`;

const targets = [
  path.join(process.cwd(), 'public', 'sitemap.xml'),
  path.join(process.cwd(), 'dist', 'sitemap.xml'),
];

for (const outPath of targets) {
  const dir = path.dirname(outPath);
  if (outPath.endsWith(`${path.sep}dist${path.sep}sitemap.xml`) && !fs.existsSync(dir)) {
    continue;
  }
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(outPath, sitemapXml, 'utf8');
  console.log(`✅ Wrote ${outPath} with ${sitemapRoutes.length} URLs`);
}
