// Kısa sözlük maddelerinin ayrıntılı metni: src/data/kisa-zengin/*.txt
// Biçim: "@kimlik", altında her dil için dil kodu satırı ve "H metin" satırları.
// U açıklama, N adım, H sık hata, O teknik ofis notu, T tasarruf noktası, Q soru | cevap, S gündelik benzetme
import type { Lang } from '../i18n';

export interface Zengin { u: string; n: string[]; h: string; o: string; t: string; f: [string, string][]; s: string }
const DIL = ['tr', 'en', 'de', 'fr', 'es', 'ar', 'ru'];
const ham = import.meta.glob<string>('../data/kisa-zengin/*.txt', { eager: true, query: '?raw', import: 'default' });
const hepsi = new Map<string, Zengin>();
for (const [dosya, metin] of Object.entries(ham)) {
  let id = '', z: Zengin | undefined;
  for (const satir of metin.split('\n').map((x) => x.trim()).filter(Boolean)) {
    if (satir.startsWith('@')) { id = satir.slice(1); z = undefined; continue; }
    if (DIL.includes(satir)) {
      if (hepsi.has(`${id}/${satir}`)) throw new Error(`${dosya}: ${id} ${satir} 2 kez`);
      hepsi.set(`${id}/${satir}`, (z = { u: '', n: [], h: '', o: '', t: '', f: [], s: '' }));
      continue;
    }
    const tur = satir[0], m = satir.slice(2).trim();
    if (!z || satir[1] !== ' ' || !m) throw new Error(`${dosya} ${id}: bozuk satır: ${satir}`);
    if (tur === 'U') z.u = m;
    else if (tur === 'N') z.n.push(m);
    else if (tur === 'H') z.h = m;
    else if (tur === 'O') z.o = m;
    else if (tur === 'T') z.t = m;
    else if (tur === 'S') z.s = m;
    else if (tur === 'Q') { const [q, a] = m.split(' | '); if (!a) throw new Error(`${dosya} ${id}: cevapsız soru: ${m}`); z.f.push([q, a]); }
    else throw new Error(`${dosya} ${id}: bilinmeyen tür: ${satir}`);
  }
}
export const zengin = (id: string, lang: Lang) => hepsi.get(`${id}/${lang}`);
