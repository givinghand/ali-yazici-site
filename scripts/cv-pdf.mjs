// CV PDF'lerini derlenmiş siteden üretir: dist/cv/<dil>/ sayfaları → dist/cv/Ali_Yazici_CV_<DİL>.pdf (7 dil).
// Her derlemede (npm run build) ve dolayısıyla her yayında kendiliğinden çalışır; dosyalar depoda tutulmaz.
// CV, Hakkımda sayfasıyla aynı veriden (cv.json) gelir. Sayfa sınırı yoktur: kapaktan sonra bütün görev
// maddeleri normal puntoda basılır, içerik uzadıkça sayfa sayısı artar.
// Yalnız PDF'leri yenilemek için (derlemeden sonra): npm run cv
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
await new Promise((r) => server.listen(0, r));
const base = `http://localhost:${server.address().port}`;

let browser;
const pageCount = (buf) => (buf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;

async function uret(lang) {
  const page = await browser.newPage();
  const file = `dist/cv/Ali_Yazici_CV_${lang.toUpperCase()}.pdf`;
  // Alt dizinde yayınlanan sürümde görsel adresleri taban yoluyla gelir; yerel sunucuda kökten okunur
  const taban = (process.env.BASE_PATH || '').replace(/\/$/, '');
  if (taban) await page.route(`${base}${taban}/**`, (r) => r.continue({ url: r.request().url().replace(base + taban, base) }));
  const bozuk = [];
  page.on('response', (r) => { if (r.status() >= 400) bozuk.push(r.url()); });
  await page.goto(`${base}/cv/${lang}/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (bozuk.length) throw new Error(`${file}: yüklenemeyen dosya: ${bozuk.join(', ')}`);
  const meta = JSON.parse(await page.getAttribute('meta[name="x-pdf"]', 'content'));
  const ay = new Intl.DateTimeFormat(meta.lang, { month: 'long', year: 'numeric' }).format(new Date());
  const foot = `Ali K. Yazıcı · ${meta.resume} · ${meta.updated}: ${ay}`;
  await page.evaluate((alt) => document.documentElement.style.setProperty('--alt', JSON.stringify(alt)), foot);
  const pdf = await page.pdf({
    format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true, outline: true,
  });
  fs.writeFileSync(file, pdf);
  // Belge bilgileri: başlık, yazar, konu, anahtar kelimeler
  const r = spawnSync('python3', ['scripts/pdf-meta.py', file], { input: JSON.stringify(meta), encoding: 'utf8' });
  if (r.status) throw new Error(`${file}: PDF bilgileri yazılamadı (pypdf kurulu mu?)\n${r.stderr}`);
  console.log(`${file}: ${pageCount(pdf)} sayfa`);
  return page.close();
}

// Yayında bir dilin PDF'i üretilemezse sitedeki son sürümü kullanılır; CV yüzünden sitenin yayını durmaz.
async function yayindakiniAl(lang, hata) {
  const ad = `Ali_Yazici_CV_${lang.toUpperCase()}.pdf`;
  const r = await fetch(`${process.env.SITE_URL || 'https://alikyazici.com'}${(process.env.BASE_PATH || '').replace(/\/$/, '')}/cv/${ad}`, { signal: AbortSignal.timeout(30000) });
  const pdf = Buffer.from(await r.arrayBuffer());
  if (!r.ok || pdf.subarray(0, 5).toString() !== '%PDF-') throw new Error(`${ad}: üretilemedi, yayındaki sürüm de alınamadı (HTTP ${r.status})`, { cause: hata });
  fs.writeFileSync(`dist/cv/${ad}`, pdf);
  console.log(`::warning title=CV güncellenemedi::${ad}: yayındaki son sürüm korundu. ${String(hata.message).replace(/%/g, '%25').replace(/\s*\n\s*/g, ' | ')}`);
}

try {
  let kalan = fs.readdirSync('dist/cv').filter((d) => fs.existsSync(`dist/cv/${d}/index.html`));
  const hatalar = {};
  // Geçici aksaklıklar için ikinci kez denenir
  for (let deneme = 1; deneme <= 2 && kalan.length; deneme++) {
    try {
      // Yayın sunucusunda kurulu Chrome, yerelde Playwright'ın Chromium'u kullanılır
      browser = await chromium.launch(process.env.CI ? { channel: 'chrome' } : {});
      const sonuc = await Promise.allSettled(kalan.map(uret));
      sonuc.forEach((r, i) => { if (r.status === 'rejected') hatalar[kalan[i]] = r.reason; });
      kalan = kalan.filter((_, i) => sonuc[i].status === 'rejected');
    } catch (e) {
      for (const l of kalan) hatalar[l] = e;
    } finally {
      await browser?.close();
      browser = undefined;
    }
  }
  // Yerelde hata gizlenmez; yalnız yayında önceki sürüme düşülür
  if (kalan.length && !process.env.CI) throw hatalar[kalan[0]];
  await Promise.all(kalan.map((l) => yayindakiniAl(l, hatalar[l])));
} finally {
  server.close();
}
