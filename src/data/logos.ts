// Firma logoları: public/logos/<kısa-ad>.{svg,png,webp}.
// Logoların en/boy oranı 2,4 ile 10 arasında değişiyor; aynı yüksekliğe ya da genişliğe sığdırınca
// kare olanlar iri, yatay olanlar cılız görünür. Bu yüzden her logoya eşit görsel alan verilir:
// genişlik = √(alan × oran), yükseklik = √(alan ÷ oran); kutuya sığmayan taraf kutuyla sınırlanır.
import fs from 'node:fs';
const B = import.meta.env.BASE_URL.replace(/\/$/, '');
const ratioOf = (file: string): number => {
  try {
    const buf = fs.readFileSync(file);
    if (file.endsWith('.png')) return buf.readUInt32BE(16) / buf.readUInt32BE(20);
    if (file.endsWith('.svg')) {
      const s = buf.toString('utf8', 0, 2000);
      const vb = s.match(/viewBox="\s*[\d.-]+[\s,]+[\d.-]+[\s,]+([\d.]+)[\s,]+([\d.]+)/);
      if (vb) return +vb[1] / +vb[2];
      const w = s.match(/\bwidth="([\d.]+)/), h = s.match(/\bheight="([\d.]+)/);
      if (w && h) return +w[1] / +h[1];
    }
  } catch {}
  return 3;
};
export const firmLogo = (slug: string) => {
  for (const ext of ['svg', 'png', 'webp']) {
    const f = `public/logos/${slug}.${ext}`;
    if (fs.existsSync(f)) return { src: `${B}/logos/${slug}.${ext}`, r: ratioOf(f) };
  }
  return null;
};
// Eşit alanlı genişlik (px); boxW/boxH kutunun iç ölçüsü
export const logoWidth = (r: number, area: number, boxW: number, boxH: number) => Math.round(Math.min(boxW, boxH * r, Math.sqrt(area * r)));
