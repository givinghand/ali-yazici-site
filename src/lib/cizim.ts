import CIZIM from '../data/sozluk-cizim.json';
import { PUBLIC_SITE, PERSON_ID } from '../data/site';
const C = CIZIM as Record<string, string>;
export const cizimVar = (id: string) => !!C[id];
export const cizimAlt = (id: string) => C[id];
// Terim çiziminin görsel arama kaydı
export const cizimLd = (id: string) => ({ '@type': 'ImageObject', '@id': `${PUBLIC_SITE}/sozluk/${id}/#cizim`, contentUrl: `${PUBLIC_SITE}/sozluk/${id}.png`, caption: C[id], width: 1200, height: 630, creator: { '@id': PERSON_ID }, representativeOfPage: true });
