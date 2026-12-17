import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const SITE = 'https://anupamsapkota.com.np';
const ROOT = fileURLToPath(new URL('.', import.meta.url));

function pathnameOf(url) {
  try {
    return new URL(url).pathname;
  } catch {
    return '/';
  }
}

function priorityFor(url) {
  const p = pathnameOf(url);
  if (p === '/' || p === '/ne/') return 1;
  if (/^\/(ne\/)?(about|services|contact)\/$/.test(p)) return 0.9;
  if (/^\/(ne\/)?(portfolio|blog)\/$/.test(p)) return 0.8;
  if (/^\/(ne\/)?portfolio\/[^/]+\/$/.test(p)) return 0.6;
  return 0.7;
}

function changefreqFor(url) {
  const p = pathnameOf(url);
  if (p === '/' || p === '/ne/') return 'weekly';
  if (/^\/(ne\/)?(about|services|contact)\/$/.test(p)) return 'monthly';
  if (/^\/(ne\/)?portfolio\/[^/]+\/$/.test(p)) return 'yearly';
  return 'monthly';
}

// Pull representative photos out of each built page so Google Image Search
// and AI crawlers get image:loc / image:title entries in the sitemap.
function imagesFor(url) {
  const p = pathnameOf(url);
  const file = path.join(ROOT, 'dist', p === '/' ? 'index.html' : `${p.replace(/\/$/, '')}/index.html`);
  if (!existsSync(file)) return [];
  const html = readFileSync(file, 'utf8');
  const found = [];
  const seen = new Set();
  const tagPattern = /<img\b[^>]*>/g;
  let match;
  while ((match = tagPattern.exec(html)) !== null) {
    const tag = match[0];
    const src = tag.match(/\bsrc="([^"]+)"/)?.[1];
    const alt = tag.match(/\balt="([^"]*)"/)?.[1]?.trim() || '';
    if (!src || !src.startsWith('/images/')) continue;
    if (/placeholder|favicon|logo/i.test(src)) continue;
    if (seen.has(src)) continue;
    seen.add(src);
    found.push({ url: new URL(src, SITE).toString(), title: alt, caption: alt });
    if (found.length >= 6) break;
  }
  return found;
}

export default defineConfig({
  site: SITE,
  output: 'static',
  integrations: [
    tailwind({ applyBaseStyles: false }),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', ne: 'ne' }
      },
      lastmod: new Date(),
      namespaces: { news: false, xhtml: true, image: true, video: false },
      serialize: (item) => {
        const p = pathnameOf(item.url);
        const enPath = p === '/' || p === '/ne/' ? '/' : p.replace(/^\/ne\//, '/');
        const enUrl = new URL(enPath, SITE).toString();
        const links = [
          ...(item.links || []).filter((link) => link.lang !== 'x-default'),
          { lang: 'x-default', url: enUrl }
        ];
        return {
          ...item,
          links,
          priority: priorityFor(item.url),
          changefreq: changefreqFor(item.url),
          img: imagesFor(item.url)
        };
      }
    })
  ]
});
