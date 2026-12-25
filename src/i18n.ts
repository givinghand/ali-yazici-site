// Diller. TR ve EN sitenin tamamını taşır; DE/FR/ES/AR/RU ana sayfa, Hakkımda, proje dosyaları ve CV'yi taşır.
// Yeni dillerin metinleri src/data/i18n/<dil>.json içindedir:
//   ui: İngilizce arayüz metni → çeviri (bileşenlerdeki T('Türkçe', 'English') çağrıları buradan okunur)
//   cv: cv.json'daki İngilizce alanın yolu → [İngilizce metnin özeti, çeviri]; İngilizce metin değişirse
//       özet tutmaz ve o alan çeviri güncellenene kadar İngilizce gösterilir (derlemede uyarı verilir).
import { enSlug, trSlug } from './data/enslugs';
import { TERIM_EN, SABLON_EN, MALIYET_EN } from './data/adresler';
import de from './data/i18n/de.json';
import fr from './data/i18n/fr.json';
import es from './data/i18n/es.json';
import ar from './data/i18n/ar.json';
import ru from './data/i18n/ru.json';

export type Lang = 'tr' | 'en' | 'de' | 'fr' | 'es' | 'ar' | 'ru';
export type XLang = Exclude<Lang, 'tr' | 'en'>;
export const XLANGS: XLang[] = ['de', 'fr', 'es', 'ar', 'ru'];
export const LANGS: { code: Lang; name: string; locale: string; og: string; dir: 'ltr' | 'rtl' }[] = [
  { code: 'tr', name: 'Türkçe', locale: 'tr-TR', og: 'tr_TR', dir: 'ltr' },
  { code: 'en', name: 'English', locale: 'en-GB', og: 'en_US', dir: 'ltr' },
  { code: 'de', name: 'Deutsch', locale: 'de-DE', og: 'de_DE', dir: 'ltr' },
  { code: 'fr', name: 'Français', locale: 'fr-FR', og: 'fr_FR', dir: 'ltr' },
  { code: 'es', name: 'Español', locale: 'es-ES', og: 'es_ES', dir: 'ltr' },
  { code: 'ar', name: 'العربية', locale: 'ar', og: 'ar_AR', dir: 'rtl' },
  { code: 'ru', name: 'Русский', locale: 'ru-RU', og: 'ru_RU', dir: 'ltr' },
];
export const langInfo = (l: Lang) => LANGS.find((x) => x.code === l)!;
export const isX = (l: string): l is XLang => (XLANGS as string[]).includes(l);

type Pack = { ui: Record<string, string>; cv: Record<string, [string, string]>; countries?: Record<string, string> };
export const PACKS: Record<XLang, Pack> = { de, fr, es, ar, ru } as any;

// Eksik çeviriler derleme sonunda raporlanır (astro.config.mjs)
const miss: Set<string> = ((globalThis as any).__i18nMiss ||= new Set<string>());
export const ui = (lang: Lang, en: string) => {
  if (!isX(lang)) return en;
  const v = PACKS[lang].ui[en];
  if (v === undefined) miss.add(`${lang} ui: ${en}`);
  return v ?? en;
};
export const tt = (lang: Lang) => (tr: string, en: string) => (lang === 'tr' ? tr : ui(lang, en));
// Nesne biçimli etiket listeleri için: loc(lang, {..tr..}, {..en..})
export const loc = <T extends Record<string, string>>(lang: Lang, tr: T, en: T): T =>
  (lang === 'tr' ? tr : Object.fromEntries(Object.entries(en).map(([k, v]) => [k, ui(lang, v)])) as T);
export const locale = (l: Lang) => langInfo(l).locale;

const PAIRS: [string, string][] = [
  ['/', '/en'],
  ['/hakkimda', '/en/about'],
  ['/araclar', '/en/tools'],
  ['/araclar/asrs-anahtar-teslim', '/en/tools/asrs-turnkey'],
  ['/araclar/fiyat-farki', '/en/tools/price-escalation'],
  ['/araclar/kaba-yapi-maliyet', '/en/tools/structural-frame-cost'],
  ['/araclar/yapi-yaklasik-maliyet', '/en/tools/building-unit-cost'],
  ['/araclar/yapi-denetim-bedeli', '/en/tools/building-inspection-fee'],
  ['/yapi-maliyeti', '/en/building-cost'],
  ['/insaat-maliyet-endeksi', '/en/construction-cost-index'],
  ['/yazilar', '/en/posts'],
  ['/yayinlar', '/en/publications'],
  ['/rehber', '/en/guide'],
  ['/sozluk', '/en/glossary'],
  ['/sablonlar', '/en/templates'],
];
const PREFIX: [string, string][] = [['/projeler/', '/en/projects/'], ['/yazilar/', '/en/posts/'], ['/yayinlar/', '/en/publications/'], ['/insaat-maliyet-endeksi/', '/en/construction-cost-index/']];
// Terim, şablon ve maliyet sayfaları: Türkçe adres ↔ İngilizce adres (src/data/adresler.ts)
const SLUGS: [string, string, Record<string, string>][] = [['/sozluk/', '/en/glossary/', TERIM_EN], ['/sablonlar/', '/en/templates/', SABLON_EN], ['/yapi-maliyeti/', '/en/building-cost/', MALIYET_EN]];
const ters = (o: Record<string, string>, v: string) => Object.keys(o).find((k) => o[k] === v);

