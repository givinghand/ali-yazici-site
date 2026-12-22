// Proje sayfalarındaki "Örnek iş": yöntemi gösteren, rakamları temsilî kısa çözümler (anahtar = firma slug'ı).
// Projenin gerçek ölçü, fiyat ya da kayıtları buraya yazılmaz. TR/EN dışındaki diller İngilizce sayfaya bağlantı verir.
import type { Gorsel } from '../lib/gorsel';
type O = { h: string; p: string; th: string[]; tr: string[][]; s: string; l: [string, string][] };
export const ORNEK: Record<string, { tr: O; en: O }> = {
  'ucge-drs': {
    tr: { h: 'Raf modülünde dikeylik sapması', p: 'İlk modülün üst kotunda 14 mm sapma ölçülüyor; örnek kabul sınırı 10 mm. İki yol var: devam edip sonda düzeltmek ya da durup her modülde ölçmek.',
      th: ['Seçenek', 'Ek iş', 'Sonuçta sapma'], tr: [['Devam et, sonda düzelt', '6 modülün sökülüp takılması: 90 kişi-gün', 'Öngörülemez'], ['Bir gün dur, her modülde ölç', '24 + 40 × 0,5 = 44 kişi-gün', '6 mm']],
      s: 'Karar: montaj bir gün durur, taban plakaları ayarlanır ve ölçüm her modülün onay şartı olur. İkinci seçenek hem 46 kişi-gün daha azdır hem de makine rayı döşenmeden önce güven verir. AS/RS aracındaki referans senaryo genel bir hesap örneğidir; proje kaydı olarak okunmamalıdır.',
      l: [['Sekiz eksik parça hangi modülü durdurur?', '/yazilar/eksik-parca-ve-raf-modulu'], ['AS/RS standartları: tolerans ve kabul kaydı', '/yazilar/asrs-standartlari-fem-en-rehberi'], ['AS/RS yatırımının geri dönüşü', '/yazilar/asrs-yatirimi-geri-donus-suresi']] },
    en: { h: 'Verticality of a rack module', p: 'A deviation of 14 mm is measured at the top of the first module; the example tolerance is 10 mm. There are two ways: carry on and correct at the end, or stop and measure every module.',
      th: ['Option', 'Extra work', 'Final deviation'], tr: [['Carry on, correct at the end', 'Dismantling and re-erecting 6 modules: 90 person-days', 'Unpredictable'], ['Stop for a day, measure every module', '24 + 40 × 0.5 = 44 person-days', '6 mm']],
      s: 'Decision: erection stops for a day, the base plates are adjusted and the measurement becomes a condition for approving each module. The second option takes 46 person-days less and gives certainty before the crane rail is laid. The reference scenario in the AS/RS tool is a general example and should not be read as a project record.',
      l: [['Which modules do eight missing parts stop?', '/yazilar/eksik-parca-ve-raf-modulu'], ['AS/RS standards: tolerance and acceptance record', '/yazilar/asrs-standartlari-fem-en-rehberi'], ['AS/RS payback period', '/yazilar/asrs-yatirimi-geri-donus-suresi']] } },
  'metag-holding': {
    tr: { h: 'Üç teklifi aynı zemine getirmek', p: 'Aynı ekipman için üç teklif var; para birimi, teslim şekli ve kapsam farklı. Hepsi avroya, şantiye teslimine (DAP) ve süpervizör dahil kapsama çevriliyor. Örnek kur 1 € = 1,10 $.',
      th: ['Teklif', 'Gelen fiyat', 'Kur düzeltmesi', 'Kapsam düzeltmesi', 'Eşitlenmiş fiyat'], tr: [['A: FOB, süpervizör dahil', '4.100.000 $', '÷ 1,10 = 3.727.273 €', 'Navlun ve sigorta 210.000 €', '3.937.273 €'], ['B: DAP, süpervizör dahil', '4.050.000 €', '–', '–', '4.050.000 €'], ['C: EXW, süpervizör hariç', '3.700.000 €', '–', 'Taşıma 290.000 €, süpervizör 120.000 €', '4.110.000 €']],
      s: 'En ucuz görünen C, eşitlemeden sonra en pahalı teklif olur; sıralama A, B, C diye değişir. Tabloya kurun tarihi ve her ekin kaynağı yazılmadan karar verilmez.',
      l: [['İki montaj teklifini eş kapsama getirmek', '/yazilar/montaj-teklifi-karsilastirma'], ['Birim fiyat analizi nasıl yapılır?', '/yazilar/birim-fiyat-analizi-nasil-yapilir'], ['Taşeron sözleşmesinde 8 kontrol', '/yazilar/taseron-sozlesmesinde-teknik-ofis-kontrolu']] },
    en: { h: 'Bringing three bids to one basis', p: 'Three bids for the same equipment differ in currency, delivery term and scope. All are converted to euros, delivery to site (DAP) and a scope that includes the supervisor. Example rate €1 = $1.10.',
      th: ['Bid', 'Price received', 'Currency adjustment', 'Scope adjustment', 'Levelled price'], tr: [['A: FOB, supervisor included', '$4,100,000', '÷ 1.10 = €3,727,273', 'Freight and insurance €210,000', '€3,937,273'], ['B: DAP, supervisor included', '€4,050,000', '–', '–', '€4,050,000'], ['C: EXW, supervisor excluded', '€3,700,000', '–', 'Transport €290,000, supervisor €120,000', '€4,110,000']],
      s: 'C looks cheapest and becomes the most expensive after levelling; the order changes to A, B, C. No decision is made until the table shows the date of the rate and the source of every addition.',
      l: [['Bringing two erection quotes to equal scope', '/yazilar/montaj-teklifi-karsilastirma'], ['Unit rate analysis', '/yazilar/birim-fiyat-analizi-nasil-yapilir'], ['8 checks in a subcontract', '/yazilar/taseron-sozlesmesinde-teknik-ofis-kontrolu']] } },
  'folkart': {
    tr: { h: 'Bir odada revizyon farkı', p: 'Örnek oda 4,20 × 3,60 m ve 2,80 m yüksek. Revizyonda oda 30 cm daralıyor ve 1,80 × 1,50 m pencere ekleniyor. Kapı 0,90 × 2,10 m.',
      th: ['Kalem', 'Önce', 'Sonra', 'Fark', '24 dairede'], tr: [['Duvar sıvası (m²)', '41,79', '37,41', '−4,38', '−105,12'], ['Zemin kaplaması (m²)', '15,12', '13,86', '−1,26', '−30,24'], ['Süpürgelik (m)', '14,70', '14,10', '−0,60', '−14,40']],
      s: 'Tek odada önemsiz görünen fark, tekrar eden dairelerde sipariş miktarını değiştirir. Eski ve yeni metraj aynı birimle, aynı satırda ve revizyon numarasıyla yan yana durmalı.',
      l: [['Metraj cetveli şablonu (.xlsx)', '/sablonlar/metraj-cetveli-sablonu.xlsx'], ['Metraj çıkarırken doğruluk', '/yazilar/metraj-cikarirken-dogruluk']] },
    en: { h: 'Effect of a revision on one room', p: 'The example room is 4.20 × 3.60 m and 2.80 m high. The revision narrows it by 30 cm and adds a 1.80 × 1.50 m window. The door is 0.90 × 2.10 m.',
      th: ['Item', 'Before', 'After', 'Difference', 'In 24 flats'], tr: [['Wall plaster (m²)', '41.79', '37.41', '−4.38', '−105.12'], ['Floor covering (m²)', '15.12', '13.86', '−1.26', '−30.24'], ['Skirting (m)', '14.70', '14.10', '−0.60', '−14.40']],
      s: 'A difference that looks trivial in one room changes the order quantity across repeated flats. The old and new quantities belong side by side on the same line, in the same unit, with the revision number.',
      l: [['Take-off sheet template (.xlsx)', '/sablonlar/metraj-cetveli-sablonu.xlsx'], ['Quantity take-off accuracy', '/yazilar/metraj-cikarirken-dogruluk']] } },
  'hfc-group': {
    tr: { h: 'Denetime bağlı malzeme siparişi', p: 'Bir katta modelden 96 m² alçı levha çıkıyor. Levha 1,20 × 2,40 m, yani 2,88 m². Sipariş, tesisat kapatma denetimi geçtikten sonra teslim edilecek şekilde veriliyor.',
      th: ['Yöntem', 'Hesap', 'Levha', 'Artan'], tr: [['Göz kararı', '“Fazla olsun”', '45', '12 levha, 33,6 m²'], ['Model + %10 fire', '105,6 ÷ 2,88 = 36,7', '37', '4 levha, 10,6 m²']],
      s: 'Teslim günü denetim randevusuna bağlanınca levha ne sahada bekler ne ekibi bekletir. Denetim ertelenirse sipariş de aynı gün ertelenir.',
      l: [['Yeni Zelanda ve Türkiye şantiye kültürü', '/yazilar/yeni-zelanda-ve-turkiye-santiye-kulturu'], ['BIM ile metraj', '/yazilar/bim-ile-metraj-ve-5d-maliyet']] },
    en: { h: 'Ordering material around an inspection', p: 'The model gives 96 m² of plasterboard for one floor. A sheet is 1.20 × 2.40 m, or 2.88 m². The order is timed to arrive after the pre-line inspection has passed.',
      th: ['Method', 'Calculation', 'Sheets', 'Left over'], tr: [['By eye', '“Better too many”', '45', '12 sheets, 33.6 m²'], ['Model + 10% waste', '105.6 ÷ 2.88 = 36.7', '37', '4 sheets, 10.6 m²']],
      s: 'When delivery is tied to the inspection date, the sheets neither wait on site nor hold up the crew. If the inspection moves, the order moves on the same day.',
      l: [['New Zealand and Türkiye site culture', '/yazilar/yeni-zelanda-ve-turkiye-santiye-kulturu'], ['BIM for quantities', '/yazilar/bim-ile-metraj-ve-5d-maliyet']] } },
  'dag-holding': {
    tr: { h: 'Tekrar eden blokta kümülatif metraj', p: 'Altı eş blok var; bir blokta iç sıva 4.800 m². Taşeron bu dönem için 5.300 m² talep ediyor. Kontrol, blokların ilerleme yüzdesinden yapılıyor.',
      th: ['Blok', 'Önceki', 'Bugün', 'Bu dönem (m²)'], tr: [['A', '%100', '%100', '0'], ['B', '%70', '%100', '1.440'], ['C', '%10', '%60', '2.400'], ['D', '%0', '%20', '960'], ['Toplam', '8.640 m²', '13.440 m²', '4.800']],
      s: 'Talep, sahadaki ilerlemeden 500 m² fazla. Fark ay toplamında gizlenir, blok blok kümülatif tabloda hemen görünür. Bugünkü 13.440 m², sözleşmedeki 28.800 m²’nin %46,7’sidir ve icmale bu rakam girer.',
      l: [['Hakediş icmali şablonu (.xlsx)', '/sablonlar/hakedis-icmal-sablonu.xlsx'], ['Hakediş nedir?', '/yazilar/hakedis-nedir']] },
    en: { h: 'Cumulative quantities in repeated blocks', p: 'There are six identical blocks with 4,800 m² of internal plaster each. The subcontractor claims 5,300 m² for this period. The check uses the progress percentage of each block.',
      th: ['Block', 'Before', 'Today', 'This period (m²)'], tr: [['A', '100%', '100%', '0'], ['B', '70%', '100%', '1,440'], ['C', '10%', '60%', '2,400'], ['D', '0%', '20%', '960'], ['Total', '8,640 m²', '13,440 m²', '4,800']],
      s: 'The claim is 500 m² above the progress on site. The difference hides in a monthly total and shows at once in a cumulative table by block. Today’s 13,440 m² is 46.7% of the contract quantity of 28,800 m², and this is the figure that goes into the payment summary.',
      l: [['Payment summary template (.xlsx)', '/sablonlar/hakedis-icmal-sablonu.xlsx'], ['What is a progress payment?', '/yazilar/hakedis-nedir']] } },
  'tekfen-construction': {
    tr: { h: 'Günlük üretim tablosu', p: 'Yol işinde bir günün üretimi. Her satırda miktarın yanında birimi ve nasıl ölçüldüğü yazar; ölçü yöntemi olmayan satır ilerlemeye sayılmaz.',
      th: ['İş', 'Plan', 'Gerçekleşen', 'Ölçüm yöntemi'], tr: [['Kazı (m³, yerinde)', '1.200', '1.080', 'Sabah ve akşam topografya, kesit farkı'], ['Dolgu (m³, sıkışmış)', '900', '900', 'Tabaka alanı × kalınlık, sıkışma testi geçen'], ['Drenaj borusu (m)', '120', '96', 'Döşenmiş ve kotu onaylı boy'], ['Asfalt (t)', '640', '656', 'Kantar fişi, kalınlık karotuyla kontrol']],
      s: 'Kazıda %10, drenajda %20 geri kalınmış; asfaltta 16 t fazla, kalınlık kontrolünü gerektirir. Kamyon sayısıyla ölçülen kazı kabarma nedeniyle fazla çıkar, bu yüzden birim “yerinde m³” olarak sabitlenir.',
      l: [['Günlük şantiye raporu', '/yazilar/gunluk-santiye-raporu-nasil-yazilir'], ['Kazanılmış değer analizi', '/yazilar/kazanilmis-deger-analizi']] },
    en: { h: 'Daily production table', p: 'One day of production on a road job. Each line states the unit and how the quantity was measured; a line without a measurement method does not count as progress.',
      th: ['Work', 'Plan', 'Actual', 'Measurement method'], tr: [['Excavation (m³, in place)', '1,200', '1,080', 'Morning and evening survey, cross-section difference'], ['Fill (m³, compacted)', '900', '900', 'Layer area × thickness, passed compaction test'], ['Drainage pipe (m)', '120', '96', 'Laid length with approved levels'], ['Asphalt (t)', '640', '656', 'Weighbridge tickets, thickness checked by cores']],
      s: 'Excavation is 10% and drainage 20% behind; asphalt is 16 t over, which calls for a thickness check. Excavation counted in truckloads comes out too high because of bulking, so the unit is fixed as cubic metres in place.',
      l: [['Daily site report', '/yazilar/gunluk-santiye-raporu-nasil-yazilir'], ['Earned value analysis', '/yazilar/kazanilmis-deger-analizi']] } },
  'kalyon-insaat': {
    tr: { h: 'Kule vinçte düşey lojistik', p: 'Yüksek yapıda ekipler değil vinç saati yetmiyor. Bir vincin günde 10 saati var, gelecek üç haftanın planı 13 saat istiyor.',
      th: ['İş', 'İstenen (saat/gün)', 'Karardan sonra, gündüz'], tr: [['Kalıp nakli', '5,0', '5,0'], ['Donatı nakli', '3,5', '0 (akşam vardiyası)'], ['Cephe paneli', '2,5', '2,5'], ['Beton kovası', '2,0', '2,0'], ['Toplam', '13,0', '9,5']],
      s: 'Karar: donatı akşam vardiyasında kata çıkar, gündüz vinci kalıp ve cepheye kalır. İkinci vinç kiralamadan 3 saatlik açık kapanır. Karar üç haftalık plana vinç saati satırı olarak yazılır; ekip sayısı buna göre dağıtılır.',
      l: [['Üç haftalık plan şablonu (.xlsx)', '/sablonlar/uc-haftalik-detay-plan-sablonu.xlsx'], ['İş programı ve kritik yol', '/yazilar/is-programi-ve-kritik-yol']] },
    en: { h: 'Vertical logistics on a tower crane', p: 'On a high-rise it is crane hours, not crews, that run out. One crane has 10 hours a day; the plan for the next three weeks asks for 13.',
      th: ['Work', 'Requested (hours/day)', 'After the decision, daytime'], tr: [['Formwork lifts', '5.0', '5.0'], ['Rebar lifts', '3.5', '0 (evening shift)'], ['Façade panels', '2.5', '2.5'], ['Concrete skip', '2.0', '2.0'], ['Total', '13.0', '9.5']],
      s: 'Decision: rebar goes up in the evening shift, leaving the daytime crane to formwork and façade. The 3-hour gap closes without hiring a second crane. The decision enters the three-week plan as a crane-hours line, and crews are allocated accordingly.',
      l: [['Three-week look-ahead template (.xlsx)', '/sablonlar/uc-haftalik-detay-plan-sablonu.xlsx'], ['Construction schedule and critical path', '/yazilar/is-programi-ve-kritik-yol']] } },
};

