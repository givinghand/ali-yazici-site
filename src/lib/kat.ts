// Kategori sayfalarının (KatSayfa.astro) düğmeleri ve kart verisi. Üst menüdeki listeler de buradan gelir; böylece
// menüde görünen her başlığın aynı düzende bir sayfası olur.
import { KONULAR } from '../data/kategoriler';
import { SOZLUK, type SozlukKonu } from '../data/sozluk-konu';
import { SABLONLAR, type Sablon } from '../data/sablonlar';
import SAYFALAR from '../data/sablon-sayfalar.json';
import { mevzuatKonu, sablonKonu, sozlukKonuYol, terimler, yerAd, type KartVeri } from './acilir';
import { dizin } from './konu';
import { gundemListe, yaziListe } from './yazi';
import { href, tt, type Lang } from '../i18n';

export type Dugme = { id: string; h: string; ad: string; n: number };
export async function yaziDugme(lang: Lang): Promise<Dugme[]> {
  const T = tt(lang), yazilar = await yaziListe(lang), haber = (await gundemListe(lang)).length;
  return [
    { id: '', h: href('/yazilar', lang), ad: T('Tümü', 'All'), n: yazilar.length + SABLONLAR.length + mevzuatKonu(lang).n },
    ...(haber ? [{ id: 'gundem', h: href('/gundem', lang), ad: T('Gündem', 'News'), n: haber }] : []),
    ...dizin(KONULAR, yazilar, lang).map((x) => ({ id: x.k.id, h: x.h, ad: x.ad, n: x.n })),
    { id: 'sablon', h: href('/sablonlar', lang), ad: T('Şablonlar', 'Templates'), n: SABLONLAR.length },
    { id: 'mevzuat', h: href('/mevzuat', lang), ad: T('Mevzuat', 'Codes'), n: mevzuatKonu(lang).n },
  ];
}
export const terimSay = (k: SozlukKonu) => new Set(k.alt.flatMap((a) => a.t)).size;
export const sozlukDugme = (lang: Lang): Dugme[] => [
  { id: '', h: href('/sozluk', lang), ad: tt(lang)('Tümü', 'All'), n: terimler(lang).size },
  ...SOZLUK.map((k) => ({ id: k.id, h: sozlukKonuYol(k, lang), ad: yerAd(k, lang), n: terimSay(k) })),
];
// Açılır listedeki kartı (KartVeri) kategori kartına çevirir
export const katKart = ({ h, img, alt, set, w, hh, ad, soz }: KartVeri) => ({ h, img, alt, set, w, hh, ad, soz });
export const sablonSayfa = (s: Sablon) => (SAYFALAR as Record<string, unknown[]>)[s.file.slice(0, -5)].length;
export { mevzuatKonu, sablonKonu };
