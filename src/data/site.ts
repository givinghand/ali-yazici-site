import cvRaw from './cv.json';
import { PACKS, XLANGS, ui, tt, locale, type Lang } from '../i18n';
// Yeni dillerin CV verisi: İngilizce sürümün kopyası, çevrilmiş alanlar src/data/i18n/<dil>.json'dan.
// Her çeviri, çevrildiği İngilizce metnin özetini (hash) taşır; İngilizce değişmişse o alan İngilizce kalır.
export const hash = (s: string) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(16).padStart(8, '0'); };
const cv: any = cvRaw;
const miss: Set<string> = ((globalThis as any).__i18nMiss ||= new Set<string>());
for (const L of XLANGS) {
  const pack = PACKS[L];
  const walk = (v: any, p: string): any => {
    if (typeof v === 'string') {
      const tr = pack.cv[p];
      if (tr && tr[0] === hash(v)) return tr[1];
      if (tr) miss.add(`${L} cv (İngilizce değişti): ${p}`);
      return v;
    }
    if (Array.isArray(v)) return v.map((x, i) => walk(x, p ? `${p}.${i}` : String(i)));
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x, p ? `${p}.${k}` : k)]));
    return v;
  };
  cv[L] = walk(cv.en, '');
  cv[L].lang = L;
  for (const c of Object.keys(cv.countries)) cv.countries[c][L] = pack.countries?.[c] || cv.countries[c].en;
}
// Göstergelerdeki "auto" alanları deneyimlerden hesaplanır: bütçe = budget_eur, tasarruf = saving_eur, ekip = team toplamı.
for (const L of ['tr', 'en', ...XLANGS] as Lang[]) {
  const ex = cv[L].experience as any[];
  const budget = ex.reduce((s, e) => s + (e.budget_eur || 0), 0);
  const team = ex.reduce((s, e) => s + (e.team || 0), 0);
  const saving = ex.reduce((s, e) => s + (e.saving_eur || 0), 0);
  for (const m of cv[L].metrics) {
    if (m.auto === 'budget') { m.value = Math.floor(budget / 1e8) / 10; m.dec = 1; m.suffix = L === 'tr' ? ' mlr EUR+' : ui(L, 'B+ EUR'); }
    if (m.auto === 'saving') { m.value = Math.round(saving / 1e5) / 10; m.dec = 1; m.suffix = L === 'tr' ? ' mn EUR+' : ui(L, 'M+ EUR'); }
    if (m.auto === 'team') { m.value = team; m.suffix = '+'; }
  }
  // Metinlerdeki toplamlar da aynı hesaptan gelir: {butce} = 2,8 · {butceM} = 2800 (milyon) · {tasarruf} = 9,8 · {yil} = 6+ (ilk gösterge)
  const say = (n: number) => (['en', 'ar'].includes(L) ? String(n) : String(n).replace('.', ','));
  const yer: Record<string, string> = { butce: say(Math.floor(budget / 1e8) / 10), butceM: String(Math.floor(budget / 1e8) * 100), tasarruf: say(Math.round(saving / 1e5) / 10), yil: `${cv[L].metrics[0].value}${cv[L].metrics[0].suffix}` };
  const doldur = (s: string) => s.replace(/\{(butce|butceM|tasarruf|yil)\}/g, (_, k) => yer[k]);
  cv[L].summary = doldur(cv[L].summary);
  for (const h of cv[L].highlights) h.text = doldur(h.text);
}
export { cv };
export const EMAIL = 'akyaz0261@gmail.com';
export const LINKEDIN = cv.links.linkedin;
// Kişinin başka sitelerdeki profilleri (yapısal veride sameAs): cv.json links alanına eklenen her adres buraya gelir
export const SAME_AS: string[] = Object.values(cv.links as Record<string, string>).filter((u) => /^https:\/\//.test(u));
// Görünen profil bağlantıları (alt bilgi ve iletişim); adresi boş olan gösterilmez
export const PROFILES = ([['LinkedIn', 'linkedin'], ['Instagram', 'instagram'], ['Facebook', 'facebook'], ['YouTube', 'youtube'], ['ORCID', 'orcid']] as const)
  .map(([name, k]) => ({ name, url: (cv.links as Record<string, string>)[k] })).filter((p) => p.url);
// Sitenin herkese açık adresi (yapısal veri, llms.txt, CV PDF). Yayın derlemesinde GitHub Pages ayarından gelir
// (SITE_URL + BASE_PATH); yerel derlemede ve github.io'dan derlenirse kendi alan adı kullanılır.
const SITE_ENV = (import.meta.env.SITE || '').replace(/\/$/, '');
const BASE_ENV = import.meta.env.BASE_URL.replace(/\/$/, '');
export const PUBLIC_SITE = SITE_ENV && !/localhost/.test(SITE_ENV) && !SITE_ENV.endsWith('github.io') ? SITE_ENV + BASE_ENV : 'https://alikyazici.com';
// Kişi varlığının tek kimliği: tüm sayfalardaki yapısal veri yazar olarak buna bağlanır
export const PERSON_ID = PUBLIC_SITE + '/#person';

// Projenin diğer tarafı (cv.json client): işveren ya da firmanın bağlı olduğu ana şirket. Logosu public/logos/<kısa-ad>.
export const clientOf = (e: any, lang: Lang): { name: string; label: string; slug: string } | null =>
  e.client ? { name: e.client.name, label: e.client.rel === 'parent' ? tt(lang)('Ana şirket', 'Parent company') : tt(lang)('İşveren', 'Client'), slug: slugify(e.client.name) } : null;
export const fmtMonth = (ym: string | null, lang: Lang = 'tr') => {
  if (!ym) return lang === 'tr' ? 'Halen' : ui(lang, 'Present');
  const [y, m] = ym.split('-');
  return `${m}/${y}`;
};
// Derlemenin yapıldığı ay (İstanbul); süren işlerin süresi ve "bugün" çizgileri buna göre hesaplanır
export const NOW = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', timeZone: 'Europe/Istanbul' }).format(new Date()).slice(0, 7);
export const months = (a: string, b: string | null) => {
  const [y1, m1] = a.split('-').map(Number);
  const [y2, m2] = (b || NOW).split('-').map(Number);
  return (y2 - y1) * 12 + (m2 - m1) + 1;
};
export const fmtDate = (d: Date, lang: Lang = 'tr') =>
  d.toLocaleDateString(locale(lang), { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const readMins = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 200));

// Türkçe karakterleri sadeleştirerek URL kısa adı üretir (Logos ve proje sayfaları ortak kullanır).
const TRMAP: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', Ç: 'c', Ğ: 'g', İ: 'i', Ö: 'o', Ş: 's', Ü: 'u' };
export const slugify = (s: string) => s.replace(/[çğıöşüÇĞİÖŞÜ]/g, (c) => TRMAP[c]).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
