import fs from 'node:fs';
import path from 'node:path';
import { SEO_ROUTES, SITE_URL } from './seo-routes.mjs';

const distDir = path.join(process.cwd(), 'dist');
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  console.error('❌ dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const template = fs.readFileSync(indexPath, 'utf8');

function escapeAttr(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function canonicalUrl(route) {
  const p = route.canonicalPath ?? route.path;
  if (p === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${p}`;
}

function injectSeo(html, route) {
  const title = escapeAttr(route.title);
  const description = escapeAttr(route.description);
  const canonical = canonicalUrl(route);
  const robots = route.robots ?? 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1';
  const ogImage = `${SITE_URL}/star-universal-logo.png`;

  let out = html.replace(/<title>[^<]*<\/title>/i, `<title>${title}</title>`);
  out = out.replace(/\s*<meta\s+name="description"[^>]*>/gi, '');
  out = out.replace(/\s*<link\s+rel="canonical"[^>]*>/gi, '');
  out = out.replace(/\s*<meta\s+name="robots"[^>]*>/gi, '');
  out = out.replace(/\s*<meta\s+property="og:(?:title|description|url|image|type|site_name)"[^>]*>/gi, '');

  const tags = [
    `    <meta name="description" content="${description}" />`,
    `    <meta name="robots" content="${escapeAttr(robots)}" />`,
    `    <link rel="canonical" href="${canonical}" />`,
    `    <meta property="og:site_name" content="Star Universal Group" />`,
    `    <meta property="og:type" content="website" />`,
    `    <meta property="og:title" content="${title}" />`,
    `    <meta property="og:description" content="${description}" />`,
    `    <meta property="og:url" content="${canonical}" />`,
    `    <meta property="og:image" content="${ogImage}" />`,
  ].join('\n');

  if (!out.includes('</head>')) {
    throw new Error('index.html is missing </head>');
  }
  return out.replace('</head>', `${tags}\n  </head>`);
}

function outFileForPath(routePath) {
  if (routePath === '/') return path.join(distDir, 'index.html');
  const relative = routePath.replace(/^\//, '');
  return path.join(distDir, relative, 'index.html');
}

for (const route of SEO_ROUTES) {
  const html = injectSeo(template, route);
  const file = outFileForPath(route.path);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html, 'utf8');
}

console.log(`✅ Prerendered ${SEO_ROUTES.length} routes as static index.html files in dist/`);
