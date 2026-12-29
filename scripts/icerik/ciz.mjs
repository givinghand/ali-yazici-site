// Otomatik içerik çizimleri: sözlüğün pafta kalemiyle (scripts/sozluk/kit.mjs) adım kartları.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { cizim, t, r, ok, no, dilSec } from '../sozluk/kit.mjs';

// bicim: 'sayfa' (800×500), 'paylasim' (1200×630), 'yazi' (800×520, yazı görseli ve kapak)
export function svg({ baslik, kutular }, lang, bicim = 'sayfa') {
  dilSec(lang, Object.fromEntries([baslik, ...kutular].map(s => [s, s])));
  const n = kutular.length, h = Math.min(66, Math.floor(380 / n) - 20), ust = 82 + (400 - n * (h + 20)) / 2;
  const govde = kutular.map((k, i) => {
    const y = ust + i * (h + 20);
    return r(90, y, 620, h, 'rgba(180,210,240,.10)', i % 2 ? 'org' : 'teal', 2.5, 12) + no(130, y + h / 2, String(i + 1), i % 2 ? 'org' : 'teal')
      + t(420, y + h / 2 + 8, k, 'ink', 'm', 24, 700, 520) + (i < n - 1 ? ok(400, y + h + 1, 400, y + h + 19, 'line', 3) : '');
  }).join('');
  if (bicim === 'paylasim') return cizim(baslik, govde + t(852, 40, 'alikyazici.com', 'dim', 'e', 18, 600), 952.4, 500, -76.2, 0);
  return bicim === 'yazi' ? cizim(baslik, govde, 800, 520, 0, -10) : cizim(baslik, govde);
}

async function goruntule(isler, gen, yuk) {
  if (!isler.length) return;
  const { chromium } = await import('playwright-core');
  const b = await chromium.launch(process.env.CI ? { channel: 'chrome' } : {}), s = await b.newPage({ viewport: { width: gen, height: yuk } });
  for (const [yol, icerik] of isler) {
    await s.setContent(`<style>*{margin:0}svg{display:block;width:${gen}px;height:${yuk}px}</style>${icerik}`);
    fs.writeFileSync(yol, await s.screenshot({ type: 'png' }));
  }
  await b.close();
}
// Sözlük paylaşım görselleri
export const pngYaz = isler => goruntule(isler, 1200, 630);
// Yazı görselleri: [uzantısız yol, svg] → <yol>.webp (1600×1040) ve <yol>-800.webp
export async function webpYaz(isler) {
  await goruntule(isler.map(([yol, s]) => [`${yol}.png`, s]), 1600, 1040);
  if (!isler.length) return;
  execFileSync('python3', ['-c', `import sys, os\nfrom PIL import Image\nfor y in sys.argv[1:]:\n    im = Image.open(y + '.png').convert('RGB')\n    im.save(y + '.webp', quality=86)\n    im.resize((800, 520), Image.LANCZOS).save(y + '-800.webp', quality=84)\n    os.remove(y + '.png')`, ...isler.map(([yol]) => yol)]);
}
