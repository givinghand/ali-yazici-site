// Derleme sırasında üretilen sayfalarda sayı ve para yazımı
import { ui, yerel, type Lang } from '../i18n';
import { E } from './cumle';
export const yazim = (lang: Lang) => {
  const n = (x: number, d = 0) => x.toLocaleString(yerel(lang), { minimumFractionDigits: d, maximumFractionDigits: d });
  const T = (tr: string, en: ReturnType<typeof E>) => (lang === 'tr' ? tr : ui(lang, en));
  return {
    n,
    tl: (x: number, d = 0) => T(`${n(x, d)} TL`, E`TRY ${n(x, d)}`),
    eur: (x: number) => T(`${n(x)} €`, E`€${n(x)}`),
    // İşaretli yüzde: +%1,2 / −%0,4 (EN: +1.2% / −0.4%); yuvarlanınca sıfır olan değer işaretsiz yazılır
    yuzde: (x: number | null, d = 1, isaret = true) => { if (x === null) return '—'; const a = n(Math.abs(x), d), s = isaret && Number(Math.abs(x).toFixed(d)) !== 0 ? (x > 0 ? '+' : x < 0 ? '−' : '') : ''; const y = s + T(`%${a}`, E`${a}%`); return lang === 'ar' ? `\u2066${y}\u2069` : y; },
  };
};
