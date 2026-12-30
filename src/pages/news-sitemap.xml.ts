import { LANGS, href } from '../i18n';
import { yaziListe } from '../lib/yazi';
import { PUBLIC_SITE } from '../data/site';
import { semaTarih } from '../lib/tarih';
// Haber site haritası: yalnız son 48 saatte yayınlanan gündem yazıları, 7 dilde. Süresi dolan yazı bir sonraki derlemede listeden çıkar
// (Yayınla iş akışı günde 2 kez kendiliğinden derler). Liste boş olabilir.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export async function GET() {
  const sinir = Date.now() - 48 * 3600000, urls: string[] = [];
  for (const { code } of LANGS) {
    for (const p of await yaziListe(code)) {
      if (!p.data.tags.includes('gündem') || Date.parse(semaTarih(p.data.date)) < sinir) continue;
      const loc = PUBLIC_SITE + href(`/yazilar/${p.id.replace(/^[a-z]{2}\//, '')}`, code) + '/';
      urls.push(`<url><loc>${esc(loc)}</loc><news:news><news:publication><news:name>Ali K. Yazıcı</news:name><news:language>${code}</news:language></news:publication><news:publication_date>${semaTarih(p.data.date)}</news:publication_date><news:title>${esc(p.data.title)}</news:title></news:news></url>`);
    }
  }
  return new Response(['<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">', ...urls, '</urlset>', ''].join('\n'),
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
