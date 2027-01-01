// Açılır listenin (Acilir.astro) verisi: yazılar kategoriler.ts'ten, terimler sozluk-konu.ts'ten gelir
import { KONULAR } from '../data/kategoriler';
import { SOZLUK, terimYeri, type SozlukAlt, type SozlukKonu } from '../data/sozluk-konu';
import { TERMS } from '../data/sozluk';
import { terimDil } from '../data/terim/dil';
import { genelDil } from '../data/genel/dil';
import { kisaDil } from './terim-kisa';
import { postImageList } from '../data/post-images';
import { readMins } from '../data/site';
import { cizimKisa, cizimYol } from './cizim';
import { HEPSI, dizin, icinde, konuAd, konuYol, metin, yerler } from './konu';
import { SABLONLAR, sablonDosya, sablonText, type Sablon } from '../data/sablonlar';
import { BELGELER, MEVZUAT_KONU, TUR, belgeMetin, belgeYol } from '../data/belge';
import { SARTNAMELER, sartnameYol } from '../data/sartname';
import GORSEL from '../data/sablon-gorsel.json';
import { adi } from './yazi';
import { href, tt, type Lang } from '../i18n';

export type KartVeri = { h: string; img: string; alt: string; set?: string; w: number; hh: number; ad: string; ust?: string; soz: string; id?: string; ara?: string; araAd?: string };
export type AcilirKonu = { id: string; ad: string; soz?: string; h?: [string, string]; baslik?: string; n: number; birim?: [string, string]; alt: { id: string; ad: string; h?: [string, string]; kart: KartVeri[] }[] };

// ── Yazılar ──
export const kapak = (id: string, lang: Lang) => {
  const g = postImageList(id, lang)[0];
  return g && { img: g.url.replace('.webp', '-800.webp'), set: `${g.url.replace('.webp', '-800.webp')} 800w, ${g.url} ${g.w}w`, w: g.w, hh: g.h, alt: g.alt };
};
export function yaziKonulari(posts: any[], lang: Lang): AcilirKonu[] {
  const T = tt(lang), gorulen = new Set<string>();
  const kart = (p: any): KartVeri => {
    const ilk = !gorulen.has(p.id); gorulen.add(p.id);
    const d = p.data, konular = HEPSI.filter((k) => icinde(p.id, k.id)).map((k) => metin(k, lang).ad);
    return { h: href(`/yazilar/${adi(p.id)}`, lang), ...kapak(p.id, lang)!, ad: d.title, ust: `${konuAd(p.id, lang)} · ${readMins(p.body)} ${T('dk', 'min')}`, soz: d.description,
      ...(ilk ? { ara: [d.title, d.description, ...d.tags, ...konular].join(' '), araAd: d.title } : {}) };
  };
  const sayfa = T('Konunun sayfası', 'Topic page');
  const konu = dizin(KONULAR, posts, lang).map((x) => ({
    id: x.k.id, ad: x.ad, soz: x.soz, h: [x.h, sayfa] as [string, string], n: x.n,
    alt: x.alt.map((a) => ({ id: a.id, ad: a.ad, kart: posts.filter((p) => icinde(p.id, `${x.k.id}/${a.id}`)).map(kart) })),
  }));
  // Gündem en başta durur; "gündem" etiketli her yazı kendiliğinden buraya düşer. Kartlar konulardan sonra üretilir ki arama sonucunda yazı bir kez çıksın
  const haber = posts.filter((p) => p.data.tags.includes('gündem'));
  const gundem: AcilirKonu = { id: 'gundem', ad: T('Gündem', 'News'), n: haber.length,
    soz: T('İnşaatı ilgilendiren duyurular, resmî veriler ve sahadaki gelişmeler; rakamları kaynağıyla ve kıyaslamalı.', 'Announcements, official data and site developments that matter to construction, with sources and comparisons.'),
    h: [href('/gundem', lang), sayfa], alt: [{ id: 'son', ad: T('Son haberler', 'Latest news'), kart: haber.map(kart) }] };
  return [...(haber.length ? [gundem] : []), ...konu, sablonKonu(lang), mevzuatKonu(lang)];
}
export const sablonKart = (s: Sablon, lang: Lang): KartVeri => {
  const T = tt(lang), id = s.file.slice(0, -5), [ad, soz] = sablonText(s, lang), g = `${sablonDosya(s, lang).gorsel}-1.webp`;
  const [, w, h] = (GORSEL as unknown as Record<string, Record<'tr' | 'en', { sayfalar: [string, number, number][] }>>)[id][lang === 'tr' ? 'tr' : 'en'].sayfalar[0];
  return { h: href(`/sablonlar/${id}`, lang), img: g, set: `${g} ${w}w`, w, hh: h, alt: ad, ad, ust: T('Excel şablonu', 'Excel template'), soz, ara: `${ad} ${soz} Excel ${T('şablon', 'template')}`, araAd: ad };
};
// Excel şablonları yazılar sayfasında 3. başlıktır; adresleri /sablonlar altında kalır
export function sablonKonu(lang: Lang): AcilirKonu {
  const T = tt(lang);
  const kart = (s: Sablon) => sablonKart(s, lang);
  const projede = (s: Sablon) => !!s.post && yerler(s.post)[0]?.startsWith('proje');
  return { id: 'sablon', ad: T('Şablonlar', 'Templates'), soz: T('Hakediş, metraj, rapor ve takip için Excel dosyaları; her biri örnekli ve boş sürümüyle iner.', 'Excel files for payments, take-off, reports and tracking; each comes with a filled example and a blank version.'),
    h: [href('/sablonlar', lang), T('Konunun sayfası', 'Topic page')], n: SABLONLAR.length, birim: [T('şablon', 'template'), T('şablon', 'templates')],
    alt: [
      { id: 'proje', ad: T('Proje Yönetimi', 'Project Management'), kart: SABLONLAR.filter(projede).map(kart) },
      { id: 'santiye', ad: T('Şantiye Yönetimi', 'Site Management'), kart: SABLONLAR.filter((s) => !projede(s)).map(kart) },
    ] };
}

