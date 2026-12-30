// Genel terimlerin dile göre metni. Çeviriler <dil>/<bölüm>.ts dosyalarındadır; bir dilde metin eksikse derleme durur.
import { GENEL, GENEL_GRUP } from './index';
import { ui, type Lang } from '../../i18n';
import type { Genel, Ceviri } from './tip';
import OTO from '../otomatik.json' with { type: 'json' };
const DOSYA = import.meta.glob<Record<string, Record<string, Ceviri>>>('./{en,de,fr,es,ar,ru}/*.ts', { eager: true });
const C: Record<string, Record<string, Ceviri>> = {};
for (const [yol, m] of Object.entries(DOSYA)) Object.assign((C[yol.split('/')[1]] ||= {}), ...Object.values(m));
for (const t of OTO.terimler as any[]) for (const d of ['en', 'de', 'fr', 'es', 'ar', 'ru']) (C[d] ||= {})[t.id] = t.dil[d] as Ceviri;
// "What is a …?" kalıbında belirsizlik eki almayan İngilizce adlar
const EKSIZ = /concrete|cement|investigation|grouting|liquefaction|drainage|grading|segregation|hydration|durability|formwork|rebar|mesh|strength|ductility|analysis|irregularity|capacity|elasticity|load$/i;
export const soru = (ad: string, lang: Lang) => {
  const a = ad.replace(/ \([^)]*\)/g, '');
  if (lang === 'tr') return `${a} nedir?`;
  if (lang === 'en') { const k = /^(Portland|[A-Z]{2})/.test(a) ? a : a[0].toLowerCase() + a.slice(1); return /eaves$/i.test(a) ? `What are ${k}?` : `What is ${EKSIZ.test(a) ? '' : /^[aeiou]/i.test(a) ? 'an ' : 'a '}${k}?`; }
  return `${a}: ${ui(lang, 'meaning, drawing and site tip')}`;
};
const cache = new Map<string, Genel[]>();
export const grupAd = (id: string, lang: Lang) => { const g = GENEL_GRUP.find((x) => x.id === id)!; return lang === 'tr' ? g.tr : ui(lang, g.en); };
export function genelDil(lang: Lang): Genel[] {
  if (cache.has(lang)) return cache.get(lang)!;
  const l = GENEL.map((t): Genel => {
    if (lang === 'tr') return { ...t, soru: t.soru || soru(t.ad, lang) };
    const c = C[lang]?.[t.id];
    if (!c) throw new Error(`Sözlük çevirisi yok: ${lang} ${t.id}`);
    const [ad, s, tan, u, n, p, h, f, o, tb] = c;
    const tab = tb && { ...tb, sat: tb.sat === 'agirlik' ? t.tab!.sat.map((r) => (['en', 'ar'].includes(lang) ? r.map((x) => x.replace(',', '.')) : r)) : tb.sat } as Genel['tab'];
    return { ...t, ad, soru: s || soru(ad, lang), tan, u, n, p, h, f, o: o || undefined, tab };
  });
  cache.set(lang, l);
  return l;
}
