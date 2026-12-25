// Derleme sırasında piyasa ve endeks dosyalarını okur (tarayıcıdaki araçlar aynı dosyaları kendileri çeker).
// Piyasa verisi iş akışı dosyaları güncelleyince site yeniden derlenir ve bu sayfaların rakamları da yenilenir.
import fs from 'node:fs';
import { yerel, type Lang } from '../i18n';
import { FIYAT, TIPLER, kabaYapi, endeksCarpani } from './kaba-yapi.js';
const oku = (f: string) => JSON.parse(fs.readFileSync(`public/data/${f}.json`, 'utf8'));
export const PIYASA = oku('piyasa'), ENDEKS = oku('endeks');
type Seri = Record<string, number>;
const TUFE: Seri = Object.fromEntries(PIYASA.tufe.seri.map((r: any) => [r[0], r[1]]));
export const seri = (kod: string): Seri => (kod === 'TUFE' ? TUFE : ENDEKS.kodlar[kod]?.seri);
export const AYLAR = Object.keys(seri('GENEL')).filter((k) => TUFE[k]).sort();
export const SON_AY = AYLAR.at(-1)!;
export const EUR = PIYASA.kur.EUR.satis as number, KUR_TARIH = PIYASA.kur.tarih as string;
export const ayKaydir = (ay: string, n: number) => { const [y, m] = ay.split('-').map(Number), t = y * 12 + m - 1 + n; return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, '0')}`; };
export const degisim = (kod: string, ay: string, n: number) => { const s = seri(kod), a = s?.[ay], b = s?.[ayKaydir(ay, -n)]; return a && b ? (a / b - 1) * 100 : null; };
export const ayAd = (ay: string, lang: Lang) => { const [y, m] = ay.split('-').map(Number); return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString(yerel(lang), { month: 'long', year: 'numeric', timeZone: 'UTC' }); };
// Kaba yapı hesabı, verilen ayın endeksleriyle (araçtaki varsayılan oranlar: %15 genel gider ve kâr, %5 beklenmeyen, %20 KDV)
export function kaba(alan: number, kat: number, { ay = SON_AY, tip = 'konut' as keyof typeof TIPLER, temel = null as any } = {}) {
  const kes = (kod: string) => { const s = seri(kod); return s && Object.fromEntries(Object.entries(s).filter(([k]) => k <= ay)); };
  // Baz aydan önceki aylar için oran, baz ayın değerine göre kurulur
  const carp = (idx: any) => idx.reduce((t: number, [kod, w]: [string, number]) => { const s = seri(kod); return t + w * (s[ay] / s['2026-11']); }, 0);
  const fiyat = Object.fromEntries(Object.entries(FIYAT).map(([k, v]: any) => [k, v.baz * (ay < '2026-11' ? carp(v.idx) : endeksCarpani(v.idx, kes))]));
  return { ...kabaYapi({ alan, kat, ...TIPLER[tip], gg: 15, bk: 5, kdv: 20, tevkifat: 0, fiyat, temel } as any), fiyat };
}
// Aylık endeks sayfaları: yıllık değişimi hesaplanabilen aylar
export const ENDEKS_AYLAR = AYLAR.filter((a) => ['23.63', '24.1', '16', 'GENEL', 'TUFE'].every((k) => degisim(k, a, 12) !== null));
// Örnek ağırlıklarla Pn (fiyat farkı aracındaki örnek katsayılar)
const AGIRLIK: [string, number][] = [['TUFE', 0.3], ['23', 0.2], ['24', 0.2], ['19', 0.1], ['16', 0.05], ['GENEL', 0.05], ['28', 0.1]];
export const ornekPn = (temel: string, ay: string) => AGIRLIK.reduce((t, [k, w]) => t + w * (seri(k)[ay] / seri(k)[temel]), 0);
