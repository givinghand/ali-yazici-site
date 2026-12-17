// dist/ klasörünü yerel olarak sunar; CV sayfalarından PDF, ana sayfadan og.png üretir.
// Kullanım: npm run cv   (çıktılar public/ altına yazılır; ardından tekrar build alın)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { chromium } from 'playwright';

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
fs.mkdirSync('public/cv', { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
for (const [lang, file] of [['tr', 'Ali_Yazici_CV_TR.pdf'], ['en', 'Ali_Yazici_CV_EN.pdf']]) {
  await page.goto(`${base}/cv/${lang}/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: `public/cv/${file}`, format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true, outline: true,
  });
  // ATS ve arama için PDF bilgileri (başlık, yazar, konu, anahtar kelimeler)
  const r = spawnSync('python3', ['-I', 'scripts/pdf-meta.py', `public/cv/${file}`, lang], { stdio: 'inherit' });
  if (r.status) console.warn('PDF bilgileri yazılamadı (pypdf kurulu mu?)');
  console.log('PDF:', file);
}
// Paylaşım görseli: animasyon tamamlandıktan sonra kahraman alanı
const og = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await og.goto(`${base}/`, { waitUntil: 'networkidle' });
await og.waitForTimeout(11000);
await og.screenshot({ path: 'public/og.png', clip: { x: 0, y: 0, width: 1200, height: 630 } });
console.log('og.png');
// Sayfa bazlı görseller: dist/og/<ad>/ -> public/og/<ad>.png
fs.mkdirSync('public/og', { recursive: true });
const keys = fs.existsSync('dist/og') ? fs.readdirSync('dist/og').filter((k) => fs.existsSync(`dist/og/${k}/index.html`)) : [];
for (const k of keys) {
  await og.goto(`${base}/og/${k}/`, { waitUntil: 'networkidle' });
  await og.evaluate(() => document.fonts.ready);
  await og.screenshot({ path: `public/og/${k}.png`, clip: { x: 0, y: 0, width: 1200, height: 630 } });
}
console.log('og/', keys.length, 'görsel');
await browser.close();
server.close();
