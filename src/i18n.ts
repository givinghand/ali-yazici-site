// Diller. Her sayfa yedi dilde vardır; yeni sayfa eklenince yedi dilde yazılır.
// DE/FR/ES/AR/RU metinleri src/data/i18n/<dil>.json içindedir:
//   ui: İngilizce arayüz metni → çeviri (bileşenlerdeki T('Türkçe', 'English') çağrıları buradan okunur)
//   cv: cv.json'daki İngilizce alanın yolu → [İngilizce metnin özeti, çeviri]; İngilizce metin değişirse
//       özet tutmaz ve o alan çeviri güncellenene kadar İngilizce gösterilir (derlemede uyarı verilir).
import { enSlug, trSlug } from './data/enslugs';
import { TERIM_EN, SABLON_EN, MALIYET_EN, KONU_EN, GRUP_EN, SOZLUK_EN } from './data/adresler';
import { cevir, duz, sayiBicim, type Cumle } from './lib/cumle';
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
const YAZ: Record<string, (s: string) => string> = {};
export const ui = (lang: Lang, en: string | Cumle): string => {
  if (!isX(lang)) return duz(en);
  return cevir(en, (k) => PACKS[lang].ui[k], (YAZ[lang] ||= sayiBicim(yerel(lang))), (k) => miss.add(`${lang} ui: ${k}`));
};
type Ceviri = { (tr: string, en: string | Cumle): string; <V>(tr: V, en: V): V };
export const tt = (lang: Lang) => ((tr: any, en: any) => (lang === 'tr' ? tr : typeof en === 'string' || (en && en.k !== undefined && Array.isArray(en.a)) ? ui(lang, en) : kopya(lang, tr, en))) as Ceviri;
// {tr, en} kaydının sayfa dilindeki kopyası; İngilizce taraftaki bütün metinler çevrilir
export const kopya = <V>(lang: Lang, tr: V, en: V): V => {
  if (lang === 'tr') return tr;
  if (lang === 'en') return en;
  const c = (v: any): any => (typeof v === 'string' ? (/^(https?:|\/)/.test(v) ? v : ui(lang, v)) : Array.isArray(v) ? v.map(c) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, c(x)])) : v);
  return c(en);
};
// Nesne biçimli etiket listeleri için: loc(lang, {..tr..}, {..en..})
export const loc = <T extends Record<string, string>>(lang: Lang, tr: T, en: T): T =>
  (lang === 'tr' ? tr : Object.fromEntries(Object.entries(en).map(([k, v]) => [k, ui(lang, v)])) as T);