// Örnek işin çizimi: değerler tablodakiyle aynıdır, aynı ölçekte karşılaştırılır
export const ORNEK_GORSEL: Record<string, Gorsel> = {
  'ucge-drs': {
    baslik: ['Dur ya da devam et: iki yolun karşılaştırması', 'Stop or carry on: the two ways compared'],
    satir: [['Örnek ölçüm 14 mm', 'Example reading 14 mm'], ['proje sınırı 10 mm', 'project limit 10 mm']],
    cubuk: [{ ad: ['Ek işçilik', 'Extra labour'], son: 90, sat: [
      { ad: ['Devam et, sonda düzelt', 'Carry on, correct at the end'], p: [{ v: 90, t: 'b' }], txt: ['90 kişi-gün', '90 person-days'] },
      { ad: ['Bir gün dur, her modülde ölç', 'Stop for a day, measure every module'], p: [{ v: 44 }], txt: ['44 kişi-gün', '44 person-days'] }] }],
    fark: ['Fark: 46 kişi-gün', 'Difference: 46 person-days'],
    olcek: { son: 16, birim: 'mm', im: [{ v: 14, ad: ['İlk ölçüm', 'First reading'], t: 'b' }, { v: 10, ad: ['Örnek sınır', 'Example limit'], t: 'g' }, { v: 6, ad: ['Düzeltme sonrası', 'After correction'], t: 'a' }] },
    not: ['Örnek senaryo. 10 mm bu örneğin varsayımıdır; sınırı her projenin şartnamesi belirler.', 'Example scenario. 10 mm is an assumption for this example; each project specification sets its own limit.'] },
  'metag-holding': {
    baslik: ['Üç teklif aynı bazda: avro, şantiye teslimi, süpervizör dahil', 'Three bids on one basis: euros, delivered to site, supervisor included'],
    cubuk: [{ son: 4110000, sat: [
      { ad: ['A teklifi', 'Bid A'], p: [{ v: 3727273 }, { v: 210000, t: 'c' }], txt: ['3.937.273 €', '€3,937,273'], not: ['Kurla çevrilen 3.727.273 € + kapsam 210.000 €', 'Converted €3,727,273 + scope €210,000'] },
      { ad: ['B teklifi', 'Bid B'], p: [{ v: 4050000 }], txt: ['4.050.000 €', '€4,050,000'], not: ['Düzeltme yok', 'No adjustment'] },
      { ad: ['C teklifi', 'Bid C'], p: [{ v: 3700000 }, { v: 410000, t: 'c' }], txt: ['4.110.000 €', '€4,110,000'], not: ['Gelen 3.700.000 € + kapsam 410.000 €', 'Received €3,700,000 + scope €410,000'] }] }],
    fark: ['A ile C arasındaki fark: 172.727 €', 'Difference between A and C: €172,727'],
    not: ['Taralı bölüm kapsam düzeltmesidir. Örnek kur 1 € = 1,10 $.', 'The hatched part is the scope adjustment. Example rate €1 = $1.10.'] },
  folkart: {
    baslik: ['24 dairede toplam değişim', 'Total change across 24 flats'],
    satir: [['Sıva −105,12 m²', 'Plaster −105.12 m²'], ['kaplama −30,24 m²', 'floor −30.24 m²'], ['süpürgelik −14,40 m', 'skirting −14.40 m']],
    not: ['Oda farkı × 24 daire. Örnek metraj; proje kaydı değildir.', 'Room difference × 24 flats. Example quantities, not a project record.'] },
  'hfc-group': {
    baslik: ['Aynı kat için iki sipariş', 'Two orders for the same floor'],
    cubuk: [{ son: 45, sat: [
      { ad: ['Göz kararı', 'By eye'], p: [{ v: 33, t: 'b' }, { v: 12, t: 'c' }], txt: ['45 levha', '45 sheets'], not: ['12 levha artar', '12 sheets left over'] },
      { ad: ['Model + %10 fire', 'Model + 10% waste'], p: [{ v: 33 }, { v: 4, t: 'c' }], txt: ['37 levha', '37 sheets'], not: ['4 levha artar', '4 sheets left over'] }] }],
    fark: ['Fark: 8 levha', 'Difference: 8 sheets'],
    bag: { a: ['Tesisat kapatma denetimi', 'Pre-line inspection'], ad: ['geçince', 'once passed'], b: ['Levha teslimi', 'Sheet delivery'] },
    not: ['Denetim randevusu kayarsa teslim tarihi de aynı gün kayar.', 'If the inspection slot moves, the delivery date moves the same day.'] },
  'dag-holding': {
    baslik: ['Bu dönem: talep ve bloklardan gelen toplam', 'This period: the claim and the total from the blocks'],
    cubuk: [{ son: 5300, sat: [
      { ad: ['Taşeronun talebi', 'Subcontractor’s claim'], p: [{ v: 4800, t: 'b' }, { v: 500, t: 'c' }], txt: ['5.300 m²', '5,300 m²'] },
      { ad: ['Blokların toplamı', 'Total from the blocks'], p: [{ v: 4800 }], txt: ['4.800 m²', '4,800 m²'] }] }],
    fark: ['Dönem sonucu 4.800 m², talepten 500 m² az', 'Period result 4,800 m², 500 m² below the claim'] },
  'tekfen-construction': {
    baslik: ['Plan ve gerçekleşen, her iş kendi biriminde', 'Plan and actual, each work in its own unit'],
    cubuk: [
      { ad: ['Kazı, m³ (yerinde)', 'Excavation, m³ (in place)'], son: 1200, sat: [{ ad: ['Plan', 'Plan'], p: [{ v: 1200, t: 'g' }], txt: ['1.200 m³', '1,200 m³'] }, { ad: ['Gerçekleşen', 'Actual'], p: [{ v: 1080, t: 'b' }], txt: ['1.080 m³ (%90)', '1,080 m³ (90%)'] }] },
      { ad: ['Dolgu, m³ (sıkışmış)', 'Fill, m³ (compacted)'], son: 900, sat: [{ ad: ['Plan', 'Plan'], p: [{ v: 900, t: 'g' }], txt: ['900 m³', '900 m³'] }, { ad: ['Gerçekleşen', 'Actual'], p: [{ v: 900 }], txt: ['900 m³ (%100)', '900 m³ (100%)'] }] },
      { ad: ['Drenaj borusu, m', 'Drainage pipe, m'], son: 120, sat: [{ ad: ['Plan', 'Plan'], p: [{ v: 120, t: 'g' }], txt: ['120 m', '120 m'] }, { ad: ['Gerçekleşen', 'Actual'], p: [{ v: 96, t: 'b' }], txt: ['96 m (%80)', '96 m (80%)'] }] },
      { ad: ['Asfalt, t', 'Asphalt, t'], son: 656, sat: [{ ad: ['Plan', 'Plan'], p: [{ v: 640, t: 'g' }], txt: ['640 t', '640 t'] }, { ad: ['Gerçekleşen', 'Actual'], p: [{ v: 656 }], txt: ['656 t (%102,5)', '656 t (102.5%)'] }] }],
    not: ['Kazı m³, drenaj metre ile ölçülür; iki satır toplanmaz.', 'Excavation is measured in m³ and drainage in metres; the two lines are never added.'] },
  'kalyon-insaat': {
    baslik: ['Bir günün vinç saati', 'Crane hours in one day'],
    cubuk: [{ son: 13, cizgi: { v: 10, ad: ['Gündüz kapasitesi: 10 saat', 'Daytime capacity: 10 hours'] }, sat: [
      { ad: ['İstenen', 'Requested'], p: [{ v: 9.5 }, { v: 3.5, t: 'b' }], txt: ['13,0 saat', '13.0 hours'] },
      { ad: ['Gündüz, karardan sonra', 'Daytime, after the decision'], p: [{ v: 9.5 }], txt: ['9,5 saat', '9.5 hours'] },
      { ad: ['Akşama alınan donatı', 'Rebar moved to the evening'], p: [{ v: 3.5, t: 'b' }], txt: ['3,5 saat', '3.5 hours'] }] }],
    fark: ['Gündüzde 0,5 saat boşluk kalır', 'Leaves 0.5 hours spare in the day'] },
};
