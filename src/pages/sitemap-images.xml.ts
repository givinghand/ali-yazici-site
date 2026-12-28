import { getCollection } from 'astro:content';
import { PUBLIC_SITE } from '../data/site';
import { adi } from '../lib/yazi';
import { postImageList } from '../data/post-images';
import { ogKey } from '../data/og';
import { SABLONLAR, sablonDosya } from '../data/sablonlar';
import { SABLON_EN } from '../data/adresler';
import CIZIM from '../data/sozluk-cizim.json';
import { cizimVar, cizimYol } from '../lib/cizim';
import { alternates, href, type Lang } from '../i18n';
import media from '../data/media.json';
import fs from 'node:fs';

// Görsel site haritası: yazı fotoğrafları, proje görselleri ve sayfa paylaşım görselleri hangi sayfada görünüyorsa o sayfanın altında listelenir.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const og = (path: string) => { const p = `/og/${ogKey(path)}.png`; return fs.existsSync(`public${p}`) ? [p] : []; };

export async function GET() {
  const pages: [string, string[]][] = [];
  const posts = await getCollection('yazilar', (p) => !p.data.draft);
  for (const p of posts) {
    const slug = adi(p.id), dil = (p.id === slug ? 'tr' : p.id.slice(0, 2)) as Lang;
    const path = href(`/yazilar/${slug}`, dil);
    pages.push([path, [...og(path), ...postImageList(p.id, dil).map((i) => i.url)]]);
  }
  for (const key of Object.keys(media)) {
    const img = `/gorseller/projeler/${key}-1600.webp`;
    if (!fs.existsSync(`public${img}`)) continue;
    for (const path of [`/projeler/${key}`, `/en/projects/${key}`]) pages.push([path, [img, ...og(path)]]);
  }
  for (const path of ['/', '/en', '/araclar', '/en/tools', '/yazilar', '/en/posts', '/danismanlik', '/en/consulting', '/sozluk', '/en/glossary', '/sablonlar', '/en/templates', '/yapi-maliyeti', '/en/building-cost', '/insaat-maliyet-endeksi', '/en/construction-cost-index']) {
    const imgs = path === '/' || path === '/en' ? ['/og.png', ...Object.keys(media).map((k) => `/gorseller/projeler/${k}-1600.webp`)] : og(path);
    if (imgs.length) pages.push([path, imgs]);
  }
  for (const t of SABLONLAR) {
    const ad = t.file.replace('.xlsx', '');
    for (const [path, dil] of [[`/sablonlar/${ad}`, 'tr'], [`/en/templates/${SABLON_EN[ad]}`, 'en']] as [string, Lang][]) { const img = `${sablonDosya(t, dil).gorsel}.webp`; if (fs.existsSync(`public${img}`)) pages.push([path, [img]]); }
  }
  for (const id of Object.keys(CIZIM)) for (const [d, yol] of Object.entries(alternates(`/sozluk/${id}`, 'tr'))) if (cizimVar(id, d as Lang)) pages.push([yol, [`${cizimYol(id, d as Lang)}.png`]]);
  const loc = (p: string) => PUBLIC_SITE + (p === '/' ? '/' : p.replace(/\/?$/, '/'));
  const xml = ['<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...pages.filter(([, i]) => i.length).map(([p, imgs]) => `<url><loc>${esc(loc(p))}</loc>${[...new Set(imgs)].map((i) => `<image:image><image:loc>${esc(PUBLIC_SITE + i)}</image:loc></image:image>`).join('')}</url>`),
    '</urlset>', ''].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
