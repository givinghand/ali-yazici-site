import { tt, ui, type Lang } from '../i18n';
// Araçlar kataloğu (bütün dillerde aynı içerik). Yeni bir araç eklemek için:
// 1) src/components/<Ad>.astro bileşenini ve TR/EN sayfalarını oluşturun (bkz. src/i18n.ts sayfa eşleri)
// 2) Buraya bir kayıt ekleyin, status: 'live' yapın.
export type Tool = { slug: string; status: 'live' | 'beta' | 'planned'; tr: { name: string; text: string; tags: string[] }; en: { name: string; text: string; tags: string[] }; is?: { tr: [string, string, string]; en: [string, string, string] } };
// is: araçlar sayfasındaki satırlar → [hangi işte kullanılır, süre, örnek çıktı]

export const tools: Tool[] = [
  { slug: 'asrs-anahtar-teslim', status: 'live',
    is: { tr: ["Teklif istemeden önce yatırımın büyüklüğünü görmek için", "5 dk · 7 temel girdi", "5.500 t, 55.000 palet: yaklaşık 21,5 M€ (21.12.2026)"], en: ["To size the investment before asking for quotes", "5 min · 7 basic inputs", "5,500 t, 55,000 pallets: about €21.5M (21 Dec 2026)"] },
    tr: { name: 'Otomatik depo (AS/RS) yatırım bütçesi', text: 'Çelikten devreye almaya 100’ü aşkın kalemi fiyatlandırır. Her tutarın miktarını, birim fiyatını ve kaynağını görebilir, kendi teklifinizi girebilirsiniz.', tags: ['Maliyet', 'AS/RS', 'Canlı veri'] },
    en: { name: 'Automated warehouse (AS/RS) investment budget', text: 'Prices more than 100 items from steel to commissioning. Each amount shows its quantity, unit price and source, and you can enter your own quotes.', tags: ['Cost', 'AS/RS', 'Live data'] } },
  { slug: 'fiyat-farki', status: 'live',
    is: { tr: ["Kamu işinde hakedişe eklenecek veya düşülecek farkı bulmak için", "2 dk · tutar, iki ay ve katsayılar", "10.000.000 TL, Kas 2025 → Kas 2026, ağırlıklı formül: 3.102.698,82 TL"], en: ["To find the amount added to or deducted from a public works payment", "2 min · amount, two months, weights", "TRY 10,000,000, Nov 2025 → Nov 2026, weighted formula: TRY 3,102,698.82"] },
    tr: { name: 'Hakediş fiyat farkı hesaplama', text: 'Kamu yapım işlerinde F = An × B × (Pn − 1). Seçtiğiniz aylara ait endeksler yüklenir. Kodları ihale dokümanıyla karşılaştırın.', tags: ['Hakediş', 'Fiyat farkı', 'Canlı veri'] },
    en: { name: 'Price escalation calculator', text: 'Turkish public works, F = An × B × (Pn − 1). The indices for the months you select are loaded. Check each index code against the tender documents.', tags: ['Payments', 'Escalation', 'Live data'] } },
  { slug: 'yapi-yaklasik-maliyet', status: 'live',
    is: { tr: ["Mimarlık ve mühendislik hizmet bedelinin hesap tabanını bulmak için", "1 dk · sınıf, grup ve alan", "III. sınıf A grubu, 1.500 m², %20 KDV dahil: 35.640.000 TL"], en: ["To find the cost basis for design fees in Türkiye", "1 min · class, group and area", "Class III, group A, 1,500 m², with 20% VAT: TRY 35,640,000"] },
    tr: { name: 'Yapı yaklaşık maliyeti hesaplama', text: 'Seçtiğiniz yılın yapı yaklaşık birim maliyetleriyle toplam bedel, m² maliyeti ve KDV etkisi. Avro karşılığında kullanılan kurun tarihi sonuçta yazar.', tags: ['Maliyet', 'Resmî veri'] },
    en: { name: 'Building unit cost calculator', text: "Total, cost per m² and VAT effect from Türkiye's official unit costs for the year you select. The euro figure uses the exchange rate for the date shown.", tags: ['Cost', 'Official data'] } },
  { slug: 'yapi-denetim-bedeli', status: 'live',
    is: { tr: ["Denetim firmasına ödenecek bedeli ve taksitleri görmek için", "1 dk · alan, sınıf ve süre", "III. sınıf, 1.500 m², 1 yıl: 436.320 TL + KDV"], en: ["To see the inspection fee and its instalments", "1 min · area, class and duration", "Class III, 1,500 m², 1 year: TRY 436,320 + VAT"] },
    tr: { name: 'Yapı denetim bedeli hesaplama', text: 'Yapı sınıfı, alan ve yapım süresine göre 2026 denetim hizmet bedeli. Uygulanan oranı, varsa bölge indirimini ve altı taksiti ayrı ayrı görürsünüz.', tags: ['Maliyet', 'Resmî veri'] },
    en: { name: 'Building inspection fee calculator', text: 'Enter the floor area, building class and construction period to estimate the 2026 inspection fee in Türkiye. The rate, any zone discount and the six instalments are shown separately.', tags: ['Cost', 'Official data'] } },
  { slug: 'kaba-yapi-maliyet', status: 'beta',
    is: { tr: ["Karkas teklifindeki beton, demir ve kalıp miktarını karşılaştırmak için", "2 dk · alan, kat ve yapı tipi", "100 m² konut, temel hariç: 42 m³ beton, 4,41 t donatı, 260 m² kalıp"], en: ["To compare the concrete, rebar and formwork in a frame quote", "2 min · area, storeys and building type", "100 m² house, foundation excluded: 42 m³ concrete, 4.41 t rebar, 260 m² formwork"] },
    tr: { name: 'Kaba inşaat maliyeti hesaplama', text: 'Alan ve yapı tipinden beton, donatı ve kalıp için tahmini miktarları bulur. Birim fiyatları değiştirip her kalemin maliyetini görebilirsiniz.', tags: ['Maliyet', 'Metraj'] },
    en: { name: 'Structural frame cost calculator', text: 'Estimate how much concrete, reinforcement and formwork the frame will require and what each item will cost.', tags: ['Cost', 'Quantities'] } },
  { slug: 'nakit-akisi', status: 'planned',
    tr: { name: 'Nakit akışı ve S-eğrisi', text: 'İş programından aylık harcamayı, birikimli S-eğrisini ve finansman ihtiyacını hesaplayacak.', tags: ['Planlama', 'Finans'] },
    en: { name: 'Cash flow and S-curve', text: 'Will calculate monthly spending, the cumulative S-curve and the financing need from the work programme.', tags: ['Planning', 'Finance'] } },
  { slug: 'ihale-teklif', status: 'planned',
    tr: { name: 'İhale teklif analizi', text: 'Taşeron tekliflerini aynı kapsamda, kalem kalem karşılaştıracak.', tags: ['İhale'] },
    en: { name: 'Tender bid analysis', text: 'Will compare subcontract bids line by line on the same scope.', tags: ['Tender'] } },
];
export const toolStatus = (s: Tool['status'], lang: Lang) => {
  const T = tt(lang);
  return s === 'beta' ? T('Beta · kullanılabilir', 'Beta · available') : s === 'live' ? T('Yayında', 'Live') : T('Geliştiriliyor', 'In development');
};
// Aracın seçili dildeki adı ve açıklaması (ek dillerde İngilizce kayıt çevrilir)
export const toolText = (x: Tool, lang: Lang) =>
  lang === 'tr' ? x.tr : { name: ui(lang, x.en.name), text: ui(lang, x.en.text), tags: x.en.tags.map((g) => ui(lang, g)) };
