import type { Lang } from '../i18n';
import { ANLATILAR } from '../data/anlatilar';
import { ARAC_ANLATILARI, SABLON_ANLATILARI, MALZEME_ANLATILARI } from '../data/sayfa-anlatilari';

type Sozluk = Record<string, string>;
const CEVIRI = import.meta.glob<Sozluk>('../data/anlati-ceviri/*.json', { eager: true, import: 'default' });
const TR: Record<'terim' | 'sayfa', Sozluk> = { terim: ANLATILAR, sayfa: { ...ARAC_ANLATILARI, ...SABLON_ANLATILARI, ...MALZEME_ANLATILARI } };

/** Terim ya da sayfa kimliğinin o dildeki “Gündelik hayattan” notu. */
export const anlati = (lang: Lang, tur: 'terim' | 'sayfa', id: string): string | undefined =>
  lang === 'tr' ? TR[tur][id] : CEVIRI[`../data/anlati-ceviri/${lang}.json`]?.[`${tur === 'terim' ? 's' : 'p'}:${id}`];
