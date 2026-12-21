// public/favicon.svg'den arama motoru ve cihaz simgelerini üretir: node scripts/icons.mjs
// Google arama sonucundaki site simgesi için 48'in katı boyutlar; iOS ana ekranı için 180; Android/PWA için 192 ve 512.
import fs from 'node:fs';
import sharp from 'sharp';

const svg = fs.readFileSync('public/favicon.svg');
// Köşeleri yuvarlatılmamış (tam kare) sürüm: iOS ve Android simgeyi kendi maskesiyle keser
const square = Buffer.from(svg.toString().replace(/ rx="\d+"/, ''));
const png = (src, n) => sharp(src, { density: Math.ceil((72 * n) / 64) }).resize(n, n).png().toBuffer();

// ICO: içinde 16, 32 ve 48 piksellik PNG'ler
const sizes = [16, 32, 48];
const imgs = await Promise.all(sizes.map((n) => png(svg, n)));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let off = head.length;
sizes.forEach((n, i) => {
  const o = 6 + 16 * i;
  head.writeUInt8(n, o); head.writeUInt8(n, o + 1); head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6);
  head.writeUInt32LE(imgs[i].length, o + 8); head.writeUInt32LE(off, o + 12); off += imgs[i].length;
});
fs.writeFileSync('public/favicon.ico', Buffer.concat([head, ...imgs]));
fs.writeFileSync('public/favicon-96.png', await png(svg, 96));
fs.writeFileSync('public/apple-touch-icon.png', await png(square, 180));
fs.writeFileSync('public/icon-192.png', await png(square, 192));
fs.writeFileSync('public/icon-512.png', await png(square, 512));
console.log('simgeler yazıldı');
