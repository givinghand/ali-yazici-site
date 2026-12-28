// Yazının kategorideki yeri, sayfa dilindeki adları ve sayıları. Kayıtlar src/data/kategoriler.ts içinde.
import { KONULAR, YAPILAR, YERLER, DUYURU, type Kategori } from '../data/kategoriler';
import { href, tt, type Lang } from '../i18n';
import { adi } from './yazi';
export const HEPSI: Kategori[] = [...KONULAR, ...YAPILAR];
export const yerler = (id: string): string[] => {
  const y = YERLER[adi(id)];
  if (!y) throw new Error(`"${adi(id)}" yazısının kategorisi yok: src/data/kategoriler.ts → YERLER`);
  return y;
};
// Süzgecin baktığı etiketler: 'asrs/tasarim' yazısı 'asrs' seçilince de görünür
export const etiketler = (id: string) => [...new Set(yerler(id).flatMap((y) => [y, y.split('/')[0]]))];
export const icinde = (id: string, etiket: string) => etiketler(id).includes(etiket);
export const metin = (k: Kategori, lang: Lang) => tt(lang)(k.tr, k.en);
export const altAd = (a: [string, string, string], lang: Lang) => tt(lang)(a[1], a[2]);
export const konuYol = (k: Kategori, lang: Lang) => href(`/yazilar/konu/${k.yol}`, lang);
// Ana konu (kartta görünen); duyurularda yoktur
export const anaKonu = (id: string) => { const [k, a] = (yerler(id).find((y) => y.includes('/')) || '').split('/'); const konu = KONULAR.find((x) => x.id === k); return konu ? { konu, alt: konu.alt.find((x) => x[0] === a)! } : null; };
export const konuAd = (id: string, lang: Lang) => { const a = anaKonu(id); return a ? metin(a.konu, lang).kisa : tt(lang)(...DUYURU); };
// Yazısı olan kategoriler, sayfa dilindeki ad ve yazı sayısıyla
export const dizin = (l: Kategori[], yazilar: { id: string }[], lang: Lang) => l.map((k) => ({
  k, ...metin(k, lang), h: konuYol(k, lang), n: yazilar.filter((p) => icinde(p.id, k.id)).length,
  alt: k.alt.map((a) => ({ id: a[0], ad: altAd(a, lang), n: yazilar.filter((p) => icinde(p.id, `${k.id}/${a[0]}`)).length })).filter((a) => a.n),
})).filter((x) => x.n);