// Mevzuat, yazılar sayfasının ana başlıklarındandır: altında konular, konularda her belgenin ayrı yazısı; adresleri /mevzuat altında
const MV = new Map<Lang, AcilirKonu>();
export function mevzuatKonu(lang: Lang): AcilirKonu {
  const hazir = MV.get(lang); if (hazir) return hazir;
  const T = tt(lang), kok = href('/mevzuat', lang);
  const kart = (h: string, gorsel: string, ad: string, ust: string, soz: string): KartVeri => ({ h, ...kapak(gorsel, lang)!, alt: ad, ad, ust, soz, ara: `${ad} ${soz}`, araAd: ad });
  const alt = MEVZUAT_KONU.map((k) => ({ id: k.id, ad: T(k.ad[0], k.ad[1]), kart: [
    ...BELGELER.filter((b) => b.konu === k.id).map((b) => { const m = belgeMetin(b, lang); return kart(href(belgeYol(b), lang), b.gorsel, m.b, T(TUR[b.tur][0], TUR[b.tur][1]), m.s); }),
    ...SARTNAMELER.filter((s) => (s.id === 'kaba' ? 'betonarme' : 'celik') === k.id).map((s) => kart(href(sartnameYol(s), lang), s.id === 'kaba' ? 'beton-dokumu-oncesi-kontrol-listesi' : 'montaj-teklifi-karsilastirma', T(s.ad[0], s.ad[1]), T('Word dosyası', 'Word file'), T(s.ozet[0], s.ozet[1]))),
  ] }));
  const sonuc: AcilirKonu = { id: 'mevzuat', ad: T('Mevzuat', 'Codes'), soz: T('Yönetmelikler, standartlar, şartnameler ve düzenlenebilir örnek şartnameler.', 'Codes, standards, specifications and editable sample specifications.'),
    h: [kok, T('Konunun sayfası', 'Topic page')], n: alt.reduce((t, a) => t + a.kart.length, 0), alt };
  MV.set(lang, sonuc);
  return sonuc;
}

