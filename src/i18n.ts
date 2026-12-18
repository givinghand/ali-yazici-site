// İki dil (TR/EN) aynı içeriği taşır; yalnızca çeviri farklıdır. Sayfa eşleri burada tutulur.
import { enSlug, trSlug } from './data/enslugs';
export type Lang = 'tr' | 'en';
export const tt = (lang: Lang) => (tr: string, en: string) => (lang === 'en' ? en : tr);

const PAIRS: [string, string][] = [
  ['/', '/en'],
  ['/araclar', '/en/tools'],
  ['/araclar/asrs-anahtar-teslim', '/en/tools/asrs-turnkey'],
  ['/araclar/fiyat-farki', '/en/tools/price-escalation'],
  ['/araclar/kaba-yapi-maliyet', '/en/tools/structural-frame-cost'],
  ['/araclar/yapi-yaklasik-maliyet', '/en/tools/building-unit-cost'],
  ['/yazilar', '/en/posts'],
  ['/yayinlar', '/en/publications'],
];
const PREFIX: [string, string][] = [['/projeler/', '/en/projects/'], ['/yazilar/', '/en/posts/'], ['/yayinlar/', '/en/publications/']];

// Verilen yolun öbür dildeki karşılığı (bulunamazsa o dilin ana sayfası)
export function altOf(path: string, lang: Lang): string {
  const p = path.replace(/\/+$/, '') || '/';
  // Yazılar: Türkçe ad ↔ İngilizce adres
  if (lang === 'tr' && p.startsWith('/yazilar/')) return '/en/posts/' + enSlug(p.slice(9));
  if (lang === 'en' && p.startsWith('/en/posts/')) return '/yazilar/' + trSlug(p.slice(10));
  for (const [a, b] of PAIRS) { if (lang === 'tr' && p === a) return b; if (lang === 'en' && p === b) return a; }
  for (const [a, b] of PREFIX) { if (lang === 'tr' && p.startsWith(a)) return b + p.slice(a.length); if (lang === 'en' && p.startsWith(b)) return a + p.slice(b.length); }
  return lang === 'tr' ? '/en' : '/';
}
// Dile göre yol: href('/araclar/fiyat-farki', 'en') → '/en/tools/price-escalation'
export const href = (trPath: string, lang: Lang) => (lang === 'tr' ? trPath : altOf(trPath, 'tr'));

// Yazı kategorileri (içerik şemasında Türkçe tutulur)
const CAT_EN: Record<string, string> = { 'Saha notları': 'Site notes', Maliyet: 'Cost', Planlama: 'Planning', Kalite: 'Quality', 'İSG': 'HSE', 'Dijital inşaat': 'Digital construction', Kariyer: 'Career', Duyuru: 'Announcement' };
export const catName = (c: string, lang: Lang) => (lang === 'en' ? CAT_EN[c] || c : c);
