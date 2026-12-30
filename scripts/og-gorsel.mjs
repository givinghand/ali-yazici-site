// dist/ klasörünü yerel olarak sunar; ana sayfadan og.png, /og/ sayfalarından paylaşım görselleri üretir (Hakkımda görselleri public/og/*about.png, hakkimda.png ayrıdır).
// Kullanım: npm run og   (çıktılar public/ altına yazılır; ardından tekrar build alın)
//           node scripts/og-gorsel.mjs eksik   (yalnız henüz olmayan görseller; haftalık içerik üretimi bunu kullanır)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const root = path.resolve('dist');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.xml': 'application/xml' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let f = path.join(root, p);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f) && fs.existsSync(f + '.html')) f += '.html';
  if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(4399, r));
const base = 'http://localhost:4399';

const browser = await chromium.launch(process.env.CI ? { channel: 'chrome' } : {});
// Paylaşım görseli: animasyon tamamlandıktan sonra kahraman alanı
const og = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
if (process.argv[2] !== 'eksik') {
  await og.goto(`${base}/`, { waitUntil: 'networkidle' });
  await og.waitForTimeout(15000); // yapı tamamlanmış, pencereler yanarken
  await og.screenshot({ path: 'public/og.png', clip: { x: 0, y: 0, width: 1200, height: 630 } });
  console.log('og.png');
}
// Danışmanlık sayfasının ek dillerdeki görseli de sayfanın kendi ekranıdır
const eksik = process.argv[2] === 'eksik';
for (const d of ['de', 'fr', 'es', 'ar', 'ru']) {
  if (eksik && fs.existsSync(`public/og/${d}-consulting.png`)) continue;
  await og.goto(`${base}/${d}/consulting/`, { waitUntil: 'networkidle' });
  await og.waitForTimeout(4000);
  await og.screenshot({ path: `public/og/${d}-consulting.png` });
}
// Sayfa bazlı görseller: dist/og/<ad>/ -> public/og/<ad>.png
fs.mkdirSync('public/og', { recursive: true });
const keys = fs.existsSync('dist/og') ? fs.readdirSync('dist/og').filter((k) => fs.existsSync(`dist/og/${k}/index.html`)) : [];
for (const k of keys) {
  if (eksik && fs.existsSync(`public/og/${k}.png`)) continue;
  await og.goto(`${base}/og/${k}/`, { waitUntil: 'networkidle' });
  await og.evaluate(() => document.fonts.ready);
  await og.screenshot({ path: `public/og/${k}.png`, clip: { x: 0, y: 0, width: 1200, height: 630 } });
}
console.log('og/', keys.length, 'görsel');
await browser.close();
server.close();