// ── Sözlük ──
export const MALZEME_YOL = 'yapi-malzemeleri';
export const grupYol = (id: string, lang: Lang) => href(`/sozluk/${MALZEME_YOL}/${id}`, lang);
// Sözlük konusunun kategori sayfası; malzemelerinki kendi adresindedir
export const sozlukKonuYol = (k: SozlukKonu, lang: Lang) => href(k.id === 'malzeme' ? `/sozluk/${MALZEME_YOL}` : `/sozluk/konu/${k.id}`, lang);
export const yerAd = (x: SozlukAlt | SozlukKonu, lang: Lang) => tt(lang)(x.tr, x.en);
// Terimin adı, kısa tanımı ve adresi (genel terimler ve teknik ofis terimleri birlikte)
const HAVUZ = new Map<Lang, Map<string, { id: string; ad: string; tan: string; soru: string }>>();
export const terimler = (lang: Lang) => {
  let m = HAVUZ.get(lang);
  if (!m) HAVUZ.set(lang, m = new Map([...terimDil(lang).map((t) => [t.id, { id: t.id, ad: t.ad, tan: t.tan, soru: '' }] as const), ...genelDil(lang).map((t) => [t.id, { id: t.id, ad: t.ad, tan: t.tan, soru: t.soru || '' }] as const), ...kisaDil(lang).map((t) => [t.id, { id: t.id, ad: t.ad, tan: t.tan, soru: '' }] as const)]));
  return m;
};
export const terimYol = (id: string, lang: Lang) => href(`/sozluk/${id}`, lang);
// Bir alt konunun terimleri, sayfa dilinde ada göre sıralı
export const altTerimler = (a: SozlukAlt, lang: Lang) => a.t.map((id) => { const t = terimler(lang).get(id); if (!t) throw new Error(`Sözlükte "${id}" terimi yok (sozluk-konu.ts)`); return t; }).sort((x, y) => x.ad.localeCompare(y.ad, lang));
const enAd = new Map(TERMS.map((t) => [t.id, `${t.tr[0]} ${t.en[0]}`]));
export const terimKart = (id: string, lang: Lang, ara = false): KartVeri => {
  const t = terimler(lang).get(id)!;
  // Arama, terimin Türkçe adını da tanır
  const ek = enAd.get(id) || (lang === 'tr' ? '' : terimler('tr').get(id)!.ad);
  return { h: terimYol(id, lang), img: `${cizimYol(id, lang)}.svg`, alt: cizimKisa(id, lang), w: 800, hh: 500, ad: t.ad, soz: t.tan, ...(ara ? { id, ara: `${t.ad} ${ek} ${t.soru} ${t.tan}`, araAd: `${t.ad} ${ek}` } : {}) };
};
export function sozlukKonulari(lang: Lang): AcilirKonu[] {
  const T = tt(lang);
  // Yazılardaki 2 ana başlık sözlükte de geçerlidir; konu sırası (SOZLUK) yalnız gösterimde değişir
  const PROJE = ['teknik-ofis', 'imar'], sirali = [...SOZLUK].sort((x, y) => +PROJE.includes(y.id) - +PROJE.includes(x.id));
  return sirali.map((k, i) => ({
    baslik: i === 0 ? T('Proje Yönetimi', 'Project Management') : i === PROJE.length ? T('Şantiye Yönetimi', 'Site Management') : undefined,
    id: k.id, ad: yerAd(k, lang), n: new Set(k.alt.flatMap((a) => a.t)).size,
    ...(k.id === 'malzeme' ? { soz: T('Malzemeler kullanıldıkları işe göre gruplandı. Her grubun genel özellikleri kendi sayfasında.', 'Materials are grouped by the job they do. Each group has a page with its general properties.'), } : {}),
    h: [sozlukKonuYol(k, lang), T('Konunun sayfası', 'Topic page')] as [string, string],
    alt: k.alt.map((a) => ({
      id: a.id, ad: yerAd(a, lang), ...(k.id === 'malzeme' ? { h: [grupYol(a.id, lang), T('Genel özellikler', 'General properties')] as [string, string] } : {}),
      kart: altTerimler(a, lang).map((t) => terimKart(t.id, lang, terimYeri(t.id).alt === a)),
    })),
  }));
}
// Terim sayfasının sayfa yolu, bölüm adı ve önceki/sonraki terimi
export function terimKonum(id: string, lang: Lang) {
  const { konu, alt } = terimYeri(id), kok = sozlukKonuYol(konu, lang), ad = yerAd(alt, lang);
  const h = konu.id === 'malzeme' ? grupYol(alt.id, lang) : `${kok}#${alt.id}`;
  // Önceki ve sonraki, asıl yeri burası olan terimler arasında gezer
  const l = altTerimler(alt, lang).filter((x) => terimYeri(x.id).alt === alt), i = l.findIndex((x) => x.id === id);
  const ust: [string, string] = [yerAd(konu, lang), kok];
  return { konu, ad, h, ust, once: l[i - 1], sonra: l[i + 1] };
}
