// Yazı görsellerini 1600×1040 WebP'ye çevirir (en ilgi çekici bölgeyi ortalayarak kırpar).
// Kullanım: node scripts/post-img.mjs <kaynak-dosya...>   →  public/gorseller/yazilar/<dosya-adı>.webp
// Sonra src/data/post-images.json'a { "f": "<dosya-adı>", "w": 1600, "h": 1040, "tr": "...", "en": "..." } eklenir.
// Dosya adı alt metnin kendisi olsun (ör. beton-pompasiyla-temel-dokumu), ardından: npm run img-meta
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
const files = process.argv.slice(2);
if (!files.length) { console.error('Kullanım: node scripts/post-img.mjs <kaynak...>'); process.exit(1); }
fs.mkdirSync('public/gorseller/yazilar', { recursive: true });
for (const src of files) {
  const out = `public/gorseller/yazilar/${path.basename(src).replace(/\.[^.]+$/, '')}.webp`;
  const i = await sharp(src).rotate().resize(1600, 1040, { fit: 'cover', position: sharp.strategy.attention }).webp({ quality: 70, effort: 6 }).toFile(out);
  console.log(out, Math.round(i.size / 1024) + ' KB');
}
