// Yazı görsellerinin mobil sürümleri: public/gorseller/yazilar/<ad>.webp → <ad>-800.webp (800×520).
// Ayrıca 250 KB'tan büyük 1600'lük görselleri kalite 62 ile yeniden sıkıştırır. Yeni görsel eklenince çalıştırın:
//   node scripts/post-img-small.mjs
import sharp from 'sharp';
import fs from 'node:fs';
const dir = 'public/gorseller/yazilar/';
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.webp') && !f.endsWith('-800.webp'))) {
  const src = dir + f, small = dir + f.replace(/\.webp$/, '-800.webp');
  if (fs.statSync(src).size > 250 * 1024) {
    const buf = await sharp(src).webp({ quality: 62, effort: 6 }).toBuffer();
    if (buf.length < fs.statSync(src).size) fs.writeFileSync(src, buf);
  }
  if (!fs.existsSync(small)) await sharp(src).resize(800, 520).webp({ quality: 66, effort: 6 }).toFile(small);
}
console.log('tamam');
