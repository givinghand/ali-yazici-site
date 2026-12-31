// Sayfa bazlı paylaşım görselleri (1200×630), 7 dilde. `npm run og` bu listeyi /og/<ad>/ sayfalarından
// public/og/<ad>.png olarak üretir (Danışmanlık görselleri sayfanın kendi ekranıdır, burada yer almaz);
// Base.astro dosya varsa kullanır, yoksa üst bölümün, o da yoksa İngilizce eşinin görseline düşer.
import { getCollection } from 'astro:content';
import { E } from '../lib/cumle';
import { cv, slugify } from './site';
import { tools, toolText } from './tools';
import { HEPSI, konuAd, konuYol, metin } from '../lib/konu';
import { adi, yayinListe, yaziListe } from '../lib/yazi';
import { TUM } from './genel';
import { SABLONLAR, sablonText } from './sablonlar';
import { FULL_NAME } from './person';
import { SARTNAMELER, sartnameYol } from './sartname';
import { BELGELER, belgeMetin, belgeYol } from './belge';
import media from './media.json';
import { LANGS, href, about, projRoot, tt, type Lang } from '../i18n';

export type OgCard = { key: string; kicker: string; title: string; sub: string; lang: Lang; photo?: string };
export const ogKey = (path: string) => path.replace(/^\/+|\/+$/g, '').replace(/\//g, '-') || 'home';
const PORTRE = '/gorseller/kisi/ali-kasim-yazici-portre.webp';

export async function ogCards(): Promise<OgCard[]> {
  const c: OgCard[] = [];
  for (const { code: lang } of LANGS) {
    const T = tt(lang);
    const ekle = (path: string, kicker: string, title: string, sub: string, photo?: string) => c.push({ key: ogKey(path), kicker, title, sub, lang, photo });
    // Türkçe ana sayfanın görseli sayfanın kendi ekranıdır (public/og.png)
    if (lang !== 'tr') ekle(href('/', lang), 'alikyazici.com', T('Öğren. Hesapla. Uygula.', 'Learn. Calculate. Apply.'), T('İnşaat maliyeti ve şantiye yönetimi üzerine ücretsiz hesap araçları, yazılar, Excel şablonları ve teknik yayınlar', 'Free calculators, practical posts, Excel templates and technical papers on construction cost and site management'));
    ekle(about(lang), T('Hakkımda', 'About'), FULL_NAME, cv[lang].tagline, PORTRE);
    ekle(href('/araclar', lang), T('Araçlar', 'Tools'), T('Mühendislik hesapları.', 'Engineering calculations.'), T('Maliyet, hakediş, fiyat farkı — canlı TCMB ve TÜİK verisiyle', 'Cost, progress payments, price escalation — live CBRT and TurkStat data'));
    ekle(href('/yazilar', lang), T('Yazılar', 'Posts'), T('Saha notları ve maliyet analizleri.', 'Site notes and cost analysis.'), T('Planlama, hakediş, ihale ve kalite üzerine', 'On planning, progress payments, tendering and quality'));
    ekle(href('/mevzuat', lang), T('Mevzuat', 'Codes'), T('Yönetmelikler ve şartnameler.', 'Codes and specifications.'), T('Resmî indirme bağlantıları ve örnek şartnameler', 'Official download links and sample specifications'));
    for (const s of SARTNAMELER) ekle(href(sartnameYol(s), lang), T('Mevzuat', 'Codes'), T(s.ad[0], s.ad[1]), T(s.ozet[0], s.ozet[1]));
    for (const b of BELGELER) ekle(href(belgeYol(b), lang), T('Mevzuat', 'Codes'), belgeMetin(b, lang).b, belgeMetin(b, lang).s);
    ekle(href('/gundem', lang), T('Gündem', 'News'), T('İnşaat gündemi.', 'Construction news.'), T('Resmî veriler, duyurular ve kıyaslamalar', 'Official data, announcements and comparisons'));
    ekle(href('/sozluk', lang), T('Sözlük', 'Glossary'), T('İnşaat sözlüğü.', 'Construction glossary.'), T(`Temelden iskâna ${TUM.length} terim: tanım, çizim, örnek ve şantiye püf noktası`, E`${TUM.length} terms from foundation to occupancy permit: meaning, drawing, example and site tip`));
    ekle(href('/sablonlar', lang), T('Şablonlar', 'Templates'), T('Ücretsiz inşaat Excel şablonları.', 'Free construction Excel templates.'), T('Hakediş, günlük rapor, döküm kontrolü, nakit akışı, EVM, ek iş, RFI', 'Payments, daily report, pre-pour checks, cash flow, EVM, variations, RFIs'));
    ekle(href('/yapi-maliyeti', lang), T('Yapı maliyeti', 'Building cost'), T('Ev ve bina yapmak kaça mal olur?', 'What does it cost to build in Türkiye?'), T('100, 150, 200, 300 m² ev, apartman ve villa için resmî birim maliyetle hesap', 'Houses from 100 to 300 m², apartments and villas, from official unit costs'));
    ekle(href('/insaat-maliyet-endeksi', lang), T('Maliyet endeksi', 'Cost index'), T('İnşaat maliyetlerinde aylık değişim.', 'Monthly changes in construction costs.'), T('Çimento, demir, kereste ve akaryakıttaki aylık ve yıllık değişim', 'Monthly and yearly change in cement, steel, timber and fuel'));
    for (const t of tools.filter((x) => x.status !== 'planned')) {
      const x = toolText(t, lang);
      ekle(href(`/araclar/${t.slug}`, lang), `${T('Araç', 'Tool')} · ${x.tags.join(' · ')}`, x.name, x.text.split(/[.:;]/)[0]);
    }
    for (const t of SABLONLAR) { const [ad, soz] = sablonText(t, lang); ekle(href(`/sablonlar/${t.file.slice(0, -5)}`, lang), `${T('Şablon', 'Template')} · Excel`, ad, soz); }
    for (const p of await yaziListe(lang)) ekle(href(`/yazilar/${adi(p.id)}`, lang), `${T('Yazı', 'Post')} · ${konuAd(p.id, lang)}`, p.data.title, p.data.description);
    for (const k of HEPSI) ekle(konuYol(k, lang), T('Yazılar', 'Posts'), metin(k, lang).ad, metin(k, lang).soz);
    ekle(href('/yayinlar', lang), T('Yayınlar', 'Publications'), T('Yayınlar: inşaat maliyeti ve otomatik depo çalışmaları', 'Publications: construction cost and automated warehouses'), 'Ali K. Yazıcı');
    for (const p of await yayinListe(lang)) ekle(href(`/yayinlar/${adi(p.id)}`, lang), T('Yayın', 'Publication'), p.data.title, p.data.description || '');
    for (const e of cv[lang].experience as any[]) {
      const s = slugify(e.org), m = (media as Record<string, any>)[s];
      ekle(`${projRoot(lang)}/${s}`, `${T('Proje dosyası', 'Case file')} · ${e.org}`, e.project || e.org, `${e.role} · ${e.place}`, m ? `/gorseller/projeler/${s}-800.webp` : undefined);
    }
  }
  return c;
}
