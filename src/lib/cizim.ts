import CIZIM from '../data/sozluk-cizim.json';
import { PUBLIC_SITE, PERSON_ID } from '../data/site';
import KISA from '../data/terim-kisa.json' with { type: 'json' };
import type { Lang } from '../i18n';
const C: Record<string, Record<string, string>> = { tr: CIZIM };
for (const [y, m] of Object.entries(import.meta.glob<{ default: Record<string, string> }>('../data/cizim-alt/*.json', { eager: true }))) C[y.split('/').pop()!.slice(0, 2)] = m.default;
// Kısa maddenin kendi çizimi yoktur; adının geçtiği çizimi gösterir
const KIMDE = new Map(KISA.terimler.map((t) => [t.id, t.ciz]));
export const cizimKimlik = (id: string) => KIMDE.get(id) ?? id;
export const cizimVar = (id: string, lang: Lang = 'tr') => !!C[lang]?.[cizimKimlik(id)];
export const cizimAlt = (id: string, lang: Lang = 'tr') => C[lang][cizimKimlik(id)];
// Küçük kart görselinin açıklaması: yalnız çizimin başlığı
export const cizimKisa = (id: string, lang: Lang = 'tr') => (C[lang]?.[cizimKimlik(id)] || '').split(': ')[0];
// Uzantısız adres: .svg sayfada, .png paylaşım ve görsel aramada kullanılır
export const cizimYol = (id: string, lang: Lang = 'tr') => `/sozluk/${lang === 'tr' ? '' : lang + '/'}${cizimKimlik(id)}`;
// Terim çiziminin görsel arama kaydı
export const cizimLd = (id: string, lang: Lang, sayfa: string) => ({ '@type': 'ImageObject', '@id': `${PUBLIC_SITE}${sayfa}/#cizim`, contentUrl: `${PUBLIC_SITE}${cizimYol(id, lang)}.png`, caption: cizimAlt(id, lang), width: 1200, height: 630, creator: { '@id': PERSON_ID }, representativeOfPage: true });
