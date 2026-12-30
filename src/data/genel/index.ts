import { ZEMIN } from './zemin';
import { BETON } from './beton';
import { STATIK } from './statik';
import { MIMARI } from './mimari';
import { IMAR } from './imar';
import { HESAP } from './hesap';
import { MALZEME } from './malzeme';
import { YAPIM } from './yapim';
import { TERMS } from '../sozluk';
import type { Genel } from './tip';
import KISA from '../terim-kisa.json' with { type: 'json' };
import OTO from '../otomatik.json' with { type: 'json' };
// Haftalık içerik üretiminin eklediği terimler (src/data/otomatik.json)
const OTOMATIK = (OTO.terimler as any[]).map((t): Genel => { const [ad, soru, tan, u, n, p, h, f] = t.dil.tr; return { id: t.id, g: t.g, ad, soru: soru || undefined, tan, u, n, p, h, f, b: t.b }; });
export const GENEL_GRUP = [
  { id: 'zemin', tr: 'Zemin ve temel', en: 'Ground and foundations' },
  { id: 'beton', tr: 'Beton ve donatı', en: 'Concrete and rebar' },
  { id: 'statik', tr: 'Taşıyıcı sistem ve deprem', en: 'Structure and earthquake' },
  { id: 'mimari', tr: 'Duvar, yalıtım ve ince işler', en: 'Walls, insulation and finishes' },
  { id: 'malzeme', tr: 'Yapı malzemeleri', en: 'Building materials' },
  { id: 'imar', tr: 'İmar, tapu ve ruhsat', en: 'Zoning, title and permits' },
  { id: 'hesap', tr: 'Ölçü, hesap ve şantiye', en: 'Measuring, calculation and site' },
];
export const GENEL: Genel[] = [...ZEMIN, ...BETON, ...STATIK, ...MIMARI, ...IMAR, ...HESAP, ...MALZEME, ...YAPIM, ...OTOMATIK];
export const genel = (id: string) => GENEL.find((x) => x.id === id);

// Sözlükteki bütün terimlerin kimlikleri
export const TUM = [...TERMS.map((t) => t.id), ...GENEL.map((t) => t.id), ...KISA.terimler.map((t) => t.id)];
