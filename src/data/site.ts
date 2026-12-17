import cv from './cv.json';
export { cv };
export const EMAIL = 'akyaz0261@gmail.com';
export const LINKEDIN = cv.links.linkedin;
// Sitenin herkese açık adresi (CV PDF'te yazar). Alan adı alınınca burayı güncelleyin.
export const PUBLIC_SITE = 'https://givinghand.github.io/ali-yazici-site';

export const fmtMonth = (ym: string | null, lang: 'tr' | 'en' = 'tr') => {
  if (!ym) return lang === 'tr' ? 'Halen' : 'Present';
  const [y, m] = ym.split('-');
  return `${m}/${y}`;
};
// CV'deki "şimdi" ayı; süreler buna göre hesaplanır
export const NOW = '2026-12';
export const months = (a: string, b: string | null) => {
  const [y1, m1] = a.split('-').map(Number);
  const [y2, m2] = (b || NOW).split('-').map(Number);
  return (y2 - y1) * 12 + (m2 - m1) + 1;
};
export const fmtDate = (d: Date, lang: 'tr' | 'en' = 'tr') =>
  d.toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const readMins = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 200));

// Türkçe karakterleri sadeleştirerek URL kısa adı üretir (Logos ve proje sayfaları ortak kullanır).
const TRMAP: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', Ç: 'c', Ğ: 'g', İ: 'i', Ö: 'o', Ş: 's', Ü: 'u' };
export const slugify = (s: string) => s.replace(/[çğıöşüÇĞİÖŞÜ]/g, (c) => TRMAP[c]).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
