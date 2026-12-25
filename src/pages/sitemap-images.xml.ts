import { getCollection } from 'astro:content';
import { PUBLIC_SITE } from '../data/site';
import { enSlug } from '../data/enslugs';
import { postImageList } from '../data/post-images';
import { ogKey } from '../data/og';
import { SABLONLAR } from '../data/sablonlar';
import { SABLON_EN } from '../data/adresler';
import CIZIM from '../data/sozluk-cizim.json';
import media from '../data/media.json';
import fs from 'node:fs';

// Görsel site haritası: yazı fotoğrafları, proje görselleri ve sayfa paylaşım görselleri hangi sayfada görünüyorsa o sayfanın altında listelenir.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const og = (path: string) => { const p = `/og/${ogKey(path)}.png`; return fs.existsSync(`public${p}`) ? [p] : []; };

export async function GET() {
  const pages: [string, string[]][] = [];
  const posts = await getCollection('yazilar', (p) => !p.data.draft);
  for (const p of posts) {
    const en = p.id.startsWith('en/'), slug = p.id.replace(/^en\//, '');
    const path = en ? `/en/posts/${enSlug(slug)}` : `/yazilar/${slug}`;
    pages.push([path, [...og(path), ...postImageList(p.id, en ? 'en' : 'tr').map((i) => i.url)]]);
  }
  for (const key of Object.keys(media)) {
    const img = `/gorseller/projeler/${key}-1600.webp`;
    if (!fs.existsSync(`public${img}`)) continue;
    for (const path of [`/projeler/${key}`, `/en/projects/${key}`]) pages.push([path, [img, ...og(path)]]);
  }
  for (const path of ['/', '/en', '/araclar', '/en/tools', '/yazilar', '/en/posts', '/rehber', '/en/guide', '/sozluk', '/en/glossary', '/sablonlar', '/en/templates', '/yapi-maliyeti', '/en/building-cost', '/insaat-maliyet-endeksi', '/en/construction-cost-index']) {
    const imgs = path === '/' || path === '/en' ? ['/og.png', ...Object.keys(media).map((k) => `/gorseller/projeler/${k}-1600.webp`)] : og(path);
    if (imgs.length) pages.push([path, imgs]);
  }
  for (const t of SABLONLAR) {
    const ad = t.file.replace('.xlsx', ''), img = `/sablonlar/onizleme/${ad}.webp`;
    if (fs.existsSync(`public${img}`)) for (const path of [`/sablonlar/${ad}`, `/en/templates/${SABLON_EN[ad]}`]) pages.push([path, [img]]);
  }
  for (const id of Object.keys(CIZIM)) pages.push([`/sozluk/${id}`, [`/sozluk/${id}.png`]]);
  const loc = (p: string) => PUBLIC_SITE + (p === '/' ? '/' : p.replace(/\/?$/, '/'));
  const xml = ['<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...pages.filter(([, i]) => i.length).map(([p, imgs]) => `<url><loc>${esc(loc(p))}</loc>${[...new Set(imgs)].map((i) => `<image:image><image:loc>${esc(PUBLIC_SITE + i)}</image:loc></image:image>`).join('')}</url>`),
    '</urlset>', ''].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