// Verilen yolun öbür dildeki (TR↔EN) karşılığı (bulunamazsa o dilin ana sayfası)
export function altOf(path: string, lang: Lang): string {
  const p = path.replace(/\/+$/, '') || '/';
  if (isX(lang)) return altOf(toTr(p), 'tr');
  // Yazılar: Türkçe ad ↔ İngilizce adres
  if (lang === 'tr' && p.startsWith('/yazilar/')) return '/en/posts/' + enSlug(p.slice(9));
  if (lang === 'en' && p.startsWith('/en/posts/')) return '/yazilar/' + trSlug(p.slice(10));
  for (const [a, b] of PAIRS) { if (lang === 'tr' && p === a) return b; if (lang === 'en' && p === b) return a; }
  for (const [a, b, m] of SLUGS) {
    if (lang === 'tr' && p.startsWith(a)) { const v = m[p.slice(a.length)]; if (v) return b + v; }
    if (lang === 'en' && p.startsWith(b)) { const v = ters(m, p.slice(b.length)); if (v) return a + v; }
  }
  for (const [a, b] of PREFIX) { if (lang === 'tr' && p.startsWith(a)) return b + p.slice(a.length); if (lang === 'en' && p.startsWith(b)) return a + p.slice(b.length); }
  return lang === 'tr' ? '/en' : '/';
}
// Herhangi bir dildeki yolun Türkçe karşılığı
function toTr(p: string): string {
  const m = p.match(/^\/(de|fr|es|ar|ru)(\/.*)?$/);
  if (m) { const r = m[2] || ''; return r.startsWith('/projects/') ? '/projeler/' + r.slice(10) : r === '/about' ? '/hakkimda' : '/'; }
  if (p === '/en' || p.startsWith('/en/')) return altOf(p, 'en');
  return p;
}
// Bir sayfanın tüm dillerdeki karşılıkları. Yeni diller yalnızca ana sayfa, Hakkımda ve proje dosyalarını taşır.
export function alternates(path: string, lang: Lang): Partial<Record<Lang, string>> {
  const p = path.replace(/\/+$/, '') || '/';
  const trp = lang === 'tr' ? p : toTr(p);
  // Genel inşaat terimlerinin yalnız Türkçe sayfası vardır
  if (trp.startsWith('/sozluk/') && !TERIM_EN[trp.slice(8)]) return { tr: trp };
  const out: Partial<Record<Lang, string>> = { tr: trp, en: altOf(trp, 'tr') };
  const proj = trp.startsWith('/projeler/') ? trp.slice(10) : null;
  if (trp === '/' || trp === '/hakkimda' || proj) for (const x of XLANGS) out[x] = proj ? `/${x}/projects/${proj}` : trp === '/' ? `/${x}` : `/${x}/about`;
  return out;
}
// Dile göre yol: href('/araclar/fiyat-farki', 'en') → '/en/tools/price-escalation'.
// Yeni dillerde karşılığı olmayan sayfalar İngilizce sürüme gider.
export const href = (trPath: string, lang: Lang) => {
  if (lang === 'tr') return trPath;
  if (isX(lang)) { const a = alternates(trPath, 'tr')[lang]; return a || altOf(trPath, 'tr'); }
  return altOf(trPath, 'tr');
};
// Dilin ana sayfası ve proje kökü
export const home = (l: Lang) => (l === 'tr' ? '/' : `/${l}`);
export const about = (l: Lang) => (l === 'tr' ? '/hakkimda' : `/${l}/about`);
export const projRoot = (l: Lang) => (l === 'tr' ? '/projeler' : `/${l}/projects`);
export const cvPdf = (l: Lang) => `/cv/Ali_Yazici_CV_${l.toUpperCase()}.pdf`;

// Yazı kategorileri (içerik şemasında Türkçe tutulur)
const CAT_EN: Record<string, string> = { 'Saha notları': 'Site notes', Maliyet: 'Cost', Planlama: 'Planning', Kalite: 'Quality', 'İSG': 'HSE', 'Dijital inşaat': 'Digital construction', Kariyer: 'Career', Duyuru: 'Announcement' };
export const catName = (c: string, lang: Lang) => (lang === 'tr' ? c : ui(lang, CAT_EN[c] || c));
