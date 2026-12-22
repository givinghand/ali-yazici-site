// Derleme sırasında üretilen sayfalarda sayı ve para yazımı
export const yazim = (tr: boolean) => {
  const yerel = tr ? 'tr-TR' : 'en-GB';
  const n = (x: number, d = 0) => x.toLocaleString(yerel, { minimumFractionDigits: d, maximumFractionDigits: d });
  return {
    n,
    tl: (x: number, d = 0) => (tr ? `${n(x, d)} TL` : `TRY ${n(x, d)}`),
    eur: (x: number) => (tr ? `${n(x)} €` : `€${n(x)}`),
    // İşaretli yüzde: +%1,2 / −%0,4 (EN: +1.2% / −0.4%); yuvarlanınca sıfır olan değer işaretsiz yazılır
    yuzde: (x: number | null, d = 1, isaret = true) => { if (x === null) return '—'; const a = n(Math.abs(x), d), s = isaret && Number(Math.abs(x).toFixed(d)) !== 0 ? (x > 0 ? '+' : x < 0 ? '−' : '') : ''; return tr ? `${s}%${a}` : `${s}${a}%`; },
  };
};
