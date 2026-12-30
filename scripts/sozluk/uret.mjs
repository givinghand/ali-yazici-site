// Sözlük çizimlerini üretir: public/sozluk/<terim>.svg (sayfa) ve .png (1200×630, paylaşım görseli).
// Çalıştırma: node scripts/sozluk/uret.mjs [terim …]   Tek dil: DIL=de node scripts/sozluk/uret.mjs [terim …]
// Öbür diller scripts/sozluk/dil/<dil>.txt içindedir: tr.txt ile aynı satır ve sıra, etiketler " ; " ile ayrılır. Çıktı public/sozluk/<dil>/.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { cizim, t, dilSec, eksik } from './kit.mjs';
const kok = new URL('../../', import.meta.url).pathname, DIL = process.env.DIL || 'tr', OUT = kok + 'public/sozluk/' + (DIL === 'tr' ? '' : DIL + '/'), AD = kok + 'src/data/sozluk-cizim.json';
fs.mkdirSync(OUT, { recursive: true });
const D = {}; for (const f of fs.readdirSync(new URL('.', import.meta.url)).filter((x) => /^[a-j]\.mjs$/.test(x)).sort()) Object.assign(D, Object.values(await import("./" + f))[0]);
const sec = process.argv.slice(2), ids = Object.keys(D).filter((x) => !sec.length || sec.includes(x));
const alt = {}; const isler = [];
if (DIL !== 'tr') {
  const oku = (l) => Object.fromEntries(fs.readFileSync(new URL(`dil/${l}.txt`, import.meta.url), 'utf8').trim().split('\n').map((x) => [x.slice(0, x.indexOf(':')), x.slice(x.indexOf(':') + 1).trim().split(' ; ')]));
  const a = oku('tr'), b = oku(DIL), S = {};
  for (const id in a) { if (a[id].length !== b[id]?.length) throw new Error(`${DIL}.txt ${id}: ${a[id].length} etiket yerine ${b[id]?.length}`); a[id].forEach((x, i) => { S[x] = b[id][i]; }); }
  dilSec(DIL, S);
  // Alternatif metin: başlık ve etiketler
  const A = {}; for (const id in b) { const e = b[id].map((x) => x.replaceAll('|', ' ')); A[id] = `${e.at(-1)}${e.length > 1 ? `: ${e.slice(0, -1).slice(0, 8).join(', ')}` : ''}`; }
  fs.mkdirSync(kok + 'src/data/cizim-alt', { recursive: true }); const F = `${kok}src/data/cizim-alt/${DIL}.json`;
  // Haftalık üretimin eklediği kayıtlar (bu dosyada çizimi olmayanlar) korunur
  fs.writeFileSync(F, JSON.stringify({ ...(fs.existsSync(F) ? JSON.parse(fs.readFileSync(F, 'utf8')) : {}), ...A }, null, 1) + '\n');
}
for (const id of Object.keys(D)) { const [ad, a, g] = D[id](); alt[id] = a; if (!ids.includes(id)) continue; fs.writeFileSync(`${OUT}${id}.svg`, cizim(ad, g)); isler.push([id, cizim(ad, g + t(852, 40, 'alikyazici.com', 'dim', 'e', 18, 600), 952.4, 500, -76.2, 0)]); }
if (eksik.size) console.log('eksik:', [...eksik].join(' ; '));
if (DIL === 'tr') fs.writeFileSync(AD, JSON.stringify({ ...JSON.parse(fs.readFileSync(AD, 'utf8')), ...alt }, null, 1) + '\n');
if (!process.env.PNGSIZ) {
  const { chromium } = createRequire(import.meta.url)('playwright');
  const b = await chromium.launch(), s = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [id, svg] of isler) { await s.setContent(`<style>*{margin:0}svg{display:block;width:1200px;height:630px}</style>${svg}`); 
    // Denetim: çerçeveden taşan ya da birbirine binen yazı
    for (const m of await s.evaluate(() => { const T = [...document.querySelectorAll('text')].filter((x) => x.textContent !== 'alikyazici.com').map((x) => ({ s: x.textContent, b: x.getBBox() })), o = []; T.forEach((a, i) => { if (a.b.x < 3 || a.b.x + a.b.width > 797 || a.b.y + a.b.height > 499) o.push('taşma: ' + a.s); T.slice(i + 1).forEach((c) => { const w = Math.min(a.b.x + a.b.width, c.b.x + c.b.width) - Math.max(a.b.x, c.b.x), h = Math.min(a.b.y + a.b.height, c.b.y + c.b.height) - Math.max(a.b.y, c.b.y); if (w > 3 && h > 7) o.push(`çakışma: ${a.s} / ${c.s}`); }); }); return o; })) console.log(id, m);
    await s.screenshot({ path: `${OUT}${id}.png` }); }
  await b.close();
  // 128 renge indirme: dosya boyutu yaklaşık beşte bire iner
  execFileSync('python3', ['-c', `import sys\nfrom PIL import Image\nfor f in sys.argv[1:]:\n    Image.open(f).convert('RGB').quantize(128, dither=Image.Dither.NONE).save(f, optimize=True)`, ...isler.map(([id]) => `${OUT}${id}.png`)]);
}
console.log(`${isler.length} çizim`);
