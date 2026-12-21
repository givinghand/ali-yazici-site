// GitHub Pages proje sitesi (kullanici.github.io/<repo>/) alt dizinde yayınlanır.
// Kaynakta bağlantılar "/projeler" gibi köke göre yazılı; bu betik derlemeden sonra
// dist içindeki HTML/XML dosyalarında bu bağlantılara taban yolu (BASE_PATH) ekler.
// Kendi alan adınızda (taban yolu "/") hiçbir şey yapmaz.
import fs from 'node:fs/promises';
import path from 'node:path';

const base = (process.env.BASE_PATH || '/').replace(/\/+$/, '');
if (!base) { console.log('base-path: kök dizin, değişiklik yok'); process.exit(0); }
const dist = new URL('../dist/', import.meta.url).pathname;
const esc = base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// href="/x" src="/x" action="/x" (// ile başlayan veya zaten taban yolu içerenler hariç)
const re = new RegExp(`(\\s(?:href|src|action|poster|data-href)=["'])/(?!/)(?!${esc.slice(1)}(?:/|["']))`, 'g');

async function* walk(d) {
  for (const e of await fs.readdir(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/\.(html|xml)$/.test(e.name)) yield p;
  }
}
let n = 0;
for await (const f of walk(dist)) {
  const s = await fs.readFile(f, 'utf8');
  // srcset="/a.webp 800w, /b.webp 1600w": her adrese taban yolu eklenir
  const t = s.replace(re, `$1${base}/`).replace(/(\ssrcset=["'])([^"']+)/g, (_, a, v) => a + v.replace(new RegExp(`(^|,\\s*)/(?!/)(?!${esc.slice(1)}/)`, 'g'), `$1${base}/`));
  if (t !== s) { await fs.writeFile(f, t); n++; }
}
console.log(`base-path: ${base} → ${n} dosya güncellendi`);
