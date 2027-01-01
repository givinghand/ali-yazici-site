// Site içi arama dizini: derlenmiş sayfalardan üretilir, yeni içerik kendiliğinden girer.
// dist/data/ara/<dil>.json        → [adres, başlık, tür, [[bölüm kimliği, ara başlık], …]]
// dist/data/ara/<dil>-metin.json  → aynı sırayla her sayfanın bölüm metinleri (ilki giriş)
import fs from 'node:fs';
import path from 'node:path';

const KOK = 'dist';
const DIL = ['en', 'de', 'fr', 'es', 'ar', 'ru'];
const TUR = { yazilar: 1, posts: 1, mevzuat: 1, codes: 1, sozluk: 2, glossary: 2, araclar: 3, tools: 3, sablonlar: 4, templates: 4, yayinlar: 5, publications: 5, projeler: 6, projects: 6 };
// Liste sayfaları başka sayfaların başlık ve özetlerini tekrarlar: yalnız kendi adlarıyla aranır
const LISTE = /^\/((en|de|fr|es|ar|ru)\/)?((yazilar|posts|sozluk|glossary|araclar|tools|yayinlar|publications|sablonlar|templates|gundem|news|mevzuat|codes)\/|sozluk\/yapi-malzemeleri\/|glossary\/building-materials\/|(yazilar\/konu|posts\/topic|sozluk\/konu|glossary\/topic)\/.*)?$/;
const VARLIK = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const metin = (s) => s
  .replace(/<\/?(?:a|b|i|em|strong|span|small|sup|sub|mark|abbr|bdi|code|u)\b[^>]*>/g, '')
  .replace(/<[^>]*>/g, ' ')
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&([a-z]+);/g, (m, k) => VARLIK[k] ?? m)
  .replace(/\u00ad/g, '').replace(/\s+/g, ' ').trim();
// Aranacak metin olmayan parçalar
const AT = [/<(script|style|svg|canvas|button|select|template|nav)\b[\s\S]*?<\/\1>/g, /<div class="tblock[\s\S]*?<\/div><\/div>/g, /<a class="scroll-cue[\s\S]*?<\/a>/g, /<!--[\s\S]*?-->/g];

const sayfalar = Object.fromEntries(['tr', ...DIL].map((d) => [d, []]));
for (const f of fs.globSync('**/index.html', { cwd: KOK }).sort()) {
  const url = '/' + f.split(path.sep).join('/').replace(/index\.html$/, '');
  if (/^\/(cv|og)\//.test(url)) continue;
  const html = fs.readFileSync(path.join(KOK, f), 'utf8');
  if (/<meta http-equiv="refresh"|<meta name="robots" content="[^"]*noindex/i.test(html)) continue;
  const a = html.indexOf('<main'), z = html.lastIndexOf('</main>');
  if (a < 0 || z < 0) continue;
  let m = html.slice(a, z);
  for (const r of AT) m = m.replace(r, ' ');
  const h1 = m.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/);
  const baslik = metin(h1 ? h1[1] : (html.match(/<title>([\s\S]*?)<\/title>/)?.[1] || '').split(' — ')[0]);
  if (!baslik) continue;
  const parca = url.split('/').filter(Boolean);
  const dil = DIL.includes(parca[0]) ? parca.shift() : 'tr';
  const tur = parca.length > 1 ? TUR[parca[0]] || 0 : 0;
  const bas = [], govde = [];
  if (!LISTE.test(url)) {
    if (h1) m = m.replace(h1[0], ' ');
    const bol = m.split(/(<h[23]\b[^>]*>[\s\S]*?<\/h[23]>)/);
    govde.push(metin(bol[0]));
    for (let i = 1; i < bol.length; i += 2) {
      const ad = metin(bol[i]);
      if (!ad) { govde[govde.length - 1] += ' ' + metin(bol[i + 1]); continue; }
      bas.push([bol[i].match(/^<h[23]\b[^>]*?\sid="([^"]+)"/)?.[1] || '', ad]);
      govde.push(metin(bol[i + 1]));
    }
  }
  sayfalar[dil].push({ k: [url, baslik, tur, bas], govde });
}

fs.mkdirSync(path.join(KOK, 'data/ara'), { recursive: true });
for (const [d, l] of Object.entries(sayfalar)) {
  fs.writeFileSync(path.join(KOK, `data/ara/${d}.json`), JSON.stringify(l.map((x) => x.k)));
  fs.writeFileSync(path.join(KOK, `data/ara/${d}-metin.json`), JSON.stringify(l.map((x) => x.govde)));
}
console.log('arama dizini:', Object.entries(sayfalar).map(([d, l]) => `${d} ${l.length}`).join(', '));
