import CIZIM from '../data/sozluk-cizim.json';
import { PUBLIC_SITE, PERSON_ID } from '../data/site';
import type { Lang } from '../i18n';
const C: Record<string, Record<string, string>> = { tr: CIZIM };
for (const [y, m] of Object.entries(import.meta.glob<{ default: Record<string, string> }>('../data/cizim-alt/*.json', { eager: true }))) C[y.split('/').pop()!.slice(0, 2)] = m.default;
export const cizimVar = (id: string, lang: Lang = 'tr') => !!C[lang]?.[id];
export const cizimAlt = (id: string, lang: Lang = 'tr') => C[lang][id];
// Küçük kart görselinin açıklaması: yalnız çizimin başlığı
export const cizimKisa = (id: string, lang: Lang = 'tr') => (C[lang]?.[id] || '').split(': ')[0];
// Uzantısız adres: .svg sayfada, .png paylaşım ve görsel aramada kullanılır
export const cizimYol = (id: string, lang: Lang = 'tr') => `/sozluk/${lang === 'tr' ? '' : lang + '/'}${id}`;
// Terim çiziminin görsel arama kaydı
export const cizimLd = (id: string, lang: Lang, sayfa: string) => ({ '@type': 'ImageObject', '@id': `${PUBLIC_SITE}${sayfa}/#cizim`, contentUrl: `${PUBLIC_SITE}${cizimYol(id, lang)}.png`, caption: C[lang][id], width: 1200, height: 630, creator: { '@id': PERSON_ID }, representativeOfPage: true });
