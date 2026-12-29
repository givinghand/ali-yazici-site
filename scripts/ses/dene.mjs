// Canlı sayfada "Sesli dinle"yi gerçek Chrome ile dener: ses dosyası istendi mi, çalıyor mu?
// Kullanım: node scripts/ses/dene.mjs adres…   Biri çalmazsa hata koduyla çıkar.
import { chromium } from 'playwright-core';

const tarayici = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
let hata = 0;
for (const adres of process.argv.slice(2)) {
  const s = await tarayici.newPage();
  const gunluk = [];
  s.on('console', (m) => m.type() === 'error' && gunluk.push('konsol: ' + m.text()));
  s.on('pageerror', (e) => gunluk.push('sayfa: ' + e.message));
  s.on('response', (r) => /\/ses\/|hf\.co|huggingface/.test(r.url()) && gunluk.push(`${r.status()} ${r.headers()['content-type']} ${r.url().slice(0, 140)}`));
  s.on('requestfailed', (r) => gunluk.push(`istek düştü ${r.failure()?.errorText} ${r.url().slice(0, 140)}`));
  await s.addInitScript(() => { const A = window.Audio; window.Audio = function () { window.__ses = new A(); return window.__ses; }; });
  await s.goto(adres, { waitUntil: 'load' });
  await s.waitForTimeout(5000);
  // Geniş ekranda oynatıcı yazıya gelince görünür
  await s.evaluate(() => document.querySelector('main .prose, .dt-m')?.scrollIntoView());
  await s.waitForTimeout(1500);
  await s.click('.ls-play').catch((e) => gunluk.push('tıklanamadı: ' + e.message.split('\n')[0]));
  await s.waitForTimeout(6000);
  const durum = await s.evaluate(() => {
    const a = window.__ses, b = document.querySelector('[data-listen]');
    return { kaynak: a?.src, zaman: a?.currentTime, durdu: a?.paused, hata: a?.error?.code, hazir: a?.readyState, sure: a?.duration, not: b?.querySelector('.ls-note')?.textContent, sinif: b?.className, eksik: b?.ayMetin ? b.ayMetin().length : null };
  });
  const tamam = durum.zaman > 1 && !durum.durdu;
  if (!tamam) hata = 1;
  console.log(tamam ? 'ÇALIYOR' : 'ÇALMIYOR', adres, JSON.stringify(durum));
  console.log(gunluk.join('\n'));
  await s.close();
}
await tarayici.close();
process.exit(hata);
