// Sayfa bazlı paylaşım görselleri (1200×630). `npm run og` bu listeyi /og/<ad>/ sayfalarından
// public/og/<ad>.png olarak üretir; Base.astro dosya varsa kullanır, yoksa /og.png'ye düşer.
import { getCollection } from 'astro:content';
import { cv, slugify } from './site';
import { tools } from './tools';
import { HEPSI, konuAd, metin } from '../lib/konu';
import { KONU_EN } from './adresler';
import { TUM } from './genel';
import { enSlug } from './enslugs';

export type OgCard = { key: string; kicker: string; title: string; sub: string; lang: 'tr' | 'en' };
export const ogKey = (path: string) => path.replace(/^\/+|\/+$/g, '').replace(/\//g, '-') || 'home';

export async function ogCards(): Promise<OgCard[]> {
  const c: OgCard[] = [
    { key: 'araclar', kicker: 'Araçlar', title: 'Tarayıcıda çalışan mühendislik hesapları.', sub: 'Maliyet, hakediş, fiyat farkı — canlı TCMB ve TÜİK verisiyle', lang: 'tr' },
    { key: 'en-tools', kicker: 'Tools', title: 'Engineering calculations in your browser.', sub: 'Cost, progress payments, price escalation — live CBRT and TurkStat data', lang: 'en' },
    { key: 'yazilar', kicker: 'Yazılar', title: 'Saha notları ve maliyet analizleri.', sub: 'Planlama, hakediş, ihale ve kalite üzerine', lang: 'tr' },
    { key: 'en-posts', kicker: 'Posts', title: 'Site notes and cost analysis.', sub: 'On planning, progress payments, tendering and quality', lang: 'en' },
    { key: 'en', kicker: 'alikyazici.com', title: 'Calculate. Learn. Apply.', sub: 'Free calculators, practical posts, Excel templates and technical papers on construction cost and site management', lang: 'en' },
    { key: 'danismanlik', kicker: 'Danışmanlık', title: 'İnşaat projelerinde danışmanlık.', sub: 'Teklif, metraj, hakediş, iş programı, taşeron sözleşmesi ve otomatik depo', lang: 'tr' },
    { key: 'en-consulting', kicker: 'Consulting', title: 'Consulting for construction projects.', sub: 'Bids, take-off, progress payments, scheduling, subcontracts and automated warehouses', lang: 'en' },
    { key: 'sozluk', kicker: 'Sözlük', title: 'İnşaat sözlüğü.', sub: `Temelden iskâna ${TUM.length} terim: tanım, çizim, örnek ve şantiyeden püf noktası`, lang: 'tr' },
    { key: 'en-glossary', kicker: 'Glossary', title: 'Construction glossary.', sub: `${TUM.length} terms from foundation to occupancy permit: meaning, drawing, example and site tip`, lang: 'en' },
    { key: 'sablonlar', kicker: 'Şablonlar', title: 'Ücretsiz inşaat Excel şablonları.', sub: 'Hakediş, günlük rapor, döküm kontrolü, nakit akışı, EVM, ek iş, RFI', lang: 'tr' },
    { key: 'en-templates', kicker: 'Templates', title: 'Free construction Excel templates.', sub: 'Payments, daily report, pre-pour checks, cash flow, EVM, variations, RFIs', lang: 'en' },
    { key: 'yapi-maliyeti', kicker: 'Yapı maliyeti', title: 'Ev ve bina yapmak kaça mal olur?', sub: '100, 150, 200, 300 m² ev, apartman ve villa için resmî birim maliyetle hesap', lang: 'tr' },
    { key: 'en-building-cost', kicker: 'Building cost', title: 'What does it cost to build in Türkiye?', sub: 'Houses from 100 to 300 m², apartments and villas, from official unit costs', lang: 'en' },
    { key: 'insaat-maliyet-endeksi', kicker: 'Maliyet endeksi', title: 'İnşaat maliyetlerinde aylık değişim.', sub: 'Çimento, demir, kereste ve akaryakıttaki aylık ve yıllık değişim', lang: 'tr' },
    { key: 'en-construction-cost-index', kicker: 'Cost index', title: 'Monthly changes in construction costs.', sub: 'Monthly and yearly change in cement, steel, timber and fuel', lang: 'en' },
  ];
  const toolPath: Record<string, string> = { 'asrs-anahtar-teslim': 'asrs-turnkey', 'fiyat-farki': 'price-escalation', 'kaba-yapi-maliyet': 'structural-frame-cost', 'yapi-yaklasik-maliyet': 'building-unit-cost', 'yapi-denetim-bedeli': 'building-inspection-fee' };
  for (const t of tools.filter((x) => x.status !== 'planned')) {
    c.push({ key: `araclar-${t.slug}`, kicker: `Araç · ${t.tr.tags.join(' · ')}`, title: t.tr.name, sub: t.tr.text.split(/[.:;]/)[0], lang: 'tr' });
    c.push({ key: `en-tools-${toolPath[t.slug]}`, kicker: `Tool · ${t.en.tags.join(' · ')}`, title: t.en.name, sub: t.en.text.split(/[.:;]/)[0], lang: 'en' });
  }
  for (const p of await getCollection('yazilar', (p) => !p.data.draft && (!p.id.includes('/') || p.id.startsWith('en/')))) {
    const en = p.id.startsWith('en/');
    c.push({ key: en ? `en-posts-${enSlug(p.id)}` : `yazilar-${p.id}`, kicker: `${en ? 'Post' : 'Yazı'} · ${konuAd(p.id, en ? 'en' : 'tr')}`, title: p.data.title, sub: p.data.description, lang: en ? 'en' : 'tr' });
  }
  for (const k of HEPSI) for (const lang of ['tr', 'en'] as const) c.push({ key: lang === 'tr' ? `yazilar-konu-${k.yol}` : `en-posts-topic-${KONU_EN[k.yol]}`, kicker: lang === 'tr' ? 'Yazılar' : 'Posts', title: metin(k, lang).ad, sub: metin(k, lang).soz, lang });
  for (const lang of ['tr', 'en'] as const) for (const e of cv[lang].experience as any[]) {
    c.push({ key: `${lang === 'tr' ? 'projeler' : 'en-projects'}-${slugify(e.org)}`, kicker: `${lang === 'tr' ? 'Proje dosyası' : 'Case file'} · ${e.org}`, title: e.project || e.org, sub: `${e.role} · ${e.place}`, lang });
  }
  return c;
}
