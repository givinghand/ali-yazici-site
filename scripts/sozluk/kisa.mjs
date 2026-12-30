// Kısa sözlük maddeleri (7 dil) ve "bu çizimde geçen terimler" listesi → src/data/terim-kisa.json
// Kaynak: scripts/sozluk/kisa/*.txt. Madde: "@kimlik konu/alt[,konu/alt] ingilizce-adres", altında "dil|ad|tanım|sahada".
// Çizim listesi: cizim-terim.txt, "çizim: terim terim". Çalıştırma: node scripts/sozluk/kisa.mjs
import fs from 'node:fs';
const KLASOR = new URL('kisa/', import.meta.url), DIL = ['tr', 'en', 'de', 'fr', 'es', 'ar', 'ru'];
const cizim = Object.fromEntries(fs.readFileSync(new URL('cizim-terim.txt', KLASOR), 'utf8').trim().split('\n').map((x) => { const [c, l] = x.split(':'); return [c, l.trim().split(/\s+/).filter(Boolean)]; }));
// Yalnız yazı şemalarında geçen terimlerin sayfasında gösterilen en yakın çizim
const YEDEK = { wcs: 'asrs', plc: 'asrs', konveyor: 'stacker-crane', ncr: 'yaptirim-merdiveni', fesih: 'yaptirim-merdiveni', ikame: 'yaptirim-merdiveni', 'alt-taseron': 'taseron' };
const terimler = [];
for (const f of fs.readdirSync(KLASOR).filter((x) => /^\d+\.txt$/.test(x)).sort()) {
  for (const blok of fs.readFileSync(new URL(f, KLASOR), 'utf8').trim().split(/^@/m).filter(Boolean)) {
    const [bas, ...satir] = blok.trim().split('\n');
    const [id, konu, en] = bas.split(' ');
    const dil = Object.fromEntries(satir.map((s) => { const [d, ...p] = s.split('|'); if (p.length !== 3) throw new Error(`${id} ${d}: ${p.length} alan`); return [d, p]; }));
    if (DIL.some((d) => !dil[d])) throw new Error(`${id}: eksik dil`);
    // Maddenin çizimi: adının geçtiği ilk çizim (yazı şemaları sayılmaz)
    const ciz = Object.keys(cizim).find((c) => !c.includes('/') && cizim[c].includes(id)) || YEDEK[id];
    if (!ciz) throw new Error(`${id}: hiçbir çizimde geçmiyor`);
    terimler.push({ id, konu: konu.split(','), en, ciz, dil });
  }
}
fs.writeFileSync(new URL('../../src/data/terim-kisa.json', import.meta.url), `{"terimler":[\n${terimler.map((t) => JSON.stringify(t)).join(',\n')}\n],\n"cizim":${JSON.stringify(cizim)}}\n`);
console.log(`${terimler.length} madde, ${Object.keys(cizim).length} çizim`);
