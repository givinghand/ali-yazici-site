// Derleme sonrası denetim: tek H1, başlık/açıklama, canonical, karşılıklı hreflang, kırık iç bağlantı ve çapa, site haritası kapsamı.
// npm run build sonunda çalışır; hata varsa derleme durur ve site yayınlanmaz.
import fs from 'node:fs';
import path from 'node:path';
const kok = 'dist', hatalar = [];
const dosyalar = fs.readdirSync(kok, { recursive: true }).map(String).filter((f) => f.endsWith('.html'));
const S = new Map();
for (const f of dosyalar) {
  const h = fs.readFileSync(path.join(kok, f), 'utf8');
  const yol = '/' + f.replace(/\\/g, '/').replace(/index\.html$/, '');
  S.set(yol, { h, noindex: /<meta name="robots" content="[^"]*noindex/.test(h), yonlen: /http-equiv="refresh"/.test(h), canonical: h.match(/<link rel="canonical" href="([^"]+)"/)?.[1], alt: Object.fromEntries([...h.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]])), ids: new Set([...h.matchAll(/\sid="?([^"\s>]+)/g)].map((m) => m[1])) });
}
const site = new URL(S.get('/').canonical), taban = site.pathname.replace(/\/$/, '');
const yolu = (u) => { const p = new URL(u, site).pathname; return decodeURIComponent(p.startsWith(taban) ? p.slice(taban.length) : p); };
const varMi = (p) => S.has(p) || S.has(p + '/') || fs.existsSync(path.join(kok, p));
const harita = new Set(fs.readdirSync(kok).filter((f) => /^sitemap-\d+\.xml$/.test(f)).flatMap((f) => [...fs.readFileSync(path.join(kok, f), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => yolu(m[1]))));
const basliklar = new Map();
for (const [yol, s] of S) {
  const hata = (m) => hatalar.push(`${yol}: ${m}`);
  if (s.yonlen) { if (s.noindex) hata('yönlendirme sayfasında noindex olmaz'); if (!s.canonical || !S.has(yolu(s.canonical)) || S.get(yolu(s.canonical)).yonlen) hata(`yönlendirme hedefi geçersiz: ${s.canonical}`); continue; }
  const govde = s.h.replace(/<(script|style|template)[\s\S]*?<\/\1>/g, '');
  for (const m of govde.matchAll(/<a\b[^>]*?\shref=(?:"([^"]*)"|([^\s>]+))/g)) {
    const u = (m[1] ?? m[2]).replace(/&amp;/g, '&');
    if (/^(mailto|tel|https?|data|javascript):/.test(u) && !u.startsWith(site.origin)) continue;
    const t = new URL(u, site.origin + taban + yol), p = yolu(t.href);
    if (t.search) hata(`parametreli bağlantı (tarama israfı, #?… kullanın) ${u}`);
    if (!varMi(p)) hata(`kırık bağlantı ${u}`);
    else if (t.hash.length > 1 && !t.hash.startsWith('#?')) { const x = S.get(p) || S.get(p + '/'); if (x && !x.yonlen && !x.ids.has(decodeURIComponent(t.hash.slice(1)))) hata(`olmayan çapa ${u}`); }
  }
  if (s.noindex || yol.startsWith('/og/') || yol.startsWith('/cv/') || yol === '/404.html') continue;
  const h1 = (govde.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) hata(`${h1} adet H1`);
  const ad = s.h.match(/<title>([^<]+)/)?.[1];
  if (!ad) hata('başlık yok'); else if (basliklar.has(ad)) hata(`başlık ${basliklar.get(ad)} ile aynı`); else basliklar.set(ad, yol);
  if (!/<meta name="description" content="[^"]{40,}/.test(s.h)) hata('açıklama yok ya da çok kısa');
  if (!s.canonical || yolu(s.canonical) !== yol) hata(`canonical ${s.canonical}`);
  for (const [dil, u] of Object.entries(s.alt)) {
    const o = S.get(yolu(u));
    if (!o) hata(`hreflang ${dil} yok: ${u}`);
    else if (!Object.values(o.alt).includes(s.canonical)) hata(`hreflang ${dil} karşılıksız: ${u}`);
  }
  if (!harita.has(yol)) hata('site haritasında yok');
  for (const m of s.h.matchAll(/"(date(?:Modified|Published|Created))":"([^"]*)"/g)) if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:Z|[+-]\d\d:\d\d)$/.test(m[2])) hata(`${m[1]} saat dilimli tarih değil: ${m[2]}`);
}
for (const p of harita) if (!S.has(p) || S.get(p).noindex || S.get(p).yonlen) hatalar.push(`site haritasında geçersiz adres: ${p}`);
if (hatalar.length) { console.error(`denetim: ${hatalar.length} hata\n` + hatalar.slice(0, 60).join('\n')); process.exit(1); }
console.log(`denetim: ${S.size} sayfa temiz, site haritasında ${harita.size} adres`);
