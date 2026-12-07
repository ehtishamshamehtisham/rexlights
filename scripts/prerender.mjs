import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { getAllPrerenderRoutes } from '../src/data/catalog.js';
import {
  LIGHTING_BRANDS_META,
  ELECTRICAL_BRANDS_META,
  getBrandBySlug
} from '../src/data/brands.js';

const rootDir = process.cwd();
const clientDir = path.resolve(rootDir, 'dist/client');
const serverEntryPath = path.resolve(rootDir, 'dist/server/entry-server.js');
const siteUrl = 'https://rexlights.in';

function getRouteSeo(route) {
  if (route === '/brands/lighting') {
    return {
      title: LIGHTING_BRANDS_META.seoTitle,
      description: LIGHTING_BRANDS_META.seoDescription
    };
  }
  if (route === '/brands/electrical') {
    return {
      title: ELECTRICAL_BRANDS_META.seoTitle,
      description: ELECTRICAL_BRANDS_META.seoDescription
    };
  }
  if (route.startsWith('/brands/lighting/')) {
    const slug = route.replace('/brands/lighting/', '');
    const brand = getBrandBySlug('lighting', slug);
    if (brand) {
      return {
        title: `${brand.name} — Lighting Brands | Rex Lights Hyderabad`,
        description: brand.description
      };
    }
  }
  if (route.startsWith('/brands/electrical/')) {
    const slug = route.replace('/brands/electrical/', '');
    const brand = getBrandBySlug('electrical', slug);
    if (brand) {
      return {
        title: `${brand.name} — Electrical Brands | Rex Lights Hyderabad`,
        description: brand.description
      };
    }
  }
  return null;
}

async function prerender() {
  const template = fs.readFileSync(path.join(clientDir, 'index.html'), 'utf-8');
  const { render } = await import(pathToFileURL(serverEntryPath).href);

  const routes = getAllPrerenderRoutes();

  for (const route of routes) {
    const { html } = render(route);
    const canonicalTag = `<link rel="canonical" href="${siteUrl}${route === '/' ? '' : route}" />`;
    let finalHtml = template
      .replace('<!--app-head-->', canonicalTag)
      .replace('<!--app-html-->', html);

    const seo = getRouteSeo(route);
    if (seo) {
      finalHtml = finalHtml
        .replace(/<title>.*?<\/title>/s, `<title>${seo.title}</title>`)
        .replace(
          /<meta\s+name="description"\s+content="[^"]*"\s*\/>/s,
          `<meta name="description" content="${seo.description.replace(/"/g, '&quot;')}" />`
        );
    }

    if (route === '/') {
      fs.writeFileSync(path.join(clientDir, 'index.html'), finalHtml, 'utf-8');
    } else {
      const routeDir = path.join(clientDir, route.replace(/^\/+/, ''));
      fs.mkdirSync(routeDir, { recursive: true });
      fs.writeFileSync(path.join(routeDir, 'index.html'), finalHtml, 'utf-8');
    }
  }

  // Generate 404.html
  const { html: notFoundHtml } = render('/404');
  fs.writeFileSync(
    path.join(clientDir, '404.html'),
    template.replace('<!--app-head-->', '').replace('<!--app-html-->', notFoundHtml),
    'utf-8'
  );

  // Generate sitemap.xml
  const sitemapEntries = routes
    .map(
      (route) => `  <url>
    <loc>${siteUrl}${route === '/' ? '/' : route}</loc>
    <changefreq>weekly</changefreq>
    <priority>${route === '/' ? '1.0' : '0.8'}</priority>
  </url>`
    )
    .join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</urlset>
`;
  fs.writeFileSync(path.join(clientDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  // Generate robots.txt
  const robotsTxt = `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`;
  fs.writeFileSync(path.join(clientDir, 'robots.txt'), robotsTxt, 'utf-8');

  console.log(`Prerendered ${routes.length} routes + 404.html, sitemap.xml, robots.txt`);
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