export const locale = (l: Lang) => langInfo(l).locale;
// Sayı ve tarih yazımı: Arapçada da batı rakamları kullanılır
export const yerel = (l: Lang) => (l === 'ar' ? 'ar-u-nu-latn' : locale(l));
// Ondalık virgül kullanan diller
export const virgul = (l: Lang) => l !== 'en' && l !== 'ar';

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
  ['/gundem', '/en/news'],
  ['/yayinlar', '/en/publications'],
  ['/rss.xml', '/en/rss.xml'],
  ['/danismanlik', '/en/consulting'],
  ['/sozluk', '/en/glossary'],
  ['/sozluk/yapi-malzemeleri', '/en/glossary/building-materials'],
  ['/sablonlar', '/en/templates'],
  ['/mevzuat', '/en/codes'],
  ['/mevzuat/ornek-kaba-yapi-sartnamesi', '/en/codes/sample-structural-works-specification'],
  ['/mevzuat/ornek-celik-yapi-sartnamesi', '/en/codes/sample-steel-works-specification'],
  ['/mevzuat/tbdy-2018-deprem-yonetmeligi', '/en/codes/tbdy-2018-earthquake-code'],
  ['/mevzuat/ts-500-betonarme-standardi', '/en/codes/ts-500-concrete-standard'],
  ['/mevzuat/celik-yapilar-yonetmeligi', '/en/codes/steel-structures-regulation'],
  ['/mevzuat/fem-9221-istif-makinesi', '/en/codes/fem-9221-stacker-crane'],
  ['/mevzuat/betonarme-isleri-sartnamesi', '/en/codes/concrete-works-specification'],
  ['/mevzuat/kargir-isleri-sartnamesi', '/en/codes/masonry-works-specification'],
  ['/mevzuat/teknik-sartname-listesi', '/en/codes/technical-specification-list'],
  ['/mevzuat/ilbank-teknik-sartname-listesi', '/en/codes/ilbank-specification-list'],
  ['/mevzuat/kgm-karayolu-sartnameleri', '/en/codes/highway-specifications'],
  ['/mevzuat/dsi-teknik-sartnameleri', '/en/codes/dsi-specifications'],
  ['/mevzuat/emlak-konut-ihale-sartnamesi', '/en/codes/emlak-konut-tender-specification'],
  ['/mevzuat/toki-ihale-sartnamesi', '/en/codes/toki-tender-specification'],
  ['/mevzuat/ts-en-13670-beton-yapimi', '/en/codes/en-13670-concrete-execution'],
  ['/mevzuat/ts-en-206-beton-siniflari', '/en/codes/en-206-concrete-specification'],
  ['/mevzuat/ts-708-donati-celigi', '/en/codes/ts-708-reinforcing-steel'],
  ['/mevzuat/ts-498-yuk-degerleri', '/en/codes/ts-498-design-loads'],
  ['/mevzuat/eurocode-2-betonarme', '/en/codes/eurocode-2-concrete'],
  ['/mevzuat/eurocode-3-celik', '/en/codes/eurocode-3-steel'],
  ['/mevzuat/ts-en-1090-2-celik-imalat', '/en/codes/en-1090-2-steel-execution'],
  ['/mevzuat/ts-en-10025-yapi-celigi', '/en/codes/en-10025-structural-steel'],
  ['/mevzuat/jrc-eurocode-yayinlari', '/en/codes/jrc-eurocode-publications'],
  ['/mevzuat/ts-en-15512-raf-tasarimi', '/en/codes/en-15512-racking-design'],
  ['/mevzuat/ts-en-15620-raf-toleranslari', '/en/codes/en-15620-racking-tolerances'],
  ['/mevzuat/ts-en-15635-raf-bakimi', '/en/codes/en-15635-racking-maintenance'],
  ['/mevzuat/ts-en-15878-raf-terimleri', '/en/codes/en-15878-racking-terms'],
  ['/mevzuat/fem-9831-raf-bosluklari', '/en/codes/fem-9831-racking-clearances'],
  ['/mevzuat/fem-102-raf-kilavuzlari', '/en/codes/fem-102-racking-guides'],
  ['/mevzuat/hafif-celik-yonetmeligi', '/en/codes/light-steel-regulation'],
  ['/mevzuat/zemin-etudu-uygulama-esaslari', '/en/codes/soil-investigation-rules'],
  ['/mevzuat/deprem-tehlike-haritasi', '/en/codes/earthquake-hazard-map'],
  ['/mevzuat/kiyi-liman-deprem-yonetmeligi', '/en/codes/coastal-port-seismic-code'],
  ['/mevzuat/celik-yapilar-uygulama-kilavuzu', '/en/codes/steel-code-guide'],
  ['/mevzuat/yangin-yonetmeligi-kilavuzu', '/en/codes/fire-regulation-guide'],
  ['/mevzuat/gurultu-yonetmeligi', '/en/codes/building-noise-regulation'],
  ['/mevzuat/enerji-performansi-yonetmeligi', '/en/codes/energy-performance-regulation'],
  ['/mevzuat/yapi-malzemeleri-yonetmeligi', '/en/codes/construction-products-regulation'],
  ['/mevzuat/ilbank-statik-betonarme-sartnamesi', '/en/codes/ilbank-structural-design-specification'],
  ['/mevzuat/ilbank-zemin-etut-sartnamesi', '/en/codes/ilbank-soil-investigation-specification'],
  ['/mevzuat/ilbank-mimari-proje-sartnamesi', '/en/codes/ilbank-architectural-design-specification'],
  ['/mevzuat/ilbank-elektrik-otomasyon-sartnamesi', '/en/codes/ilbank-electrical-automation-specification'],
  ['/mevzuat/fem-9222-kabul-ve-kullanilabilirlik', '/en/codes/fem-9222-acceptance-availability'],
  ['/mevzuat/fem-9311-istif-makinesi-celik-yapisi', '/en/codes/fem-9311-crane-structure'],
  ['/mevzuat/fem-9512-mekanizma-sinifi', '/en/codes/fem-9512-mechanism-classes'],
  ['/mevzuat/fem-9754-mini-load-emniyet-kurallari', '/en/codes/fem-9754-miniload-safety'],
  ['/mevzuat/fem-9832-mini-load-toleranslari', '/en/codes/fem-9832-miniload-tolerances'],
  ['/mevzuat/fem-9871-kontrol-defteri', '/en/codes/fem-9871-logbook'],
  ['/mevzuat/fem-9881-tahrik-secimi', '/en/codes/fem-9881-drive-selection'],
  ['/mevzuat/yangin-yonetmeligi', '/en/codes/fire-protection-regulation'],
  ['/mevzuat/su-yalitimi-yonetmeligi', '/en/codes/waterproofing-regulation'],
  ['/mevzuat/planli-alanlar-imar-yonetmeligi', '/en/codes/zoning-regulation'],
  ['/mevzuat/yapi-denetimi-yonetmeligi', '/en/codes/building-inspection-regulation'],
  ['/mevzuat/yapim-isleri-genel-sartnamesi', '/en/codes/general-conditions-construction'],
];
const PREFIX: [string, string][] = [['/projeler/', '/en/projects/'], ['/yazilar/', '/en/posts/'], ['/yayinlar/', '/en/publications/'], ['/insaat-maliyet-endeksi/', '/en/construction-cost-index/']];
// Terim, şablon, maliyet ve yazı kategorisi sayfaları: Türkçe adres ↔ İngilizce adres (src/data/adresler.ts)
const SLUGS: [string, string, Record<string, string>][] = [['/sozluk/yapi-malzemeleri/', '/en/glossary/building-materials/', GRUP_EN], ['/sozluk/konu/', '/en/glossary/topic/', SOZLUK_EN], ['/sozluk/', '/en/glossary/', TERIM_EN], ['/sablonlar/', '/en/templates/', SABLON_EN], ['/yapi-maliyeti/', '/en/building-cost/', MALIYET_EN], ['/yazilar/konu/', '/en/posts/topic/', KONU_EN]];
const ters = (o: Record<string, string>, v: string) => Object.keys(o).find((k) => o[k] === v);

