// Araç sayfalarındaki tarayıcı metinlerinin listesi: src/data/i18n/istemci.json (araç → İngilizce metinler).
// Sozcuk.astro yalnız bu metinlerin çevirisini sayfaya koyar. Araç betiği değişince: node scripts/sozcuk.mjs
// Eksik çevirileri görmek için: node scripts/sozcuk.mjs --eksik
import fs from 'node:fs';
import { parse } from '@babel/parser';
const kok = new URL('../', import.meta.url).pathname, oku = (f) => fs.readFileSync(kok + f, 'utf8');
const ORTAK = ['src/scripts/xlsx.ts', 'src/scripts/tutar.ts'];
export const SAYFA = {
  'asrs-anahtar-teslim': ['src/components/AsrsTool.astro', 'src/scripts/asrs-sure.ts', 'src/scripts/depo3b.ts', 'src/lib/asrs-motor.js', 'src/lib/asrs-sure.js', 'src/data/asrs-kabuller.js', ...ORTAK],
  'fiyat-farki': ['src/components/FiyatFarki.astro', ...ORTAK],
  'kaba-yapi-maliyet': ['src/components/KabaYapi.astro', ...ORTAK],
  'yapi-yaklasik-maliyet': ['src/components/YapiMaliyet.astro', 'src/data/yapi-maliyet.ts'],
  'yapi-denetim-bedeli': ['src/components/YapiDenetim.astro'],
};
const SAYI = /\d[\d,]*(?:\.\d+)?/g, maske = (s) => { let i = 0; return s.replace(SAYI, () => `{${i++}}`); };
const TR = /[çğışöüÇĞİŞÖÜ]/;
function topla(f) {
  let s = oku(f); if (f.endsWith('.astro')) { const i = s.indexOf('\n<script>'); s = s.slice(i + 9, s.indexOf('</script>', i)); }
  const hepsi = new Set(), cagri = new Set();
  const cumle = (n) => n.quasis.reduce((t, q, i) => (i ? `${t}{${i - 1}}${q.value.cooked}` : q.value.cooked), '');
  const gez = (n, ic) => {
    if (!n || typeof n.type !== 'string') return;
    if (n.type === 'StringLiteral') { hepsi.add(n.value); if (ic) cagri.add(n.value); }
    if (n.type === 'TaggedTemplateExpression' && (n.tag.name === 'E' || n.tag.name === 'Ce')) { const k = cumle(n.quasi); hepsi.add(k); cagri.add(k); for (const x of n.quasi.expressions) gez(x, true); return; }
    if (n.type === 'TemplateLiteral') {
      const k = n.quasis.map((q) => q.value.cooked).join('7'); hepsi.add(maske(k)); if (ic) cagri.add(maske(k));
      if (n.expressions.length === 0) hepsi.add(k);
    }
    if (n.type === 'CallExpression' && n.callee.name === 'Tr') { gez(n.arguments[0], false); gez(n.arguments[1], true); return; }
    if (n.type === 'ObjectProperty' && ['en', 'aen', 'fe', 'note'].includes(n.key.name ?? n.key.value)) { gez(n.value, true); return; }
    // Karşılaştırma ve arama anahtarları çeviri değildir
    if (n.type === 'BinaryExpression' && /^(===|!==)$/.test(n.operator)) return;
    if (n.type === 'MemberExpression') { gez(n.object, false); if (n.computed) gez(n.property, false); return; }
    if (n.type === 'CallExpression') { gez(n.callee, ic); n.arguments.forEach((a) => gez(a, false)); return; }
    for (const k in n) { if (k === 'loc' || k === 'key' || /Comments$/.test(k)) continue; const v = n[k]; (Array.isArray(v) ? v : [v]).forEach((x) => x && typeof x === 'object' && gez(x, ic)); }
  };
  gez(parse(s, { sourceType: 'module', plugins: ['typescript'] }).program, false);
  return { hepsi, cagri };
}
// Motorun çalışınca kurduğu metinler (birleştirilmiş açıklamalar) dosyada düz yazı olarak geçmez
async function motor() {
  const m = await import('../src/lib/asrs-motor.js'), r = new Set(), g = new Set();
  const gez = (x) => { if (typeof x === 'string') r.add(x); else if (x && typeof x === 'object' && !g.has(x)) { g.add(x); Object.values(x).forEach(gez); } };
  Object.values(m).forEach(gez);
  return r;
}
export async function liste() {
  const ui = JSON.parse(oku('src/data/i18n/de.json')).ui, out = {}, eksik = new Set();
  for (const [s, fs_] of Object.entries(SAYFA)) {
    const k = new Set(['{0}%', 'TRY {0}']);
    for (const f of fs_) { const { hepsi, cagri } = topla(f); hepsi.forEach((x) => x in ui && k.add(x)); cagri.forEach((x) => { if (/[A-Za-z]/.test(x) && !TR.test(x) && !(x in ui) && !(maske(x) in ui)) eksik.add(x); if (maske(x) in ui) k.add(maske(x)); }); }
    if (s === 'asrs-anahtar-teslim') (await motor()).forEach((x) => { if (x in ui) k.add(x); });
    out[s] = [...k].sort();
  }
  return { out, eksik };
}
if (process.argv[1] === new URL(import.meta.url).pathname) {
  const { out, eksik } = await liste();
  if (process.argv.includes('--supheli')) { // Tr'ye dizi ya da değişkenle giden, sözlükte olmayan İngilizce metinler
    const ui = JSON.parse(oku('src/data/i18n/de.json')).ui;
    for (const [s, f] of Object.entries(SAYFA)) for (const x of f) topla(x).hepsi.forEach((m) => { if (/[A-Za-z]{3}/.test(m) && !TR.test(m) && !(m in ui) && !(maske(m) in ui) && !/^[#.<a-z0-9-]+$|[<>=;]|^M\d/.test(m)) console.log(s, '|', m); });
  } else if (process.argv.includes('--eksik')) console.log([...eksik].join('\n'));
  else { fs.writeFileSync(kok + 'src/data/i18n/istemci.json', JSON.stringify(out, null, 0) + '\n'); console.log(Object.entries(out).map(([k, v]) => `${k}: ${v.length}`).join(', '), '· eksik', eksik.size); }
}
