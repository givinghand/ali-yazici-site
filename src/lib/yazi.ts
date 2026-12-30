// Yazının istenen dildeki kaydı ve bağlantısı. Dosyalar src/content/yazilar/<dil>/<türkçe-ad>.md (Türkçe olan kökte).
import { getCollection, getEntry } from 'astro:content';
import { href, isX, ACIK, type Lang } from '../i18n';
export const yaziDil = (lang: Lang): Lang => (isX(lang) && !ACIK[lang].includes('yazilar') ? 'en' : lang);
export const yaziKimlik = (ad: string, lang: Lang) => { const d = yaziDil(lang); return d === 'tr' ? ad : `${d}/${ad}`; };
export const yaziBag = async (ad: string, lang: Lang): Promise<[string, string] | null> => { const p = await getEntry('yazilar', yaziKimlik(ad, lang)); return p ? [p.data.title, href(`/yazilar/${ad}`, lang)] : null; };
// Dildeki bütün yazılar ve yayınlar (eskiden yeniye değil, yeniden eskiye). Kimlik: Türkçede <ad>, öbürlerinde <dil>/<ad>
const dilde = (id: string, d: Lang) => (d === 'tr' ? !id.includes('/') : id.startsWith(`${d}/`));
export const adi = (id: string) => id.replace(/^[a-z]{2}\//, '');
export const yaziListe = async (lang: Lang) => (await getCollection('yazilar', (p) => !p.data.draft && dilde(p.id, yaziDil(lang)))).sort((a, b) => +b.data.date - +a.data.date);
// Gündem sayfası ve ana sayfa kutusu
export const gundemListe = async (lang: Lang) => (await yaziListe(lang)).filter((p) => p.data.tags.includes('gündem'));
export const yayinDil = (lang: Lang): Lang => (isX(lang) && !ACIK[lang].includes('yayinlar') ? 'en' : lang);
export const yayinListe = async (lang: Lang) => (await getCollection('yayinlar', (p) => !p.data.draft && dilde(p.id, yayinDil(lang)))).sort((a, b) => +b.data.date - +a.data.date);
