import { ZEMIN } from './zemin';
import { BETON } from './beton';
import { STATIK } from './statik';
import { MIMARI } from './mimari';
import { IMAR } from './imar';
import { HESAP } from './hesap';
import type { Genel } from './tip';
export const GENEL_GRUP = [
  { id: 'zemin', tr: 'Zemin ve temel' },
  { id: 'beton', tr: 'Beton ve donatı' },
  { id: 'statik', tr: 'Taşıyıcı sistem ve deprem' },
  { id: 'mimari', tr: 'Duvar, yalıtım ve ince işler' },
  { id: 'imar', tr: 'İmar, tapu ve ruhsat' },
  { id: 'hesap', tr: 'Ölçü, hesap ve şantiye' },
];
export const GENEL: Genel[] = [...ZEMIN, ...BETON, ...STATIK, ...MIMARI, ...IMAR, ...HESAP];
export const genel = (id: string) => GENEL.find((x) => x.id === id);
