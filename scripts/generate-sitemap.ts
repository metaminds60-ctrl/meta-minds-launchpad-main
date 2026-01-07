/**
 * Dynamic Sitemap Generator
 * 
 * This script generates a sitemap.xml file from the application routes
 * and blog posts. Run it before build to ensure an up-to-date sitemap.
 * 
 * Usage: npx tsx scripts/generate-sitemap.ts
 */

import * as fs from 'fs';
import * as path from 'path';

const SITE_URL = 'https://metaminds.online';

interface SitemapUrl {
  loc: string;
  lastmod?: string;
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

// Static routes with their configurations
const staticRoutes: SitemapUrl[] = [
  { loc: '/', lastmod: new Date().toISOString().split('T')[0], changefreq: 'weekly', priority: 1.0 },
  { loc: '/services', lastmod: new Date().toISOString().split('T')[0], changefreq: 'weekly', priority: 0.9 },
  { loc: '/about', lastmod: new Date().toISOString().split('T')[0], changefreq: 'monthly', priority: 0.8 },
  { loc: '/portfolio', lastmod: new Date().toISOString().split('T')[0], changefreq: 'weekly', priority: 0.8 },
  { loc: '/blog', lastmod: new Date().toISOString().split('T')[0], changefreq: 'daily', priority: 0.7 },
  { loc: '/digital-product', lastmod: new Date().toISOString().split('T')[0], changefreq: 'weekly', priority: 0.7 },
  { loc: '/contact', lastmod: new Date().toISOString().split('T')[0], changefreq: 'monthly', priority: 0.8 },
  { loc: '/privacy-policy', lastmod: new Date().toISOString().split('T')[0], changefreq: 'yearly', priority: 0.3 },
  { loc: '/terms-of-service', lastmod: new Date().toISOString().split('T')[0], changefreq: 'yearly', priority: 0.3 },
];

// Blog posts - these would ideally be imported from src/data/blogPosts.ts
// For now, we'll define the slugs here
const blogSlugs = [
  'ultimate-guide-to-seo-2024',
  'react-vs-nextjs-which-to-choose',
  'social-media-marketing-strategies',
  'designing-for-conversion',
  'wordpress-vs-custom-development',
  'ppc-advertising-guide',
  'brand-identity-design',
  'ecommerce-optimization-tips',
];

function generateBlogRoutes(): SitemapUrl[] {
  return blogSlugs.map((slug) => ({
    loc: `/blog/${slug}`,
    lastmod: new Date().toISOString().split('T')[0],
    changefreq: 'monthly' as const,
    priority: 0.6,
  }));
}

function generateSitemapXml(urls: SitemapUrl[]): string {
  const urlElements = urls
    .map(
      (url) => `  <url>
    <loc>${SITE_URL}${url.loc}</loc>
    <lastmod>${url.lastmod || new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${url.changefreq || 'weekly'}</changefreq>
    <priority>${url.priority || 0.5}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlElements}
</urlset>`;
}

function main() {
  const allUrls = [...staticRoutes, ...generateBlogRoutes()];
  const sitemapXml = generateSitemapXml(allUrls);

  const outputPath = path.resolve(process.cwd(), 'public', 'sitemap.xml');
  fs.writeFileSync(outputPath, sitemapXml, 'utf-8');

  console.log(`✓ Sitemap generated successfully at ${outputPath}`);
  console.log(`  Total URLs: ${allUrls.length}`);
}

main();