// Verilen yolun öbür dildeki (TR↔EN) karşılığı (bulunamazsa o dilin ana sayfası)
export function altOf(path: string, lang: Lang): string {
  const p = path.replace(/\/+$/, '') || '/';
  if (isX(lang)) return altOf(toTr(p), 'tr');
  for (const [a, b, m] of SLUGS) {
    if (lang === 'tr' && p.startsWith(a)) { const v = m[p.slice(a.length)]; if (v) return b + v; }
    if (lang === 'en' && p.startsWith(b)) { const v = ters(m, p.slice(b.length)); if (v) return a + v; }
  }
  // Yazılar: Türkçe ad ↔ İngilizce adres
  if (lang === 'tr' && p.startsWith('/yazilar/')) return '/en/posts/' + enSlug(p.slice(9));
  if (lang === 'en' && p.startsWith('/en/posts/')) return '/yazilar/' + trSlug(p.slice(10));
  for (const [a, b] of PAIRS) { if (lang === 'tr' && p === a) return b; if (lang === 'en' && p === b) return a; }
  for (const [a, b] of PREFIX) { if (lang === 'tr' && p.startsWith(a)) return b + p.slice(a.length); if (lang === 'en' && p.startsWith(b)) return a + p.slice(b.length); }
  return lang === 'tr' ? '/en' : '/';
}
// Herhangi bir dildeki yolun Türkçe karşılığı
function toTr(p: string): string {
  const m = p.match(/^\/(de|fr|es|ar|ru)(\/.*)?$/);
  if (m) return m[2] ? altOf('/en' + m[2], 'en') : '/';
  if (p === '/en' || p.startsWith('/en/')) return altOf(p, 'en');
  return p;
}
// Ek dillerde sayfası hazır bölümler (Türkçe adresin ilk parçası). Ek diller İngilizce adresin son parçasını kullanır: /de/glossary/column
const HEP = ['', 'hakkimda', 'projeler'];
const HEPSI = [...HEP, 'sozluk', 'araclar', 'yazilar', 'yayinlar', 'gundem', 'sablonlar', 'danismanlik', 'yapi-maliyeti', 'insaat-maliyet-endeksi', 'mevzuat', 'rss.xml'];
export const ACIK: Record<XLang, string[]> = { de: HEPSI, fr: HEPSI, es: HEPSI, ar: HEPSI, ru: HEPSI };
// Bir sayfanın tüm dillerdeki karşılıkları
export function alternates(path: string, lang: Lang): Partial<Record<Lang, string>> {
  const p = path.replace(/\/+$/, '') || '/';
  const trp = lang === 'tr' ? p : toTr(p);
  const out: Partial<Record<Lang, string>> = { tr: trp, en: altOf(trp, 'tr') };
  const kok = trp.split('/')[1];
  for (const x of XLANGS) if (ACIK[x].includes(kok)) out[x] = `/${x}` + out.en!.slice(3);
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
