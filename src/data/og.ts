// Sayfa bazlı paylaşım görselleri (1200×630). `npm run cv` bu listeyi /og/<ad>/ sayfalarından
// public/og/<ad>.png olarak üretir; Base.astro dosya varsa kullanır, yoksa /og.png'ye düşer.
import { getCollection } from 'astro:content';
import { cv, slugify } from './site';
import { tools } from './tools';
import { catName } from '../i18n';
import { enSlug } from './enslugs';

export type OgCard = { key: string; kicker: string; title: string; sub: string; lang: 'tr' | 'en' };
export const ogKey = (path: string) => path.replace(/^\/+|\/+$/g, '').replace(/\//g, '-') || 'home';

export async function ogCards(): Promise<OgCard[]> {
  const c: OgCard[] = [
    { key: 'araclar', kicker: 'Araçlar', title: 'Tarayıcıda çalışan mühendislik hesapları.', sub: 'Maliyet, hakediş, fiyat farkı — canlı TCMB ve TÜİK verisiyle', lang: 'tr' },
    { key: 'en-tools', kicker: 'Tools', title: 'Engineering calculations in your browser.', sub: 'Cost, progress payments, price escalation — live CBRT and TurkStat data', lang: 'en' },
    { key: 'yazilar', kicker: 'Yazılar', title: 'Saha notları ve maliyet analizleri.', sub: 'Planlama, hakediş, ihale ve kalite üzerine', lang: 'tr' },
    { key: 'en-posts', kicker: 'Posts', title: 'Site notes and cost analysis.', sub: 'On planning, progress payments, tendering and quality', lang: 'en' },
    { key: 'en', kicker: 'Profile', title: 'A civil engineer from site to office.', sub: 'Türkiye · Qatar · New Zealand — 6+ years, USD 1B+ portfolio', lang: 'en' },
  ];
  const toolPath: Record<string, string> = { 'asrs-anahtar-teslim': 'asrs-turnkey', 'fiyat-farki': 'price-escalation', 'kaba-yapi-maliyet': 'structural-frame-cost', 'yapi-yaklasik-maliyet': 'building-unit-cost' };
  for (const t of tools.filter((x) => x.status !== 'planned')) {
    c.push({ key: `araclar-${t.slug}`, kicker: `Araç · ${t.tr.tags.join(' · ')}`, title: t.tr.name, sub: t.tr.text.split(/[.:;]/)[0], lang: 'tr' });
    c.push({ key: `en-tools-${toolPath[t.slug]}`, kicker: `Tool · ${t.en.tags.join(' · ')}`, title: t.en.name, sub: t.en.text.split(/[.:;]/)[0], lang: 'en' });
  }
  for (const p of await getCollection('yazilar', (p) => !p.data.draft)) {
    const en = p.id.startsWith('en/');
    c.push({ key: en ? `en-posts-${enSlug(p.id)}` : `yazilar-${p.id}`, kicker: `${en ? 'Post' : 'Yazı'} · ${catName(p.data.category, en ? 'en' : 'tr')}`, title: p.data.title, sub: p.data.description, lang: en ? 'en' : 'tr' });
  }
  for (const lang of ['tr', 'en'] as const) for (const e of cv[lang].experience as any[]) {
    c.push({ key: `${lang === 'tr' ? 'projeler' : 'en-projects'}-${slugify(e.org)}`, kicker: `${lang === 'tr' ? 'Proje dosyası' : 'Case file'} · ${e.org}`, title: e.project || e.org, sub: `${e.role} · ${e.place}`, lang });
  }
  return c;
}
