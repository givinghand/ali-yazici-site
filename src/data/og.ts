// Sayfa bazlı paylaşım görselleri (1200×630). `npm run cv` bu listeyi /og/<ad>/ sayfalarından
// public/og/<ad>.png olarak üretir; Base.astro dosya varsa kullanır, yoksa /og.png'ye düşer.
import { getCollection } from 'astro:content';
import { cv, slugify } from './site';
import { tools } from './tools';

export type OgCard = { key: string; kicker: string; title: string; sub: string; lang: 'tr' | 'en' };
export const ogKey = (path: string) => path.replace(/^\/+|\/+$/g, '').replace(/\//g, '-') || 'home';

export async function ogCards(): Promise<OgCard[]> {
  const c: OgCard[] = [
    { key: 'hakkimda', kicker: 'Hakkımda', title: 'İnşaat mühendisi. Sahadan masaya.', sub: 'Türkiye · Katar · Yeni Zelanda — 6+ yıl, 1B+ USD portföy', lang: 'tr' },
    { key: 'projeler', kicker: 'Proje dosyaları', title: '1 milyar doları aşan portföy.', sub: 'Yüksek yapı, otoyol, karma kullanım, depo raf sistemleri', lang: 'tr' },
    { key: 'araclar', kicker: 'Araçlar', title: 'Tarayıcıda çalışan mühendislik hesapları.', sub: 'Maliyet, hakediş, fiyat farkı — canlı TCMB verisiyle', lang: 'tr' },
    { key: 'yazilar', kicker: 'Yazılar', title: 'Saha notları ve maliyet analizleri.', sub: 'Planlama, hakediş, ihale ve kalite üzerine', lang: 'tr' },
    { key: 'en', kicker: 'Profile', title: 'Civil engineer. From site to desk.', sub: 'Türkiye · Qatar · New Zealand — 6+ years, USD 1B+ portfolio', lang: 'en' },
    { key: 'en-tools-asrs-turnkey', kicker: 'Tool · Cost · ASRS · Live data', title: 'ASRS turnkey cost engine', sub: 'Steel, automation, civil and software in one BOQ — live CBRT FX and CPI / PPI', lang: 'en' },
  ];
  for (const t of tools.filter((x) => x.status !== 'planned')) c.push({ key: `araclar-${t.slug}`, kicker: `Araç · ${t.tags.join(' · ')}`, title: t.name, sub: t.text.split(/[.:;]/)[0], lang: 'tr' });
  for (const p of await getCollection('yazilar', (p) => !p.data.draft)) c.push({ key: `yazilar-${p.id}`, kicker: `Yazı · ${p.data.category}`, title: p.data.title, sub: p.data.description, lang: 'tr' });
  for (const lang of ['tr', 'en'] as const) for (const e of cv[lang].experience as any[]) {
    c.push({ key: `${lang === 'tr' ? 'projeler' : 'en-projects'}-${slugify(e.org)}`, kicker: `${lang === 'tr' ? 'Proje dosyası' : 'Case file'} · ${e.org}`, title: e.project || e.org, sub: `${e.role} · ${e.place}`, lang });
  }
  return c;
}
