import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { createServer } from 'vite';

const base = process.env.GITHUB_PAGES === 'true' ? '/CuaHangHoangNhan/' : '/';
const origin = process.env.VITE_SITE_URL || 'https://dangkhoa2004.github.io/CuaHangHoangNhan/';
const siteBase = new URL(base, new URL(origin).origin);
const dist = resolve('dist');
const template = await readFile(join(dist, 'index.html'), 'utf8');
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
const { pages, renderPage } = await server.ssrLoadModule('/src/ssg.ts');
const escape = (value) => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const replaceMeta = (html, key, value, attribute = 'name') => html.replace(new RegExp(`<meta ${attribute}="${key}"[^>]*>`), `<meta ${attribute}="${key}" content="${escape(value)}" />`);

try {
  for (const page of pages) {
    const { html: body, meta } = await renderPage(page.path);
    const title = page.title || meta.title;
    const description = page.description || meta.description;
    const canonical = new URL(page.path === '/' ? '' : `${page.path.slice(1)}/`, siteBase).toString();
    const image = page.image || new URL('og-hoangnhan.png', siteBase).toString();
    let output = template.replace('<div id="app"></div>', `<div id="app">${body}</div>`).replace(/<title>.*?<\/title>/s, `<title>${escape(title)}</title>`);
    output = output.replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${canonical}" />`);
    output = output.replace(/<link rel="alternate"[^>]*>/, `<link rel="alternate" hreflang="vi-VN" href="${canonical}" />`);
    for (const [key, value, attr] of [
      ['description', description, 'name'], ['og:title', title, 'property'], ['og:description', description, 'property'],
      ['og:url', canonical, 'property'], ['og:image', image, 'property'], ['og:image:secure_url', image, 'property'],
      ['og:type', page.type || meta.ogType || 'website', 'property'], ['twitter:title', title, 'name'],
      ['twitter:description', description, 'name'], ['twitter:image', image, 'name'],
    ]) output = replaceMeta(output, key, value, attr);
    if (page.schema) {
      const schema = { '@context': 'https://schema.org', ...page.schema, url: canonical };
      output = output.replace('</head>', `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>\n  </head>`);
    }
    const target = page.path === '/' ? dist : join(dist, page.path.slice(1));
    await mkdir(target, { recursive: true });
    await writeFile(join(target, 'index.html'), output);
  }
  const urls = pages.map((page) => `  <url><loc>${new URL(page.path === '/' ? '' : `${page.path.slice(1)}/`, siteBase)}</loc></url>`).join('\n');
  await writeFile(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap.xml', siteBase)}\n`);
  console.log(`Prerendered ${pages.length} pages and sitemap.xml`);
} finally {
  await server.close();
}
