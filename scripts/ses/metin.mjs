// Derlenmiş sitedeki (dist) her dinlenebilir sayfanın okunacak metnini çıkarır: oynatıcının kendi işlevi kullanılır.
// Kullanım: node scripts/ses/metin.mjs çıktı.json   (Chrome gerekir; CHROME_PATH ile yol verilebilir)
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const KOK = 'dist', TUR = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html; charset=utf-8', '.json': 'application/json' };
const sunucu = http.createServer((q, r) => {
  let p = path.join(KOK, decodeURIComponent(q.url.split('?')[0]));
  try { if (fs.statSync(p).isDirectory()) p = path.join(p, 'index.html'); const veri = fs.readFileSync(p); r.writeHead(200, { 'content-type': TUR[path.extname(p)] || 'application/octet-stream' }); r.end(veri); }
  catch { r.writeHead(404); r.end(); }
}).listen(0);
const sayfalar = fs.readdirSync(KOK, { recursive: true }).filter((f) => f.endsWith('index.html') && fs.readFileSync(path.join(KOK, f), 'utf8').includes('data-listen '))
  .map((f) => path.dirname(f).split(path.sep).join('/')).sort();
const tarayici = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
const baglam = await tarayici.newContext();
await baglam.route((u) => u.hostname !== 'localhost', (r) => r.abort());
const sonuc = [], kuyruk = [...sayfalar];
await Promise.all([1, 2, 3, 4].map(async () => {
  const s = await baglam.newPage();
  for (let yol; (yol = kuyruk.shift()) !== undefined;) {
    await s.goto(`http://localhost:${sunucu.address().port}/${yol}/`, { waitUntil: 'domcontentloaded' });
    await s.waitForFunction(() => document.querySelector('[data-listen]')?.ayMetin, null, { timeout: 30000 });
    const { dil, b } = await s.evaluate(() => ({ dil: document.documentElement.lang.slice(0, 2), b: document.querySelector('[data-listen]').ayMetin() }));
    sonuc.push({ yol, dil, b });
  }
}));
sonuc.sort((a, b) => a.yol.localeCompare(b.yol));
fs.writeFileSync(process.argv[2], JSON.stringify(sonuc));
console.log(sonuc.length, 'sayfa,', sonuc.reduce((n, p) => n + p.b.reduce((m, x) => m + x.t.length, 0), 0), 'karakter');
await tarayici.close();
sunucu.close();
