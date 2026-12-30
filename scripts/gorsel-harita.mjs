// Görsel site haritası (dist/sitemap-images.xml): derlenmiş her sayfada gerçekten görünen görseller o sayfanın
// adresi altında listelenir; 7 dilin her biri kendi görsel dosyalarıyla girer. npm run build sonunda çalışır.
import fs from 'node:fs';
import path from 'node:path';
const KOK = 'dist';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const sayfalar = [];
for (const f of fs.globSync('**/index.html', { cwd: KOK }).sort()) {
  const html = fs.readFileSync(path.join(KOK, f), 'utf8');
  if (/^(cv|og)[\\/]/.test(f) || /<meta http-equiv="refresh"|<meta name="robots" content="[^"]*noindex/i.test(html)) continue;
  const loc = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (loc) sayfalar.push({ loc, html, og: html.match(/<meta property="og:image" content="([^"]+)"/)?.[1] });
}
// Paylaşım görseli birden çok sayfada kullanılıyorsa (bölüm görseli) yalnız ilk, yani bölümün kendi sayfasında listelenir
const sahibi = new Map();
// Malzeme grubu sayfası terimin çizimini ödünç alır: sona bırakılır
const grup = (s) => /yapi-malzemeleri|building-materials/.test(s.loc);
for (const s of [...sayfalar].sort((a, b) => grup(a) - grup(b) || a.loc.length - b.loc.length)) if (s.og && !sahibi.has(s.og)) sahibi.set(s.og, s.loc);
const site = new URL(sayfalar[0].loc).origin;
let toplam = 0;
const urls = sayfalar.flatMap(({ loc, html, og }) => {
  const a = html.indexOf('<main'), z = html.lastIndexOf('</main>');
  const govde = a < 0 ? '' : html.slice(a, z)
    .replace(/<span class="kk-g">[\s\S]*?<\/span>/g, '') // başka sayfaya götüren kartların küçük görselleri
    .replace(/<img class="pcf"[^>]*>/g, '');
  const l = new Set(sahibi.get(og) === loc ? [og] : []);
  for (const [, src] of govde.matchAll(/<img\b[^>]*?\ssrc="(\/[^"?]+)"/g)) {
    if (/^\/(logos|sozluk)\//.test(src)) continue; // üçüncü taraf logoları; sözlük çizimi PNG olarak og görselinde
    if (!fs.existsSync(KOK + decodeURI(src))) throw new Error(`görsel yok: ${src} (${loc})`);
    l.add(site + src);
  }
  toplam += l.size;
  return l.size ? [`<url><loc>${esc(loc)}</loc>${[...l].map((i) => `<image:image><image:loc>${esc(i)}</image:loc></image:image>`).join('')}</url>`] : [];
});
fs.writeFileSync(path.join(KOK, 'sitemap-images.xml'), ['<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">', ...urls, '</urlset>', ''].join('\n'));
console.log(`görsel site haritası: ${urls.length} sayfa, ${toplam} görsel`);
