// Arapça sayfalar sağdan sola okunur: bağlantı sonundaki "→" sola, baştaki "←" (önceki) sağa çevrilir.
import fs from 'node:fs';
const dist = new URL('../dist/ar/', import.meta.url).pathname;
let n = 0;
for (const f of fs.readdirSync(dist, { recursive: true })) {
  if (!f.endsWith('.html')) continue;
  const s = fs.readFileSync(dist + f, 'utf8');
  const t = s.replace(/ →(?=<\/(?:a|small|span|b)>)/g, ' \u0001').replace(/>← (?=[^<])/g, '>→ ').replace(/\u0001/g, '←');
  if (t !== s) { fs.writeFileSync(dist + f, t); n++; }
}
console.log(`ok yönü: ${n} Arapça sayfa`);
