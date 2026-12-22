import { tt, ui, type Lang } from '../i18n';
// Araçlar kataloğu (TR/EN aynı içerik). Yeni bir motor eklemek için:
// 1) src/components/<Ad>.astro bileşenini ve TR/EN sayfalarını oluşturun (bkz. src/i18n.ts sayfa eşleri)
// 2) Buraya bir kayıt ekleyin, status: 'live' yapın.
export type Tool = { slug: string; status: 'live' | 'beta' | 'planned'; tr: { name: string; text: string; tags: string[] }; en: { name: string; text: string; tags: string[] }; is?: { tr: [string, string, string]; en: [string, string, string] } };
// is: araçlar sayfasındaki satırlar → [hangi işte kullanılır, süre, örnek çıktı]

export const tools: Tool[] = [
  { slug: 'asrs-anahtar-teslim', status: 'live',
    is: { tr: ["Otomatik depo yatırımına ön bütçe", "5 dk · 7 temel girdi", "5.500 t, 55.000 palet: yaklaşık 21,5 M€ (21.12.2026)"], en: ["Early budget for an automated warehouse", "5 min · 7 basic inputs", "5,500 t, 55,000 pallets: about €21.5M (21 Dec 2026)"] },
    tr: { name: 'ASRS anahtar teslim hesap motoru', text: 'Otomatik depo projesini çelikten devreye almaya 100’ü aşkın kalemde fiyatlar; her tutarın miktarı, birim fiyatı ve kaynağı görünür, eksik veri açıkça işaretlenir.', tags: ['Maliyet', 'ASRS', 'Canlı veri'] },
    en: { name: 'ASRS turnkey cost engine', text: 'Prices automated warehouse projects item by item across 100+ lines, from steel to commissioning; every amount shows its quantity, unit price and source, and missing data stays visible.', tags: ['Cost', 'ASRS', 'Live data'] } },
  { slug: 'fiyat-farki', status: 'live',
    is: { tr: ["Kamu işinde hakedişin endeks farkı", "2 dk · tutar, iki ay ve katsayılar", "10.000.000 TL, Kas 2025 → Kas 2026: 3.102.698,82 TL"], en: ["Index adjustment of a Turkish public-works payment", "2 min · amount, two months, weights", "TRY 10,000,000, Nov 2025 → Nov 2026: TRY 3,102,698.82"] },
    tr: { name: 'Yİ-ÜFE fiyat farkı hesaplayıcı', text: 'Kamu yapım işlerinde F = An × B × (Pn − 1): TÜFE ve Yİ-ÜFE alt sektör endeksleri otomatik gelir; ağırlıklı formül veya genel endeks yöntemiyle hakediş fiyat farkını hesaplar.', tags: ['Hakediş', 'Fiyat farkı', 'Canlı veri'] },
    en: { name: 'Price escalation calculator', text: 'Turkish public works, F = An × B × (Pn − 1): CPI and PPI sub-sector indices load automatically; calculates payment escalation with the weighted formula or the general index.', tags: ['Payments', 'Escalation', 'Live data'] } },
  { slug: 'yapi-yaklasik-maliyet', status: 'live',
    is: { tr: ["Ruhsat ve proje bedellerinin matrahı", "1 dk · sınıf, grup ve alan", "III.A, 1.500 m², %20 KDV: 35.640.000 TL"], en: ["Base for permit and design fees in Türkiye", "1 min · class, group and area", "III.A, 1,500 m², 20% VAT: TRY 35,640,000"] },
    tr: { name: 'Yapı yaklaşık maliyet hesaplayıcı 2026', text: 'Bakanlığın 2026 yapı yaklaşık birim maliyetleriyle sınıf ve gruba göre yapı maliyeti: KDV dahil toplam, m² maliyeti ve güncel kurla EUR karşılığı.', tags: ['Maliyet', 'Resmî veri'] },
    en: { name: 'Building unit cost calculator 2026', text: "Building cost by class and group with Türkiye's 2026 approximate unit costs: total with VAT, cost per m² and the EUR equivalent at today's rate.", tags: ['Cost', 'Official data'] } },
  { slug: 'yapi-denetim-bedeli', status: 'live',
    is: { tr: ["Yapı denetim firmasına ödenecek bedel", "1 dk · alan, sınıf ve süre", "III. sınıf, 1.500 m², 1 yıl: 436.320 TL + KDV"], en: ["Fee payable to the building inspection firm in Türkiye", "1 min · area, class and duration", "Class III, 1,500 m², 1 year: TRY 436,320 + VAT"] },
    tr: { name: 'Yapı denetim bedeli hesaplayıcı 2026', text: 'Yapı sınıfı, alan ve yapım süresinden 2026 yapı denetim hizmet bedeli: oran tablosu, OSB indirimi, KDV ve altı taksitin tutarı.', tags: ['Maliyet', 'Resmî veri'] },
    en: { name: 'Building inspection fee calculator 2026', text: "Türkiye's 2026 building inspection fee from class, area and construction period: rate table, industrial zone discount, VAT and the six instalments.", tags: ['Cost', 'Official data'] } },
  { slug: 'kaba-yapi-maliyet', status: 'beta',
    is: { tr: ["Karkas teklifini ve beton, demir, kalıp miktarını kontrol", "2 dk · alan, kat ve yapı tipi", "100 m² konut: 42 m³ beton, 4,41 t donatı, 260 m² kalıp"], en: ["Checking a frame quote and its concrete, rebar and formwork", "2 min · area, storeys and building type", "100 m² house: 42 m³ concrete, 4.41 t rebar, 260 m² formwork"] },
    tr: { name: 'Kaba yapı maliyet motoru', text: 'Alan, kat ve yapı tipinden beton, donatı ve kalıp metrajını türetir; endekslerle güncellenen birim fiyatlarla kaba yapı maliyetini kalem kalem hesaplar.', tags: ['Maliyet', 'Metraj'] },
    en: { name: 'Structural frame cost engine', text: 'Derives concrete, rebar and formwork quantities from area, storeys and building type; prices the frame item by item with index-updated unit prices.', tags: ['Cost', 'Quantities'] } },
  { slug: 'nakit-akisi', status: 'planned',
    tr: { name: 'Nakit akışı ve S-eğrisi', text: 'İş programından aylık harcama dağılımı, kümülatif S-eğrisi ve finansman ihtiyacı.', tags: ['Planlama', 'Finans'] },
    en: { name: 'Cash flow and S-curve', text: 'Monthly spend distribution, cumulative S-curve and financing need from the work programme.', tags: ['Planning', 'Finance'] } },
  { slug: 'ihale-teklif', status: 'planned',
    tr: { name: 'İhale teklif analizi', text: 'Taşeron tekliflerini kalem bazında karşılaştırma, risk payı ve kâr senaryoları.', tags: ['İhale'] },
    en: { name: 'Tender bid analysis', text: 'Item-by-item comparison of subcontractor bids, risk allowance and margin scenarios.', tags: ['Tender'] } },
];
export const toolStatus = (s: Tool['status'], lang: Lang) => {
  const T = tt(lang);
  return s === 'beta' ? T('Beta · kullanılabilir', 'Beta · available') : s === 'live' ? T('Yayında', 'Live') : T('Geliştiriliyor', 'In development');
};
// Aracın seçili dildeki adı ve açıklaması (ek dillerde İngilizce kayıt çevrilir)
export const toolText = (x: Tool, lang: Lang) =>
  lang === 'tr' ? x.tr : { name: ui(lang, x.en.name), text: ui(lang, x.en.text), tags: x.en.tags.map((g) => ui(lang, g)) };
