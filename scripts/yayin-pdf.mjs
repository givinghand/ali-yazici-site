// Yayın sayfalarını A4 PDF olarak public/yayinlar/pdf/<ad>-<dil>.pdf dosyalarına basar.
// Kullanım: npm run build && npm run yayin-pdf (yalnız Türkçe için: npm run yayin-pdf -- tr).
// Metin değişince yeniden çalıştırın, ardından tekrar build alın.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const root = path.resolve('dist');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  let f = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(4398, r));
fs.mkdirSync('public/yayinlar/pdf', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ reducedMotion: 'reduce' });
const secilenDiller = new Set(process.argv.slice(2));
for (const [dil, dir] of [['tr', 'yayinlar'], ...['en', 'de', 'fr', 'es', 'ar', 'ru'].map((d) => [d, `${d}/publications`])]) {
  if (secilenDiller.size && !secilenDiller.has(dil)) continue;
  for (const ad of fs.readdirSync(path.join(root, dir)).filter((d) => fs.existsSync(path.join(root, dir, d, 'index.html')))) {
    await page.goto(`http://localhost:4398/${dir}/${ad}/`, { waitUntil: 'networkidle' });
    const meta = await page.evaluate(() => {
      // PDF'te site içi bağlantılar yayındaki adrese gitsin
      const kok = new URL(document.querySelector('link[rel=canonical]').href).origin;
      document.querySelectorAll('a[href]').forEach((a) => { const h = a.getAttribute('href'); if (h.startsWith('/')) a.setAttribute('href', kok + h); });
      const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent)).find((x) => x['@type'] === 'ScholarlyArticle');
      return { title: ld.headline, subject: ld.abstract.slice(0, 250), keywords: ld.keywords, lang: ld.inLanguage, url: ld.url };
    });
    const hedef = `public/yayinlar/pdf/${ad}-${dil}.pdf`;
    await page.pdf({
      path: hedef, format: 'A4', printBackground: true, tagged: true, outline: true, margin: { top: '18mm', bottom: '20mm', left: '20mm', right: '20mm' },
      displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: `<div style="width:100%;font:7.5pt Times,serif;color:#444;padding:0 20mm;display:flex;justify-content:space-between"><span>${meta.url}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
    });
    const r = spawnSync('python3', ['-I', 'scripts/pdf-meta.py', hedef], { input: JSON.stringify(meta), stdio: ['pipe', 'inherit', 'inherit'] });
    if (r.status) process.exitCode = 1;
  }
}
await browser.close();
server.close();
