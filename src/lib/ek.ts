// Haftalık arama taramasının sayfaya özel ek içeriği (src/data/seo-ek.json). Okuma sayfaları bunu kendi
// gövdesine alır (ek bölümler ve sorular kapanıştan önce gelsin); öbür sayfalarda Base sona ekler.
import seoEk from '../data/seo-ek.json';

export type Ek = { title?: string; description?: string; sections?: { heading: string; paragraphs: string[] }[]; faq?: { q: string; a: string }[]; related?: { h: string; ad: string }[] };
const TABAN = import.meta.env.BASE_URL.replace(/\/$/, '');
export const ekBul = (yol: string): Ek | undefined => (seoEk as Record<string, Ek>)[yol.slice(TABAN.length).replace(/\/$/, '') || '/'];

const kacis = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const ekBolum = (ek?: Ek) => (ek?.sections || []).map((s) => `<h2>${kacis(s.heading)}</h2>${s.paragraphs.map((p) => `<p>${kacis(p)}</p>`).join('')}`).join('');
export const ekSoru = (ek?: Ek): [string, string][] => (ek?.faq || []).map((f) => [f.q, f.a]);
export const ekBag = (ek?: Ek): [string, string][] => (ek?.related || []).map((x) => [x.ad, `${TABAN}${x.h}/`]);
