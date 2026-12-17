// Yapım işleri fiyat farkı endeksleri: TÜİK Yİ-ÜFE alt sektör endeksleri (2003=100), TÜFE genel ve brüt asgari ücret.
// Kaynak: hakedis.org'un TÜİK tablolarından derlediği aylık tablo (anahtar gerektirmez).
// Çıktı: public/data/endeks.json → { guncelleme, kaynak, url, kodlar: { "<kod>": { ad, seri: { "YYYY-MM": değer } } } }
// Kaynak hata verirse önceki dosya korunur; uydurma veri yazılmaz.
import fs from 'node:fs/promises';

const OUT = new URL('../public/data/endeks.json', import.meta.url);
const URL_ = 'https://www.hakedis.org/endeksler/yapim-isleri-fiyat-farki-endeksleri-kasim-2013-sonrasi';
// Esaslar md. 5: Ç → 23.x, D → 24.x, Y → 19.x, K → 16.x, M → 28.x; G → genel; İ → TÜFE genel. Asgari ücret ayrıca tutulur.
const KEEP = /^(Yİ-ÜFE|İ|I|16(\.\d+)?|19(\.\d+)?|23(\.\d+)?|24(\.\d+)?|28(\.\d+)?)$/;

const html = await (await fetch(URL_, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; site-endeks-bot/1.0)' }, signal: AbortSignal.timeout(40000) })).text();
const ent = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#8211;/g, '–').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
const kodlar = {};
// Her yıl tablosu "<h*>YYYY Yılı Fiyat Farkı Endeks Katsayıları</h*>" başlığından sonra gelir
const parcalar = html.split(/<h[2-6][^>]*>\s*(\d{4}) Yılı Fiyat Farkı Endeks Katsayıları\s*<\/h[2-6]>/);
for (let i = 1; i < parcalar.length; i += 2) {
  const yil = parcalar[i], govde = parcalar[i + 1].split(/<\/table>/)[0];
  for (const tr of govde.match(/<tr[\s\S]*?<\/tr>/g) || []) {
    const c = [...tr.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/g)].map((m) => ent(m[1]));
    if (c.length < 14 || !KEEP.test(c[0])) continue;
    let kod = c[0];
    if (kod === 'I') { if (!/2003=100/.test(c[1]) && !/Genel"?$/.test(c[1])) continue; kod = 'TUFE'; if (kodlar.TUFE?.seri[`${yil}-01`] !== undefined) continue; }
    if (kod === 'İ') kod = 'ASGARI';
    if (kod === 'Yİ-ÜFE') kod = 'GENEL';
    const ad = kod === 'TUFE' ? 'TÜFE genel (2003=100)' : kod === 'ASGARI' ? 'Brüt asgari ücret (TL/ay)' : kod === 'GENEL' ? 'Yİ-ÜFE genel' : c[1];
    const k = (kodlar[kod] ||= { ad, seri: {} });
    for (let m = 0; m < 12; m++) {
      const v = parseFloat(c[2 + m].replace(/\./g, '').replace(',', '.'));
      if (Number.isFinite(v) && v > 0 && k.seri[`${yil}-${String(m + 1).padStart(2, '0')}`] === undefined) k.seri[`${yil}-${String(m + 1).padStart(2, '0')}`] = v;
    }
  }
}
for (const k of Object.values(kodlar)) k.seri = Object.fromEntries(Object.entries(k.seri).sort());
const n = Object.keys(kodlar).length, son = Object.keys(kodlar.GENEL?.seri || {}).at(-1);
if (n < 10 || !son) { console.error(`Endeks tablosu okunamadı (${n} kod)`); process.exit(1); }
await fs.mkdir(new URL('.', OUT), { recursive: true });
await fs.writeFile(OUT, JSON.stringify({ guncelleme: new Date().toISOString(), kaynak: 'TÜİK Yİ-ÜFE alt sektör endeksleri (2003=100), TÜFE ve asgari ücret — hakedis.org derlemesi', url: URL_, kodlar }) + '\n');
console.log(`endeks.json: ${n} kod, son ay ${son}`);
