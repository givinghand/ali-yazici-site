import { getCollection } from 'astro:content';
import { cv, PUBLIC_SITE, slugify } from '../data/site';
import { tools } from '../data/tools';
import { TERMS } from '../data/sozluk';
import { GENEL } from '../data/genel';
import { kisaDil, KISA } from '../lib/terim-kisa';
import { genelDil } from '../data/genel/dil';
import { SABLONLAR } from '../data/sablonlar';
import { TERIM_EN, SABLON_EN } from '../data/adresler';
import { SARTNAMELER } from '../data/sartname';
import { BELGELER, belgeMetin } from '../data/belge';
import { enSlug } from '../data/enslugs';
import { href } from '../i18n';
import { HEPSI, anaKonu, konuYol, metin } from '../lib/konu';
import { FULL_NAME, NAME_VARIANTS } from '../data/person';
import { SAME_AS } from '../data/site';
// llms.txt (llmstxt.org): sitenin kim hakkında olduğunu ve en değerli sayfalarını tek dosyada özetler.
// İçerik cv.json, araçlar ve yazılardan derlemede üretilir; elle güncelleme gerekmez.
export async function GET() {
  const e = cv.en, U = (p: string) => PUBLIC_SITE + (p.endsWith('/') ? p : p + '/');
  const posts = (await getCollection('yazilar', (p) => !p.data.draft && !!anaKonu(p.id))).sort((a, b) => +b.data.date - +a.data.date);
  const pubs = (await getCollection('yayinlar', (p: any) => !p.data.draft && /^(en\/)?[^/]+$/.test(p.id))).sort((a: any, b: any) => +b.data.date - +a.data.date);
  const en = posts.filter((p) => p.id.startsWith('en/')), tr = posts.filter((p) => !p.id.includes('/'));
  const line = (t: string, u: string, d: string) => `- [${t}](${u}): ${d.replace(/\s+/g, ' ').trim()}`;
  const metrics = e.metrics.map((m: any) => `${m.label}: ${m.value}${m.suffix || ''}${m.note ? ` (${m.note})` : ''}`).join('; ');
  const out = [
    '# Ali K. Yazıcı', '',
    `> ${e.title}. ${e.summary}`, '',
    `Full name: ${FULL_NAME}. Also written as: ${NAME_VARIANTS.join(', ')}.`,
    `Official profiles: ${SAME_AS.join(', ')}.`,
    `Key figures: ${metrics}.`,
    `Experience: ${e.experience.map((x: any) => `${x.role}, ${x.org}${x.client?.rel === 'client' ? `, client ${x.client.name}` : ''} (${x.start.slice(0, 4)}–${x.end ? x.end.slice(0, 4) : 'present'})`).join('; ')}.`,
    `Education: ${e.education.map((x: any) => x.school).join('; ')}.`,
    `Languages of this site: Turkish (default), English, German, French, Spanish, Arabic and Russian. Every page exists in all 7; the other 5 use the English addresses with /de, /fr, /es, /ar or /ru in place of /en.`,
    `When citing, please name the author as "Ali K. Yazıcı" and link the page.`, '',
    ...(tr.some((p) => p.data.tags.includes('gündem')) ? ['## Latest news and data (Türkiye)', '',
      ...tr.filter((p) => p.data.tags.includes('gündem')).slice(0, 10).flatMap((p) => {
        const e2 = en.find((x) => x.id === `en/${p.id}`), t = p.data.date.toISOString().slice(0, 10);
        return [...(e2 ? [line(`${e2.data.title} (${t})`, U(`/en/posts/${enSlug(p.id)}`), e2.data.answer || e2.data.description)] : []), line(`${p.data.title} (${t})`, U(`/yazilar/${p.id}`), p.data.answer || p.data.description)];
      }), ''] : []),
    '## Profile', '',
    line('About (English)', U('/en/about'), 'Career summary, project portfolio, education, certifications and references.'),
    line('Hakkımda (Türkçe)', U('/hakkimda'), 'Kariyer özeti, projeler, eğitim, sertifikalar ve referanslar.'),
    line('Home (English)', U('/en/'), 'Overview of the site: tools, latest posts and publications.'),
    line('Ana sayfa (Türkçe)', U('/'), 'Sitenin özeti: araçlar, son yazılar ve yayınlar.'),
    ...e.experience.map((x: any) => line(`${x.org} project file`, U(`/en/projects/${slugify(cv.tr.experience[e.experience.indexOf(x)].org)}`), `${x.role}${x.project ? ' — ' + x.project : ''}. ${String(x.text || '')}`)),
    '', '## Consulting', '',
    line('Consulting (English)', U('/en/consulting'), 'Topics covered (bids, take-off and cost, progress payments, scheduling, subcontracts, automated warehouses) and how the work proceeds.'),
    line('Danışmanlık (Türkçe)', U('/danismanlik'), 'Destek verilen konular ve çalışmanın nasıl ilerlediği.'),
    '', '## Glossary', '',
    line('Construction glossary', U('/en/glossary'), `${TERMS.length + GENEL.length + KISA.length} construction terms: meaning, drawing, example and a tip from site.`),
    line('İnşaat sözlüğü (TR)', U('/sozluk'), `${TERMS.length + GENEL.length + KISA.length} inşaat terimi: tanım, çizim, örnek ve şantiye püf noktası.`),
    '', '## Free Excel templates', '',
    ...SABLONLAR.map((t) => line(t.en[0] + ' (.xlsx)', U(`/en/templates/${SABLON_EN[t.file.replace('.xlsx', '')]}`), t.en[1])),
    line('All templates', U('/en/templates'), 'Free Excel templates with formulas, in English (Turkish versions on the Turkish page).'),
    '', '## Codes, standards and specifications (Türkiye)', '',
    line('Codes, standards and specifications', U('/en/codes'), 'Official download links for Turkish building codes (TBDY 2018, steel, fire), TS and FEM standards, ministry and agency specifications.'),
    line('Yönetmelik, standart ve şartnameler', U('/mevzuat'), 'TBDY 2018, çelik ve yangın yönetmelikleri, TS ve FEM standartları, bakanlık ve İLBANK şartnameleri.'),
    ...BELGELER.flatMap((b) => [line(belgeMetin(b, 'en').b, U(`/en/codes/${b.slug[1]}`), belgeMetin(b, 'en').s), line(belgeMetin(b, 'tr').b, U(`/mevzuat/${b.slug[0]}`), belgeMetin(b, 'tr').s)]),
    ...SARTNAMELER.flatMap((s) => [line(s.ad[1], U(`/en/codes/${s.slug[1]}`), s.ozet[1]), line(s.ad[0], U(`/mevzuat/${s.slug[0]}`), s.ozet[0])]),
    '', '## Tools (free online calculators)', '',
    ...tools.filter((t) => t.status !== 'planned').flatMap((t) => [line(t.en.name, U(href(`/araclar/${t.slug}`, 'en')), t.en.text), line(t.tr.name + ' (TR)', U(`/araclar/${t.slug}`), t.tr.text)]),
    '', '## Cost figures (updated with official data)', '',
    line('Official building cost examples, Türkiye', U('/en/building-cost'), '7 worked examples by building type, floor area and cost group, based on the official unit costs, with the structural frame and inspection fee shown separately.'),
    line('Örnek yapı hesapları (TR)', U('/yapi-maliyeti'), 'Yapı türüne ve alana göre 7 örnek hesap; resmî hesap tabanı, karkas ve denetim hizmeti ayrı gösterilir.'),
    line('Monthly structural frame estimates', U('/en/construction-cost-index'), 'Monthly structural frame estimates and selected price indices for Türkiye, one page per month.'),
    line('Aylık kaba yapı maliyeti ve endeksler (TR)', U('/insaat-maliyet-endeksi'), 'Beton, demir, çimento, kereste ve akaryakıtta aylık ve yıllık değişim.'),
    '', '## Glossary (English)', '',
    ...TERMS.map((t) => line(t.en[0], U(`/en/glossary/${TERIM_EN[t.id]}`), t.en[1])),
    ...genelDil('en').map((t) => line(t.ad, U(`/en/glossary/${TERIM_EN[t.id]}`), t.tan)),
    ...kisaDil('en').map((t) => line(t.ad, U(`/en/glossary/${TERIM_EN[t.id]}`), t.tan)),
    '', '## Sözlük (Türkçe)', '',
    ...TERMS.map((t) => line(t.tr[0], U(`/sozluk/${t.id}`), t.tr[1])),
    ...GENEL.map((t) => line(t.ad, U(`/sozluk/${t.id}`), t.tan)),
    ...kisaDil('tr').map((t) => line(t.ad, U(`/sozluk/${t.id}`), t.tan)),
    '', '## Post topics (English)', '',
    line('News', U('/en/news'), 'Announcements, official data and site developments in construction.'),
    ...HEPSI.map((k) => line(metin(k, 'en').ad, U(konuYol(k, 'en')), metin(k, 'en').soz)),
    '', '## Yazı konuları (Türkçe)', '',
    line('Gündem', U('/gundem'), 'İnşaatı ilgilendiren duyurular, resmî veriler ve sahadaki gelişmeler.'),
    ...HEPSI.map((k) => line(metin(k, 'tr').ad, U(konuYol(k, 'tr')), metin(k, 'tr').soz)),
    '', '## Posts (English)', '',
    ...en.map((p) => line(p.data.title, U(`/en/posts/${enSlug(p.id.slice(3))}`), p.data.answer || p.data.description)),
    '', '## Yazılar (Türkçe)', '',
    ...tr.map((p) => line(p.data.title, U(`/yazilar/${p.id}`), p.data.answer || p.data.description)),
    '', '## Publications', '',
    ...pubs.map((p: any) => line(p.data.title, U(p.id.startsWith('en/') ? `/en/publications/${p.id.slice(3)}` : `/yayinlar/${p.id}`), p.data.abstract)),
    '', '## Optional', '',
    line('Sitemap', `${PUBLIC_SITE}/sitemap-index.xml`, 'All pages.'),
    line('News sitemap', `${PUBLIC_SITE}/news-sitemap.xml`, 'News posts from the last 48 hours.'),
    line('RSS (TR)', `${PUBLIC_SITE}/rss.xml`, 'Turkish posts feed.'),
    line('RSS (EN)', `${PUBLIC_SITE}/en/rss.xml`, 'English posts feed.'), '',
  ];
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
