// Proje görsellerini 800 ve 1600 px genişlikte WebP'ye çevirir.
// Kullanım: node scripts/media-img.mjs <kaynak-dosya> <kisa-ad>
// Çıktı: public/gorseller/projeler/<kisa-ad>-800.webp ve -1600.webp (kaynaktan büyütülmez)
import sharp from 'sharp';
import fs from 'node:fs';
const [src, slug] = process.argv.slice(2);
if (!src || !slug) { console.error('Kullanım: node scripts/media-img.mjs <kaynak> <kisa-ad>'); process.exit(1); }
fs.mkdirSync('public/gorseller/projeler', { recursive: true });
for (const w of [800, 1600]) {
  const out = `public/gorseller/projeler/${slug}-${w}.webp`;
  const i = await sharp(src).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: w > 1000 ? 74 : 70, effort: 6 }).toFile(out);
  console.log(out, i.width + 'x' + i.height, Math.round(i.size / 1024) + ' KB');
}
