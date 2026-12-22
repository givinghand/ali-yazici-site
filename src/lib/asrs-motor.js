// ASRS anahtar teslim hesap motoru, v11.
// Hesap kuralları:
//  1. Kodun içinde sayı yok. Her fiyat, verimlilik, oran ya kullanıcı girdisidir ya da kaynağı, tarihi ve durumu yazılı
//     "varsayımlar ve kabuller" kütüphanesinden (src/data/asrs-kabuller.js) gelir. Kütüphane kapatılırsa motor yalnız girdiyle çalışır.
//  2. Girdisi olmayan kalem EKSİK VERİ olur, toplama katılmaz, listede kalır.
//  3. Durumlar: DOĞRULANMIŞ (fatura, puantaj, teklif) / KAYNAKLI (katalog, piyasa, yasal oran) / KABUL (mühendislik kabulü) / EKSİK VERİ.
//  4. Kapsama oranı gösterilir.  5. Farklı maliyet doğası olan şeyler tek satırda birleştirilmez.
//  6. Her birim fiyat kendi para biriminde (EUR / TL / USD); kur tarihli ve kaynaklı tek girdi.
//  7. Kütüphanedeki TL fiyatlar fiyat ayından son yayımlanan aya resmî endekslerle (TÜİK, TCMB) otomatik güncellenir.
import { KABUL_MAP } from '../data/asrs-kabuller.js';
import { BOLGE_IL, BOLGE_KAYNAK } from '../data/bolge-endeks.js';

export const D = 'DOĞRULANMIŞ';
export const K = 'KAYNAKLI';
export const KB = 'KABUL';
export const E = 'EKSİK VERİ';
export const KD = 'KAPSAM DIŞI';
export const PB = ['EUR', 'TL', 'USD'];
export const SURUM = 'v11';

// ------------------------------------------------------------------ Temel proje faktörleri
// [anahtar, TR, EN, birim]. Hepsi boş başlar. Kütüphane açıkken süre ve vardiya çarpanı boşsa kabullerden türetilir.
export const PROJE = [
  ['tonaj', 'Toplam çelik tonajı (raf + rack-clad taşıyıcı)', 'Total steel tonnage (racking + rack-clad structure)', 'ton'],
  ['koridor', 'Koridor sayısı', 'Number of aisles', 'adet'],
  ['crane', 'İstif makinesi (SRM) adedi', 'Number of stacker cranes (SRM)', 'adet'],
  ['palet', 'Palet pozisyonu', 'Pallet positions', 'adet'],
  ['L', 'Bina dış boyu (L)', 'Building length (L)', 'm'],
  ['W', 'Bina dış eni (W)', 'Building width (W)', 'm'],
  ['H', 'Saçak yüksekliği (H)', 'Eaves height (H)', 'm'],
  ['aks', 'Aks sayısı', 'Number of grid lines', 'adet'],
  ['ayak', 'Raf ayağı (dikme) sayısı', 'Number of uprights', 'adet'],
  ['ankrajAyak', 'Ayak başına ankraj', 'Anchors per upright', 'adet'],
  ['ss', 'Deprem: kısa periyot spektral ivme (Ss)', 'Seismic: short-period spectral acceleration (Ss)', 'g'],
  ['hacim', 'Sevkiyat hacmi (uzun profiller için)', 'Shipping volume (for long sections)', 'm³'],
  ['sure', 'Montaj süresi (iş programından)', 'Erection duration (from the schedule)', 'ay'],
  ['projeSure', 'Toplam proje süresi (iş programından)', 'Total project duration (from the schedule)', 'ay'],
  ['vardiya', 'Vardiya ve fazla mesai çarpanı', 'Shift and overtime factor', '×'],
];
// Seçimli proje faktörleri: [anahtar, TR, EN, seçenekler [değer, TR, EN]]
export const PROJE_SEC = [
  ['depoTipi', 'Depo tipi', 'Warehouse type', [['palet', 'Palet AS/RS (bina içinde)', 'Pallet AS/RS (inside a building)'], ['rackclad', 'Palet AS/RS, rack-clad', 'Pallet AS/RS, rack-clad'], ['miniload', 'Mini-load AS/RS', 'Mini-load AS/RS'], ['tepsi', 'Tepsi / kutu AS/RS', 'Tray / tote AS/RS'], ['shuttle', 'Shuttle / mekikli depo', 'Shuttle warehouse'], ['konvansiyonel', 'Konvansiyonel yüksek raf', 'Conventional high-bay racking']]],
  ['form', 'Bina formu', 'Building shape', [['dik', 'Dikdörtgen', 'Rectangular'], ['kose', 'Köşe minhalı', 'Corner cut-out'], ['coklu', 'Çoklu minha / L tipi', 'Multiple cut-outs / L-shape'], ['mega', 'Dikdörtgen, 10.000 m² üstü', 'Rectangular, over 10,000 m²']]],
  ['deprem', 'Deprem modül aralığı', 'Seismic module spacing', [['her', 'Her aksta', 'Every bay'], ['iki', '2 aksta bir', 'Every 2nd bay'], ['uc', '3 aksta bir', 'Every 3rd bay'], ['bes', '5 aksta bir', 'Every 5th bay'], ['yok', 'Deprem modülü yok', 'No seismic module']]],
  ['vardiyaProfil', 'Vardiya profili', 'Shift profile', [['gunduz', 'Yalnız gündüz, Pazar hariç', 'Day shift only, no Sundays'], ['pazar', 'Gündüz + Pazar mesaisi (×1,5)', 'Day + Sunday overtime (×1.5)'], ['cift', 'Çift vardiya + Pazar + ek saat', 'Double shift + Sunday + overtime']]],
];
export const DEPO_TIPI = PROJE_SEC[0][3];

// ------------------------------------------------------------------ Gruplar
export const GRUPLAR = [
  ['ST', 'Çelik malzeme', 'Steel material'],
  ['LG', 'Nakliye ve lojistik', 'Freight and logistics'],
  ['SA', 'Saha altyapı işleri', 'Site preparation works'],
  ['MO', 'Montaj işçiliği', 'Erection labour'],
  ['VE', 'Vinç ve ekipman', 'Cranes and equipment'],
  ['RC', 'Rack-clad yapı kabuğu', 'Rack-clad building envelope'],
  ['MK', 'Mekanik ve otomasyon', 'Mechanical and automation'],
  ['EL', 'Elektrik', 'Electrical'],
  ['YZ', 'Yazılım', 'Software'],
  ['YG', 'Yangın', 'Fire protection'],
  ['TD', 'Test, devreye alma, teslim', 'Testing, commissioning, handover'],
  ['MH', 'Mühendislik ve proje yönetimi', 'Engineering and project management'],
  ['SG', 'Şantiye giderleri', 'Site overheads'],
  ['FN', 'Finansal kalemler', 'Financial items'],
  ['TS', 'Teslim sonrası (opsiyonel modül)', 'After handover (optional module)'],
];
// ------------------------------------------------------------------ Bölgesel ücret endeksi
// Kaynak: SGK İstatistik Yıllığı, Tablo 1.17 (il bazında prime esas ortalama günlük kazanç). Türkiye sigortalı
// ağırlıklı ortalaması = 100. Yalnız TL ile fiyatlanan ücret kalemlerine (UCRET) uygulanır; malzeme, ekipman,
// kira, konaklama, yemek ve döviz kalemleri değişmez. Çarpan = proje ili endeksi ÷ 100 (birim fiyatlar Türkiye ortalaması düzeyinde).
export { BOLGE_KAYNAK };
export const BOLGE_TIP = [
  ['ozel', 'Özel sektör ücret düzeyi', 'Private-sector wage level'],
  ['gecici', 'Geçici iş yeri (şantiye) ücret düzeyi', 'Temporary workplace (site) wage level'],
  ['yok', 'Kullanma', 'Do not use'],
];
export const UCRET = new Set(['MO-01', 'MO-02', 'MO-03', 'MO-04', 'MO-05', 'MO-06', 'MO-08', 'MO-09', 'MO-10', 'SA-03', 'SA-05.2', 'EL-08', 'VE-03', 'VE-06.1', 'SG-05', 'SG-05.1', 'SG-05.2', 'SG-08', 'SG-10']);
const BE = {};
export function bolgeEndeks(tip = 'ozel') {
  if (BE[tip]) return BE[tip];
  const [n, v] = tip === 'gecici' ? [3, 4] : [1, 2];
  const ort = BOLGE_IL.reduce((a, r) => a + r[n] * r[v], 0) / BOLGE_IL.reduce((a, r) => a + r[n], 0);
  return (BE[tip] = Object.fromEntries(BOLGE_IL.map((r) => [r[0], Math.round((1000 * r[v]) / ort) / 10])));
}
export function bolgeCarpan(S) {
  const tip = S.bolge?.tip || 'ozel', il = S.lok?.proje?.il || '', baz = S.bolge?.baz || '';
  if (tip === 'yok' || !il) return { tip, il, baz, k: 1, aktif: false };
  const E = bolgeEndeks(tip), iIl = E[il], iBaz = baz ? E[baz] : 100;
  if (!(iIl > 0) || !(iBaz > 0)) return { tip, il, baz, k: 1, aktif: false };
  return { tip, il, baz, iIl, iBaz, k: Math.round((1000 * iIl) / iBaz) / 1000, aktif: true };
}

const FN_TABAN = GRUPLAR.map((g) => g[0]).filter((g) => g !== 'FN' && g !== 'TS');

// ------------------------------------------------------------------ Kalemler
// k kod, g grup, ad/en, b birim, f/fe miktar mantığı, q(get, has, x) miktar, x kaleme özel girdiler, pb önerilen para birimi,
// lib kütüphanedeki birim fiyat, cf(get) tutar çarpanı, oran yüzde kalemi (taban grupları), off varsayılan kapsam dışı, yeni eklenen kalem.
// get('p.x') proje, get('x.y') kalem girdisi, get('d.z') türetilen, get('k.id') kütüphane. Eksik olan her şey listelenir.
const p = (k) => `p.${k}`;
const tonaj = (g) => g(p('tonaj'));
const taban = (g) => g(p('L')) * g(p('W'));
const cephe = (g) => 2 * (g(p('L')) + g(p('W'))) * g(p('H'));
const paket = () => 1;
const XA = (k, tr, en, b) => [k, tr, en, b];
const adet = XA('adet', 'Adet', 'Quantity', 'adet');
const xOr = (g, h, key, alt) => (h(key) ? g(key) : alt());
const ay = (g) => g(p('sure'));

const EKIPLER = [
  ['MO-01', 'Sıkım tezgahında modül montajı ekibi', 'Module assembly on the jig crew', 'tork'],
  ['MO-02', 'Modüller arası ara örme ekibi (deprem duyarlı)', 'Infill erection crew (seismic-sensitive)', 'deprem'],
  ['MO-03', 'Cıvata tamamlama ve sıkım ekibi', 'Bolt completion and torquing crew', 'tork'],
  ['MO-04', 'Harita kontrolü ve grout dökümü ekibi', 'Survey check and grouting crew', ''],
  ['MO-05', 'Ayak toplama tezgahı ekibi', 'Upright assembly jig crew', ''],
];

export const KALEMLER = [
  // 4.1 Çelik malzeme
  { k: 'ST-01', g: 'ST', ad: 'Hammadde (rulo / sac / profil)', en: 'Raw material (coil / sheet / section)', b: 'ton', f: 'Tonaj × (1 + kesim firesi)', fe: 'Tonnage × (1 + cutting scrap)', x: [XA('fire', 'Kesim firesi', 'Cutting scrap', '%')], q: (g) => tonaj(g) * (1 + g('x.fire') / 100), pb: 'EUR', endeks: '24.1' },
  { k: 'ST-02', g: 'ST', ad: 'İmalat (rulo form, kesme, delme, kaynak)', en: 'Fabrication (roll forming, cutting, punching, welding)', b: 'ton', f: 'Tonaj', fe: 'Tonnage', q: tonaj, pb: 'EUR', endeks: '24.3' },
  { k: 'ST-03', g: 'ST', ad: 'Yüzey işlemi', en: 'Surface treatment', b: 'ton', f: 'Seçilen işlemin uygulandığı tonaj', fe: 'Tonnage receiving the selected treatment', x: [['islem', 'İşlem', 'Treatment', '', 'sel', [['pregalv', 'Pregalvaniz', 'Pre-galvanised'], ['hdg', 'Sıcak daldırma galvaniz (HDG)', 'Hot-dip galvanised (HDG)'], ['boya', 'Boya / toz boya', 'Paint / powder coat']]], XA('pay', 'İşlem gören tonaj payı', 'Share of tonnage treated', '%')], q: (g) => tonaj(g) * g('x.pay') / 100, pb: 'EUR' },
  { k: 'ST-04', g: 'ST', ad: 'Cıvata, somun, rondela', en: 'Bolts, nuts, washers', b: 'adet', f: 'Bağlantı adedi; adet yoksa tonaj × ton başına bağlantı (kaynaklı oran)', fe: 'Connection count; without it, tonnage × connections per tonne (sourced ratio)', x: [XA('adet', 'Bağlantı adedi', 'Connection count', 'adet'), XA('oran', 'Ton başına bağlantı', 'Connections per tonne', 'adet/ton')], q: (g, h) => (h('x.adet') ? g('x.adet') : h('x.oran') ? tonaj(g) * g('x.oran') : g('x.adet') * g('x.oran')), pb: 'EUR' },
  { k: 'ST-05.1', g: 'ST', ad: 'Ayak plakaları', en: 'Base plates', b: 'adet', f: 'Raf ayağı sayısı', fe: 'Number of uprights', q: (g) => g(p('ayak')), pb: 'EUR' },
  { k: 'ST-05.2', g: 'ST', ad: 'Deprem bağlantıları', en: 'Seismic connections', b: 'adet', f: 'Statik projeden adet', fe: 'Count from the structural design', x: [adet], q: (g) => g('x.adet'), pb: 'EUR' },
  { k: 'ST-05.3', g: 'ST', ad: 'Ray konsolları', en: 'Rail brackets', b: 'adet', f: 'İmalat çiziminden adet', fe: 'Count from shop drawings', x: [adet], q: (g) => g('x.adet'), pb: 'EUR' },
  { k: 'ST-06', g: 'ST', ad: 'Yedek malzeme (montaj yedeği)', en: 'Spare material (erection spares)', b: '€', f: 'Kesim firesi ST-01’de', fe: 'Cutting scrap is in ST-01', oran: ['ST'], pb: '%' },
  { k: 'ST-07', g: 'ST', yeni: 1, ad: 'Raf aksesuarları (ayak koruyucu, palet dayama, etiket)', en: 'Rack accessories (upright guards, pallet stops, labels)', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'EUR' },

  // 4.2 Nakliye ve lojistik
  { k: 'LG-01', g: 'LG', ad: 'Fabrika → şantiye nakliye', en: 'Factory → site freight', b: 'sefer', f: 'MAX(⌈tonaj / araç kapasitesi⌉, ⌈hacim / araç hacmi⌉)', fe: 'MAX(⌈tonnage / truck capacity⌉, ⌈volume / truck volume⌉)', x: [['tip', 'Araç tipi', 'Vehicle type', '', 'sel', [['tir', 'Tır', 'Articulated truck'], ['lowbed', 'Lowbed', 'Low-bed'], ['konteyner', 'Konteyner', 'Container']]], XA('kap', 'Araç kapasitesi', 'Vehicle capacity', 'ton'), XA('hacim', 'Araç hacmi', 'Vehicle volume', 'm³')], q: (g, h) => arac(g, h), pb: 'TL', endeks: '19.2' },
  { k: 'LG-02', g: 'LG', ad: 'Yükleme / boşaltma (vinç, forklift)', en: 'Loading / unloading (crane, forklift)', b: 'sefer', f: 'LG-01 araç sayısı', fe: 'LG-01 vehicle count', q: (g) => g('d.arac'), pb: 'TL' },
  { k: 'LG-03', g: 'LG', ad: 'Nakliye sigortası', en: 'Transit insurance', b: '€', f: '', fe: '', oran: ['ST'], pb: '%' },
  { k: 'LG-04', g: 'LG', ad: 'Gümrük ve ithalat masrafları (ithal ekipman)', en: 'Customs and import costs (imported equipment)', b: 'paket', f: 'Paket (ithal ekipman yoksa kapsam dışı bırakın)', fe: 'Lump sum (set out of scope if nothing is imported)', q: paket, pb: 'EUR' },
  { k: 'LG-05', g: 'LG', ad: 'Ekipman nakliyesi (istif makinesi, konveyör, pano)', en: 'Equipment freight (cranes, conveyors, panels)', b: 'sefer', f: 'Araç sayısı', fe: 'Number of vehicles', x: [XA('n', 'Araç sayısı', 'Vehicles', 'sefer')], q: (g) => g('x.n'), pb: 'EUR' },
  { k: 'LG-06', g: 'LG', ad: 'Şantiye içi stok sahası ve taşıma', en: 'On-site laydown area and handling', b: 'ton', f: 'Tonaj', fe: 'Tonnage', q: tonaj, pb: 'TL' },
  { k: 'LG-07', g: 'LG', yeni: 1, ad: 'Mobilizasyon / demobilizasyon', en: 'Mobilisation / demobilisation', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'TL' },

  // 4.3 Saha altyapı işleri
  { k: 'SA-01', g: 'SA', ad: 'Aplikasyon ve harita ölçümü', en: 'Setting out and survey', b: 'aks', f: 'Aks sayısı', fe: 'Number of grid lines', q: (g) => g(p('aks')), pb: 'TL' },
  { k: 'SA-02', g: 'SA', ad: 'Zemin düzlük kontrolü', en: 'Floor flatness survey', b: 'm²', f: 'L × W', fe: 'L × W', q: taban, pb: 'TL' },
  { k: 'SA-03', g: 'SA', ad: 'Karot delme ve ankraj ekimi işçiliği', en: 'Core drilling and anchor setting labour', b: 'delik', f: 'Ayak × ayak başına ankraj; yoksa koridor × 2 raf hattı × hat başına delik', fe: 'Uprights × anchors per upright; otherwise aisles × 2 rack lines × holes per line', q: (g) => g('d.delik'), lib: 'F.karot', pb: 'TL' },
  { k: 'SA-04', g: 'SA', ad: 'Kimyasal ankraj ve tij malzemesi', en: 'Chemical anchor and rod material', b: 'delik', f: 'Delik sayısı', fe: 'Number of holes', q: (g) => g('d.delik'), pb: 'EUR' },
  { k: 'SA-05.1', g: 'SA', ad: 'Grout malzemesi', en: 'Grout material', b: 'ayak', f: 'Ayak sayısı', fe: 'Number of uprights', q: (g) => g(p('ayak')), pb: 'EUR', endeks: '23.5' },
  { k: 'SA-05.2', g: 'SA', off: 1, ad: 'Grout işçiliği', en: 'Grouting labour', b: 'ayak', f: 'Ayak sayısı (MO-04 ekibi grout yapıyorsa kapsam dışı bırakın)', fe: 'Number of uprights (set out of scope if crew MO-04 grouts)', q: (g) => g(p('ayak')), pb: 'TL' },
  { k: 'SA-06', g: 'SA', yeni: 1, ad: 'Zemin etüdü ve plaka yükleme deneyi', en: 'Ground investigation and plate load test', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'TL' },
  { k: 'SA-07', g: 'SA', yeni: 1, ad: 'Radye temel / zemin betonu (yüklenici kapsamındaysa)', en: 'Raft foundation / floor slab (if in contractor scope)', b: 'm²', f: 'L × W', fe: 'L × W', q: taban, pb: 'TL', endeks: '23.63' },

  // 4.4 Montaj işçiliği: ekip kişi-günü = kişi × (tonaj ÷ ekip verimi); verim girilmezse tonaj × kişi-gün/ton × ekip payı × ölçek (× deprem çarpanı)
  ...EKIPLER.map(([k, ad, en, tip]) => ({
    k, g: 'MO', ad, en, b: 'kişi-gün', ekip: 1, tork: tip === 'tork', lib: 'L.yevmiye', pb: 'TL',
    f: `Kişi × (tonaj ÷ ekip verimi); verim yoksa tonaj × montaj verimi × ekip payı × ölçek${tip === 'deprem' ? ' × deprem çarpanı' : ''}; tutar × vardiya çarpanı`,
    fe: `Crew × (tonnage ÷ crew output); without output, tonnage × productivity × crew share × scale${tip === 'deprem' ? ' × seismic factor' : ''}; amount × shift factor`,
    x: [XA('kisi', 'Ekip kişi sayısı', 'Crew size', 'kişi'), XA('verim', 'Ekip verimi', 'Crew output', 'ton/gün')],
    q: (g, h) => (h('x.kisi') || h('x.verim') ? g('x.kisi') * (tonaj(g) / g('x.verim')) : tonaj(g) * g('k.F.agTon') * g(`k.F.pay.${k}`) * g('d.olcek') * (tip === 'deprem' ? g('d.deprem') : 1)),
    cf: (g) => g(p('vardiya')),
    not: 'Birim fiyat net yevmiyedir. SGK, vergi, yemek ve konaklama ayrı kalemlerde.', note: 'Unit price is the net day rate. Social security, tax, meals and lodging are separate items.',
  })),
  { k: 'MO-06', g: 'MO', yeni: 1, ad: 'Montaj şefi ve formenler', en: 'Erection manager and foremen', b: 'kişi-ay', f: 'Kişi × montaj süresi', fe: 'People × erection duration', x: [XA('kisi', 'Kişi', 'People', 'kişi')], q: (g) => g('x.kisi') * ay(g), pb: 'TL' },
  { k: 'MO-07', g: 'MO', yeni: 1, ad: 'Saha kaynak işleri ve sarf malzemesi', en: 'Site welding and consumables', b: 'ton', f: 'Tonaj', fe: 'Tonnage', q: tonaj, lib: 'E.kaynakTon', pb: 'TL' },
  { k: 'MO-08', g: 'MO', yeni: 1, ad: 'Haritacı / ölçüm mühendisi', en: 'Surveyor / survey engineer', b: 'kişi-ay', f: 'Kişi × montaj süresi', fe: 'People × erection duration', x: [XA('kisi', 'Kişi', 'People', 'kişi')], q: (g, h) => xOr(g, h, 'x.kisi', () => 1) * ay(g), lib: 'L.harita', pb: 'TL' },
  { k: 'MO-09', g: 'MO', yeni: 1, ad: 'SGK ve işsizlik primi', en: 'Social security and unemployment premium', b: 'kişi-gün', f: 'Montaj ekipleri + destek kadrosu fiili kişi-günü', fe: 'Actual person-days of erection crews + support staff', q: (g) => g('d.adamGun') + g('d.destekAG'), lib: 'L.sgk', pb: 'TL' },
  { k: 'MO-10', g: 'MO', yeni: 1, ad: 'Gelir vergisi ve muhtasar yükü', en: 'Income tax and withholding', b: 'kişi-gün', f: 'Montaj ekipleri + destek kadrosu fiili kişi-günü', fe: 'Actual person-days of erection crews + support staff', q: (g) => g('d.adamGun') + g('d.destekAG'), lib: 'L.gv', pb: 'TL' },
  { k: 'MO-11', g: 'MO', yeni: 1, off: 1, ad: 'Kıdem ve ihbar tazminatları', en: 'Severance and notice pay', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'TL', not: 'Çoğu taşeron sözleşmesinde ayrı ödenmez; gerekirse açın.', note: 'Usually not paid separately under subcontracts; switch on if needed.' },

  // 4.5 Vinç ve ekipman
  { k: 'VE-01', g: 'VE', ad: 'Kule vinç kirası', en: 'Tower crane rental', b: 'vinç-ay', f: 'Toplam vinç-ay; girilmezse vinç adedi × montaj süresi × vinç kullanım oranı (vinçler aşamalı gelip gider); adet girilmezse ⌈koridor ÷ vinç başına koridor⌉', fe: 'Total crane-months; otherwise cranes × erection duration × crane utilisation (cranes arrive and leave in phases); without a count, ⌈aisles ÷ aisles per crane⌉', x: [XA('n', 'Vinç adedi', 'Cranes', 'adet'), XA('vay', 'Toplam vinç-ay (biliniyorsa)', 'Total crane-months (if known)', 'vinç-ay')], q: (g) => g('d.vincAy'), lib: 'V.kira', pb: 'TL' },
  { k: 'VE-02', g: 'VE', ad: 'Kule vinç kurulum bedeli', en: 'Tower crane erection fee', b: 'vinç', f: 'Vinç adedi', fe: 'Crane count', q: (g) => g('d.vinc'), lib: 'V.kurulum', pb: 'TL' },
  { k: 'VE-02.1', g: 'VE', yeni: 1, ad: 'Kule vinç söküm bedeli', en: 'Tower crane dismantling fee', b: 'vinç', f: 'Vinç adedi', fe: 'Crane count', q: (g) => g('d.vinc'), lib: 'V.sokum', pb: 'TL' },
  { k: 'VE-02.2', g: 'VE', yeni: 1, ad: 'Kule vinç nakliyesi (gidiş-dönüş)', en: 'Tower crane haulage (both ways)', b: 'tır', f: 'Vinç adedi × vinç başına tır × 2', fe: 'Cranes × trucks per crane × 2', q: (g) => g('d.vinc') * g('k.V.tirVinc') * 2, lib: 'V.tir', pb: 'TL' },
  { k: 'VE-02.3', g: 'VE', yeni: 1, ad: 'Tır yükleme, depo indirme ve depo vinci', en: 'Truck loading, yard unloading and yard crane', b: 'işlem', f: 'Vinç adedi × vinç başına işlem', fe: 'Cranes × operations per crane', q: (g) => g('d.vinc') * g('k.V.yuklemeIslem'), lib: 'V.yukleme', pb: 'TL' },
  { k: 'VE-02.4', g: 'VE', yeni: 1, ad: 'Kurulum ve söküm için mobil vinç', en: 'Mobile crane for erection and dismantling', b: 'gün', f: 'Vinç adedi × vinç başına mobil vinç günü', fe: 'Cranes × mobile crane days per crane', q: (g) => g('d.vinc') * g('k.V.mobilGun'), lib: 'V.mobil', pb: 'TL' },
  { k: 'VE-02.5', g: 'VE', yeni: 1, ad: 'Kule vinç kırılma sigortası', en: 'Tower crane breakdown insurance', b: 'vinç-ay', f: 'VE-01 vinç-ay', fe: 'VE-01 crane-months', q: (g) => g('d.vincAy'), lib: 'V.sigorta', pb: 'TL' },
  { k: 'VE-02.6', g: 'VE', yeni: 1, ad: 'Kule vinç bakım, servis, arıza ve parça', en: 'Tower crane maintenance, service, breakdowns and parts', b: 'vinç-ay', f: 'VE-01 vinç-ay', fe: 'VE-01 crane-months', q: (g) => g('d.vincAy'), lib: 'V.bakim', pb: 'TL' },
  { k: 'VE-02.7', g: 'VE', yeni: 1, off: 1, ad: 'Kule vinç saha içi yer değiştirme (deplasman)', en: 'Tower crane relocation on site', b: 'adet', f: 'Yer değiştirme sayısı', fe: 'Number of relocations', x: [adet], q: (g) => g('x.adet'), lib: 'V.deplasman', pb: 'TL' },
  { k: 'VE-03', g: 'VE', ad: 'Kule vinç operatörleri', en: 'Tower crane operators', b: 'kişi-gün', f: 'Vinç × süre × operatör kişi-gün/vinç/ay × (gündüzde payı) × (1 + gece ek mesai payı)', fe: 'Cranes × duration × operator person-days/crane/month × (day share) × (1 + night overtime share)', q: (g) => g('d.opAG') * (g('d.gece') ? 1 + g('k.V.opMesai') : 1), lib: 'L.op', pb: 'TL' },
  { k: 'VE-04', g: 'VE', ad: 'Mobil vinç (montaj için, operatörlü)', en: 'Mobile crane (for erection, with operator)', b: 'gün', f: 'İş programından mobil vinç günü', fe: 'Mobile crane days from the schedule', x: [XA('gun', 'Vinç-gün', 'Crane-days', 'gün')], q: (g) => g('x.gun'), pb: 'TL' },
  { k: 'VE-05', g: 'VE', ad: 'Manlift / makaslı platform', en: 'Boom lift / scissor lift', b: 'adet-ay', f: 'Adet × montaj süresi', fe: 'Units × erection duration', x: [adet], q: (g) => g('x.adet') * ay(g), pb: 'TL' },
  { k: 'VE-06', g: 'VE', ad: 'Forklift kirası ve yakıt', en: 'Forklift rental and fuel', b: 'forklift-ay', f: 'Forklift-ay; girilmezse MAX(2, montaj süresi × oran)', fe: 'Forklift-months; otherwise MAX(2, duration × ratio)', x: [XA('n', 'Forklift-ay', 'Forklift-months', 'forklift-ay')], q: (g) => g('d.forkliftAy'), lib: 'E.forklift', pb: 'TL' },
  { k: 'VE-06.1', g: 'VE', yeni: 1, ad: 'Forklift operatörü', en: 'Forklift operator', b: 'kişi-ay', f: 'VE-06 forklift-ay', fe: 'VE-06 forklift-months', q: (g) => g('d.forkliftAy'), lib: 'L.forkOp', pb: 'TL' },
  { k: 'VE-07', g: 'VE', ad: 'Tork cihazları', en: 'Torque tools', b: 'adet', f: 'Adet; girilmezse ⌈tork ekipleri pik kişisi × oran⌉', fe: 'Quantity; otherwise ⌈peak crew of torque crews × ratio⌉', x: [adet], q: (g, h) => xOr(g, h, 'x.adet', () => Math.ceil(g('d.pikTork') * g('k.E.torkOran') - 1e-9)), lib: 'E.tork', pb: 'TL' },
  { k: 'VE-08', g: 'VE', ad: 'Spiral, kesme/taşlama diskleri ve el aletleri', en: 'Angle grinders, discs and hand tools', b: 'ton', f: 'Tonaj', fe: 'Tonnage', q: tonaj, lib: 'E.spiralTon', pb: 'TL' },
  { k: 'VE-09', g: 'VE', yeni: 1, ad: 'Kırıcı-delici (ağır hizmet)', en: 'Heavy-duty breaker drill', b: 'adet', f: 'Adet', fe: 'Quantity', x: [adet], q: (g, h) => xOr(g, h, 'x.adet', () => 1), lib: 'E.kirici', pb: 'TL' },
  { k: 'VE-10', g: 'VE', yeni: 1, ad: 'Calaskar / çektirme', en: 'Chain hoists / come-alongs', b: 'adet', f: 'Adet', fe: 'Quantity', x: [adet], q: (g, h) => xOr(g, h, 'x.adet', () => g('k.E.calaskarN')), lib: 'E.calaskar', pb: 'TL' },
  { k: 'VE-11', g: 'VE', yeni: 1, ad: 'Vinç sapanları ve mapa takımları', en: 'Crane slings and shackle sets', b: 'adet', f: 'Adet; girilmezse ⌈vinç × vinç başına takım⌉', fe: 'Quantity; otherwise ⌈cranes × sets per crane⌉', x: [adet], q: (g, h) => xOr(g, h, 'x.adet', () => Math.ceil(g('d.vinc') * g('k.E.sapanVinc') - 1e-9)), lib: 'E.sapan', pb: 'TL' },

  // 4.7 Rack-clad yapı kabuğu
  { k: 'RC-01', g: 'RC', ad: 'Çatı kaplama', en: 'Roof cladding', b: 'm²', f: 'L × W', fe: 'L × W', q: taban, pb: 'EUR' },
  { k: 'RC-02', g: 'RC', ad: 'Cephe kaplama', en: 'Wall cladding', b: 'm²', f: '2 × (L + W) × H', fe: '2 × (L + W) × H', q: cephe, pb: 'EUR' },
  { k: 'RC-03', g: 'RC', ad: 'Yalıtım', en: 'Insulation', b: 'm²', f: 'Çatı + cephe alanı', fe: 'Roof + wall area', q: (g) => taban(g) + cephe(g), pb: 'EUR' },
  { k: 'RC-04', g: 'RC', ad: 'Oluk ve yağmur iniş', en: 'Gutters and downpipes', b: 'm', f: 'Çatı planından metraj', fe: 'Length from the roof plan', x: [XA('m', 'Metraj', 'Length', 'm')], q: (g) => g('x.m'), pb: 'TL' },
  { k: 'RC-05', g: 'RC', ad: 'Aydınlatma', en: 'Lighting', b: 'm²', f: 'L × W', fe: 'L × W', q: taban, pb: 'TL' },
  { k: 'RC-06', g: 'RC', ad: 'Kapılar', en: 'Doors', b: 'adet', f: 'Adet', fe: 'Quantity', x: [adet], q: (g) => g('x.adet'), pb: 'EUR' },
  { k: 'RC-07', g: 'RC', ad: 'Duman tahliye', en: 'Smoke ventilation', b: 'adet', f: 'Adet', fe: 'Quantity', x: [adet], q: (g) => g('x.adet'), pb: 'EUR' },
  { k: 'RC-08', g: 'RC', yeni: 1, ad: 'Yükleme rampası ve dock ekipmanı', en: 'Loading docks and dock equipment', b: 'adet', f: 'Rampa adedi', fe: 'Number of docks', x: [adet], q: (g) => g('x.adet'), pb: 'EUR' },
  { k: 'RC-09', g: 'RC', yeni: 1, off: 1, ad: 'İklimlendirme / sıcaklık kontrolü (ilaç, gıda, soğuk depo)', en: 'HVAC / temperature control (pharma, food, cold store)', b: 'm³', f: 'L × W × H', fe: 'L × W × H', q: (g) => taban(g) * g(p('H')), pb: 'EUR' },

  // 4.8 Mekanik ve otomasyon
  { k: 'MK-01', g: 'MK', ad: 'İstif makinesi (SRM)', en: 'Stacker cranes', b: 'adet', f: 'Makine adedi', fe: 'Number of cranes', q: (g) => g(p('crane')), pb: 'EUR', endeks: '28.22' },
  { k: 'MK-02', g: 'MK', ad: 'İstif makinesi rayı malzemesi', en: 'Crane rail material', b: 'm', f: 'Ray metrajı; girilmezse koridor × koridor başına metraj', fe: 'Rail length; otherwise aisles × length per aisle', x: [XA('m', 'Ray metrajı', 'Rail length', 'm')], q: (g) => g('d.ray'), pb: 'EUR', endeks: '24.1' },
  { k: 'MK-02.1', g: 'MK', yeni: 1, ad: 'İstif makinesi rayı montaj işçiliği', en: 'Crane rail installation labour', b: 'm', f: 'MK-02 ray metrajı', fe: 'MK-02 rail length', q: (g) => g('d.ray'), lib: 'F.rayMontaj', pb: 'EUR' },
  { k: 'MK-03', g: 'MK', ad: 'Busbar / enerji hattı', en: 'Busbar / power rail', b: 'm', f: 'Busbar metrajı', fe: 'Busbar length', x: [XA('m', 'Busbar metrajı', 'Busbar length', 'm')], q: (g) => g('x.m'), pb: 'EUR' },
  { k: 'MK-04', g: 'MK', ad: 'Konveyör hatları', en: 'Conveyor lines', b: 'm', f: 'Konveyör metrajı', fe: 'Conveyor length', x: [XA('m', 'Konveyör metrajı', 'Conveyor length', 'm')], q: (g) => g('x.m'), pb: 'EUR', endeks: '28.22' },
  { k: 'MK-05', g: 'MK', ad: 'Transfer araçları ve asansörler', en: 'Transfer cars and lifts', b: 'adet', f: 'Adet', fe: 'Quantity', x: [adet], q: (g) => g('x.adet'), pb: 'EUR' },
  { k: 'MK-06', g: 'MK', ad: 'P&D istasyonları', en: 'P&D stations', b: 'adet', f: 'Adet', fe: 'Quantity', x: [adet], q: (g) => g('x.adet'), pb: 'EUR' },
  { k: 'MK-07', g: 'MK', ad: 'Palet kontur kontrolü', en: 'Pallet profile check', b: 'adet', f: 'Adet', fe: 'Quantity', x: [adet], q: (g) => g('x.adet'), pb: 'EUR' },
  { k: 'MK-08', g: 'MK', yeni: 1, ad: 'İstif makinesi bakım alanı, çit ve erişim merdivenleri', en: 'Crane maintenance area, fencing and access ladders', b: 'koridor', f: 'Koridor sayısı', fe: 'Number of aisles', q: (g) => g(p('koridor')), pb: 'EUR' },
  { k: 'MK-09', g: 'MK', yeni: 1, off: 1, ad: 'Mekik, mini-load ya da tepsi makinesi', en: 'Shuttle, mini-load or tray machine', b: 'adet', f: 'Adet (şarj ve lift MK-05’te); fiyatı tedarikçi teklifinden girin', fe: 'Quantity (chargers and lifts in MK-05); enter the price from a supplier quote', x: [adet], q: (g) => g('x.adet'), pb: 'EUR' },

  // 4.9 Elektrik
  { k: 'EL-01', g: 'EL', ad: 'OG panolar ve trafo', en: 'MV switchgear and transformer', b: 'adet', f: 'Adet', fe: 'Quantity', x: [adet], q: (g) => g('x.adet'), pb: 'EUR' },
  { k: 'EL-02', g: 'EL', ad: 'AG panolar', en: 'LV panels', b: 'adet', f: 'Adet', fe: 'Quantity', x: [adet], q: (g) => g('x.adet'), pb: 'EUR' },
  { k: 'EL-03', g: 'EL', ad: 'Kablo tavası', en: 'Cable trays', b: 'm', f: 'Metraj', fe: 'Length', x: [XA('m', 'Metraj', 'Length', 'm')], q: (g) => g('x.m'), pb: 'TL' },
  { k: 'EL-04', g: 'EL', ad: 'Saha kablolaması', en: 'Field cabling', b: 'm', f: 'Metraj', fe: 'Length', x: [XA('m', 'Metraj', 'Length', 'm')], q: (g) => g('x.m'), pb: 'TL' },
  { k: 'EL-05', g: 'EL', ad: 'Topraklama', en: 'Earthing', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'TL' },
  { k: 'EL-06', g: 'EL', yeni: 1, ad: 'Yıldırımdan korunma (paratoner)', en: 'Lightning protection', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'TL' },
  { k: 'EL-07', g: 'EL', yeni: 1, ad: 'UPS ve jeneratör', en: 'UPS and generator', b: 'adet', f: 'Adet', fe: 'Quantity', x: [adet], q: (g) => g('x.adet'), pb: 'EUR' },
  { k: 'EL-08', g: 'EL', yeni: 1, ad: 'Elektrik ve istif makinesi ön hazırlık ekibi', en: 'Electrical and stacker crane preparation crew', b: 'kişi-gün', f: 'Koridor × koridor başına kişi-gün', fe: 'Aisles × person-days per aisle', q: (g) => g(p('koridor')) * g('k.F.elKor'), lib: 'L.elDestek', pb: 'TL' },

  // 4.10 Yazılım
  { k: 'YZ-01', g: 'YZ', ad: 'WMS lisansı', en: 'WMS licence', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'EUR' },
  { k: 'YZ-02', g: 'YZ', ad: 'WCS lisansı', en: 'WCS licence', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'EUR' },
  { k: 'YZ-03', g: 'YZ', ad: 'PLC ve koridor başı kontrol yazılımı', en: 'PLC and per-aisle control software', b: 'koridor', f: 'Koridor sayısı', fe: 'Number of aisles', q: (g) => g(p('koridor')), pb: 'EUR' },
  { k: 'YZ-04', g: 'YZ', ad: 'ERP entegrasyonu', en: 'ERP integration', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'EUR' },
  { k: 'YZ-05', g: 'YZ', yeni: 1, ad: 'Sunucu, ağ ve el terminalleri', en: 'Servers, network and handheld terminals', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'EUR' },

  // 4.11 Yangın
  { k: 'YG-01', g: 'YG', ad: 'Yangın algılama', en: 'Fire detection', b: 'm²', f: 'L × W', fe: 'L × W', q: taban, pb: 'EUR' },
  { k: 'YG-02', g: 'YG', ad: 'Raf içi sprinkler', en: 'In-rack sprinklers', b: 'm²', f: 'L × W', fe: 'L × W', q: taban, pb: 'EUR' },
  { k: 'YG-03', g: 'YG', ad: 'Tavan ESFR', en: 'Ceiling ESFR', b: 'm²', f: 'L × W', fe: 'L × W', q: taban, pb: 'EUR' },
  { k: 'YG-04', g: 'YG', off: 1, ad: 'Oksijen azaltma sistemi', en: 'Oxygen reduction system', b: 'm³', f: 'L × W × H', fe: 'L × W × H', q: (g) => taban(g) * g(p('H')), pb: 'EUR' },
  { k: 'YG-05', g: 'YG', yeni: 1, ad: 'Yangın suyu deposu ve pompa dairesi', en: 'Fire water tank and pump room', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'TL' },

  // 4.12 Test, devreye alma, teslim
  { k: 'TD-01', g: 'TD', ad: 'FAT (fabrika kabul testi)', en: 'FAT (factory acceptance test)', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'EUR' },
  { k: 'TD-02', g: 'TD', ad: 'SAT ve devreye alma', en: 'SAT and commissioning', b: 'koridor', f: 'Koridor sayısı', fe: 'Number of aisles', q: (g) => g(p('koridor')), pb: 'EUR' },
  { k: 'TD-03', g: 'TD', ad: 'Eğitim', en: 'Training', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'EUR' },
  { k: 'TD-04', g: 'TD', ad: 'Dokümantasyon', en: 'Documentation', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'EUR' },
  { k: 'TD-05', g: 'TD', ad: 'As-built çizimler', en: 'As-built drawings', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'TL' },
  { k: 'TD-06', g: 'TD', off: 1, ad: 'Validasyon (IQ / OQ / PQ, ilaç projelerinde)', en: 'Validation (IQ / OQ / PQ, pharma projects)', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'EUR' },
  { k: 'TD-07', g: 'TD', yeni: 1, ad: 'Raf tolerans ölçümü ve yük testi (EN 15620)', en: 'Rack tolerance survey and load test (EN 15620)', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'TL' },

  // 4.13 Mühendislik ve proje yönetimi
  { k: 'MH-01', g: 'MH', ad: 'Statik hesap', en: 'Structural calculation', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'EUR' },
  { k: 'MH-02', g: 'MH', ad: 'İmalat çizimleri', en: 'Shop drawings', b: 'ton', f: 'Tonaj', fe: 'Tonnage', q: tonaj, pb: 'EUR' },
  { k: 'MH-03', g: 'MH', ad: 'Onay süreçleri', en: 'Approval process', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'TL' },
  { k: 'MH-04', g: 'MH', ad: 'Proje yönetimi', en: 'Project management', b: 'ay', f: 'Toplam proje süresi', fe: 'Total project duration', q: (g) => g(p('projeSure')), pb: 'EUR' },
  { k: 'MH-05', g: 'MH', ad: 'Süpervizörlük', en: 'Supervision', b: 'kişi-ay', f: 'Süpervizör × montaj süresi', fe: 'Supervisors × erection duration', x: [XA('kisi', 'Süpervizör', 'Supervisors', 'kişi')], q: (g) => g('x.kisi') * ay(g), pb: 'EUR' },
  { k: 'MH-06', g: 'MH', yeni: 1, ad: 'Yapı ruhsatı, yapı denetim ve harçlar (rack-clad)', en: 'Building permit, inspection and fees (rack-clad)', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'TL' },

  // 4.6 Şantiye giderleri
  { k: 'SG-01', g: 'SG', ad: 'Koğuş ve konaklama', en: 'Dormitory and lodging', b: 'kişi-gün', f: 'Çelikçi + vinç ve forklift operatörü fiili kişi-günü', fe: 'Actual person-days of erectors + crane and forklift operators', q: (g) => g('d.adamGun') + g('d.opAG') + g('d.forkOpAG'), lib: 'L.konak', pb: 'TL' },
  { k: 'SG-02', g: 'SG', ad: 'Personel yemeği', en: 'Staff meals', b: 'kişi-gün', f: 'Montaj ekipleri + destek kadrosu fiili kişi-günü (mesai çarpanı hariç)', fe: 'Actual person-days of crews + support staff (no overtime factor)', q: (g) => g('d.adamGun') + g('d.destekAG'), lib: 'L.yemek', pb: 'TL' },
  { k: 'SG-03', g: 'SG', ad: 'Ulaşım (personel servisi)', en: 'Transport (crew shuttle)', b: 'araç-ay', f: 'Servis aracı × montaj süresi', fe: 'Shuttle vehicles × erection duration', x: [XA('n', 'Servis aracı', 'Shuttle vehicles', 'adet')], q: (g) => g('x.n') * ay(g), pb: 'TL' },
  { k: 'SG-04', g: 'SG', ad: 'Temel KKD seti, çarşaf ve battaniye', en: 'Basic PPE set, sheets and blankets', b: 'kişi', f: 'Projeye giren kişi = pik kişi × devir çarpanı', fe: 'People joining = peak headcount × turnover factor', q: (g) => g('d.kisi'), lib: 'K.kkd', pb: 'TL' },
  { k: 'SG-04.1', g: 'SG', yeni: 1, ad: 'İşe giriş sağlık raporu', en: 'Pre-employment medical report', b: 'kişi', f: 'Projeye giren kişi', fe: 'People joining', q: (g) => g('d.kisi'), lib: 'K.saglik', pb: 'TL' },
  { k: 'SG-04.2', g: 'SG', yeni: 1, ad: 'MYK mesleki yeterlilik belgesi', en: 'Vocational qualification certificate', b: 'kişi', f: 'Projeye giren kişi × belge gereken pay', fe: 'People joining × share needing it', q: (g) => Math.round(g('d.kisi') * g('k.K.mykOran')), lib: 'K.myk', pb: 'TL' },
  { k: 'SG-04.3', g: 'SG', yeni: 1, ad: 'Emniyet kemeri, lanyard ve şok emici', en: 'Harness, lanyard and shock absorber', b: 'takım', f: 'Pik kişi × kişi başına takım', fe: 'Peak headcount × sets per person', q: (g) => Math.ceil(g('d.pikKisi') * g('k.K.kemerOran') - 1e-9), lib: 'K.kemer', pb: 'TL' },
  { k: 'SG-04.4', g: 'SG', yeni: 1, ad: 'IRATA ve yüksekte çalışma sertifikası', en: 'IRATA and work-at-height certificate', b: 'kişi', f: 'Projeye giren kişi × sertifika gereken pay', fe: 'People joining × share needing it', q: (g) => Math.round(g('d.kisi') * g('k.K.irataOran')), lib: 'K.irata', pb: 'TL' },
  { k: 'SG-04.5', g: 'SG', yeni: 1, ad: 'Koğuş demirbaşı: ranza ve yatak', en: 'Dormitory fixtures: bunks and mattresses', b: 'kişi', f: 'Pik kişi', fe: 'Peak headcount', q: (g) => g('d.pikKisi'), lib: 'K.ranza', pb: 'TL' },
  { k: 'SG-05', g: 'SG', ad: 'C sınıfı İSG uzmanı (gündüz)', en: 'Class C HSE specialist (day)', b: 'ay', f: 'Montaj süresi', fe: 'Erection duration', q: ay, lib: 'L.isgC', pb: 'TL' },
  { k: 'SG-05.1', g: 'SG', yeni: 1, ad: 'A sınıfı İSG uzmanı (gece vardiyası)', en: 'Class A HSE specialist (night shift)', b: 'ay', f: 'Çift vardiyada montaj süresi × gece vardiyalı ay payı', fe: 'With double shifts, duration × night-shift month share', q: (g) => (g('d.gece') ? Math.round(ay(g) * g('k.F.gecePay')) : 0), lib: 'L.isgA', pb: 'TL' },
  { k: 'SG-05.2', g: 'SG', yeni: 1, ad: 'İşyeri hekimi', en: 'Workplace physician', b: 'ay', f: 'Montaj süresi', fe: 'Erection duration', q: ay, pb: 'TL' },
  { k: 'SG-06', g: 'SG', ad: 'Şantiye ofisi ve konteynerler', en: 'Site office and containers', b: 'ay', f: 'Montaj süresi', fe: 'Erection duration', q: ay, pb: 'TL' },
  { k: 'SG-07', g: 'SG', ad: 'Şantiye elektrik ve su tüketimi', en: 'Site power and water', b: 'ay', f: 'Montaj süresi', fe: 'Erection duration', q: ay, pb: 'TL' },
  { k: 'SG-08', g: 'SG', ad: 'Güvenlik', en: 'Security', b: 'ay', f: 'Montaj süresi', fe: 'Erection duration', q: ay, pb: 'TL' },
  { k: 'SG-09', g: 'SG', ad: 'Haberleşme', en: 'Communications', b: 'ay', f: 'Montaj süresi', fe: 'Erection duration', q: ay, pb: 'TL' },
  { k: 'SG-10', g: 'SG', ad: 'Şantiye temizliği ve saha düzeni', en: 'Site cleaning and housekeeping', b: 'kişi-gün', f: 'Taban alanı ÷ 1.000 × temizlik verimi × montaj süresi', fe: 'Footprint ÷ 1,000 × cleaning productivity × duration', q: (g) => Math.round((taban(g) / 1000) * g('k.F.temizlikAG') * ay(g)), lib: 'L.temizlik', pb: 'TL' },
  { k: 'SG-11', g: 'SG', yeni: 1, ad: 'Atık bertarafı', en: 'Waste disposal', b: 'ay', f: 'Montaj süresi', fe: 'Erection duration', q: ay, pb: 'TL' },

  // 4.14 Finansal kalemler
  ...[
    ['FN-01', 'Teminat mektupları', 'Bank guarantees'],
    ['FN-02', 'CAR / EAR sigortası', 'CAR / EAR insurance'],
    ['FN-03', 'Finansman maliyeti', 'Financing cost'],
    ['FN-04', 'Kur riski', 'Currency risk'],
    ['FN-05', 'Garanti karşılığı', 'Warranty provision'],
    ['FN-06', 'Beklenmeyen giderler', 'Contingency'],
    ['FN-07', 'Damga vergisi (sözleşme)', 'Stamp duty (contract)', 1, 'N.damga'],
    ['FN-08', 'Fiyat artışı (eskalasyon) payı', 'Price escalation allowance', 1],
  ].map(([k, ad, en, yeni, lib]) => ({ k, g: 'FN', yeni, lib, ad, en, b: '€', f: '', fe: '', oran: FN_TABAN, pb: '%' })),
  { k: 'FN-09', g: 'FN', yeni: 1, off: 1, lib: 'N.durus', kesinti: 1, ad: 'Taşeron kaynaklı duruş kesintisi', en: 'Subcontractor-caused stoppage deduction', b: '€', f: 'Oranı artı da eksi de yazsanız bedelden düşülür', fe: 'Always deducted, whether the rate is typed as plus or minus', oran: ['MO', 'VE', 'SG'], pb: '%' },

  // 4.15 Teslim sonrası
  { k: 'TS-01', g: 'TS', off: 1, ad: 'Garanti süresince periyodik kontrol', en: 'Periodic inspections during warranty', b: 'kontrol', f: 'Garanti yılı × yıllık kontrol sayısı', fe: 'Warranty years × inspections per year', x: [XA('yil', 'Garanti süresi', 'Warranty period', 'yıl'), XA('n', 'Yıllık kontrol', 'Inspections per year', 'adet')], q: (g) => g('x.yil') * g('x.n'), pb: 'TL', not: 'Koşullu garanti: periyodik kontrol yaptırılmazsa garanti kapsam dışı kalır.', note: 'Conditional warranty: without periodic inspections the warranty lapses.' },
  { k: 'TS-02', g: 'TS', off: 1, ad: 'Yedek parça paketi', en: 'Spare parts package', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'EUR' },
  { k: 'TS-03', g: 'TS', off: 1, ad: 'Bakım sözleşmesi (yüklenici maliyeti)', en: 'Maintenance contract (contractor cost)', b: 'yıl', f: 'Sözleşme süresi', fe: 'Contract term', x: [XA('yil', 'Süre', 'Term', 'yıl')], q: (g) => g('x.yil'), pb: 'EUR' },
];
const ROW = Object.fromEntries(KALEMLER.map((r) => [r.k, r]));

// ------------------------------------------------------------------ Yüzde kalemlerinin matrahı
// Hesap ve ekrandaki açıklama aynı kod listesinden (r.taban) türer. Yüzde kalemleri birbirinin matrahına girmez.
const ORANLI = KALEMLER.filter((r) => r.oran).map((r) => r.k);
for (const r of KALEMLER) if (r.oran) r.taban = KALEMLER.filter((x) => !x.oran && r.oran.includes(x.g)).map((x) => x.k);
export function tabanMetni(r, en) {
  const haric = ORANLI.filter((k) => r.oran.includes(ROW[k].g));
  const h = haric.join(', ').replace(/, ([^,]*)$/, en ? ' and $1' : ' ve $1');
  if (r.oran.length > 3) return en ? `Rate × all priced items except ${h} and the FN and TS groups` : `Oran × ${h} ile FN ve TS grupları dışındaki bütün verili kalemler`;
  if (r.oran.length === 1) { const a = r.taban; const son = a.at(-1), once = a.at(-2); return en ? `Rate × (${a[0]}…${once} + ${son}); ${h} not included` : `Oran × (${a[0]}…${once} + ${son}); ${h} hariç`; }
  const g = r.oran.join(' + '); return en ? `Rate × (${g})` : `Oran × (${g})`;
}
for (const r of KALEMLER) if (r.oran) { const a = tabanMetni(r, false), b = tabanMetni(r, true); r.f = r.f ? `${a}. ${r.f}` : a; r.fe = r.fe ? `${b}. ${r.fe}` : b; }

// ------------------------------------------------------------------ Depo tipine göre kapsam
// kapali: o depo tipinde teklife girmesi beklenmeyen kalemler, acik: eklenmesi gerekenler, kontrol: fiyatı ve adedi yeniden sorulacaklar.
const KABUK = ['RC-01', 'RC-02', 'RC-03', 'RC-04', 'RC-05', 'RC-06', 'RC-07', 'RC-08', 'EL-06', 'MH-06', 'SA-07'];
const RAYLI = ['MK-01', 'MK-02', 'MK-02.1', 'MK-03', 'ST-05.3'];
export const KAPSAM_PROFIL = {
  rackclad: { kapali: [], acik: [], kontrol: [] },
  palet: { kapali: KABUK, acik: [], kontrol: ['YG-02', 'YG-03'] },
  miniload: { kapali: [...KABUK, ...RAYLI, 'MK-07', 'MK-08'], acik: ['MK-09'], kontrol: ['MK-04', 'MK-05', 'MK-06', 'YZ-02', 'YZ-03'] },
  tepsi: { kapali: [...KABUK, ...RAYLI, 'MK-07', 'MK-08'], acik: ['MK-09'], kontrol: ['MK-04', 'MK-05', 'MK-06', 'YZ-02', 'YZ-03'] },
  shuttle: { kapali: [...KABUK, ...RAYLI, 'MK-08'], acik: ['MK-09'], kontrol: ['MK-04', 'MK-05', 'MK-06', 'YZ-02', 'YZ-03'] },
  konvansiyonel: { kapali: [...KABUK, ...RAYLI, 'MK-04', 'MK-05', 'MK-06', 'MK-07', 'MK-08', 'LG-04', 'LG-05', 'EL-08', 'YZ-02', 'YZ-03', 'TD-01', 'TD-02'], acik: [], kontrol: ['YZ-01', 'YZ-04', 'YG-02'] },
};
const beklenen = (tip, k) => { const p = KAPSAM_PROFIL[tip || 'rackclad'] || KAPSAM_PROFIL.rackclad; return p.kapali.includes(k) ? false : p.acik.includes(k) ? true : !ROW[k].off; };
const elleMi = (s, r) => s.bf != null || s.mq != null || Object.entries(s.x || {}).some(([k, v]) => typeof v === 'number' || ((r.x || []).find((x) => x[0] === k)?.[4] === 'sel' && v && v !== r.x.find((x) => x[0] === k)[5][0][0]));
// Yeni depo tipine geçerken hangi kalem kapanır, hangisi açılır, hangisi elle girildiği için olduğu gibi kalır
export function kapsamFarki(S, tip, eskiTip) {
  const o = { kapat: [], ac: [], elle: [], kontrol: [...(KAPSAM_PROFIL[tip || 'rackclad'] || KAPSAM_PROFIL.rackclad).kontrol] };
  for (const r of KALEMLER) {
    const s = S.satir[r.k], e = beklenen(eskiTip, r.k), y = beklenen(tip, r.k);
    if (!!s.on === y) continue;
    if (e === y && !!s.on !== e) continue; // kapsamı kullanıcı kendisi seçmiş, profil değişikliği bunu etkilemez
    if (!y && elleMi(s, r)) o.elle.push(r.k); else (y ? o.ac : o.kapat).push(r.k);
  }
  return o;
}
// Seçili depo tipinde hesapta kalması beklenmeyen açık kalemler
export const kapsamUyumsuz = (S) => { const t = S.proje.depoTipi; return t && KAPSAM_PROFIL[t] ? KAPSAM_PROFIL[t].kapali.filter((k) => S.satir[k].on) : []; };

// Fiyatı kalibrasyon setinden gelmeyen kalemler referans proje fiyatına bağlanır (R.<kod>)
for (const r of KALEMLER) if (!r.lib && KABUL_MAP[`R.${r.k}`]) r.lib = `R.${r.k}`;

function arac(g, h) {
  const a = Math.ceil(tonaj(g) / g('x.kap') - 1e-9);
  if (h(p('hacim')) && h('x.hacim')) return Math.max(a, Math.ceil(g(p('hacim')) / g('x.hacim') - 1e-9));
  return a;
}


// ------------------------------------------------------------------ Endeks güncellemesi
// X = { seri: { KOD: { 'YYYY-MM': değer } } }. Oran = son yayımlanan ay ÷ fiyat ayı (ya da ondan önceki en yakın ay).
const ayDegeri = (s, ay) => { if (!s) return null; if (s[ay] != null) return [ay, s[ay]]; const k = Object.keys(s).filter((x) => x <= ay).sort().at(-1); return k ? [k, s[k]] : null; };
export function endeksOrani(X, kod, ay) {
  if (!kod || !ay) return null;
  if (kod === 'KARMA') {
    const a = endeksOrani(X, 'TUFE', ay), b = endeksOrani(X, 'ASGARI', ay);
    if (!a || !b) return null;
    return { oran: 0.5 * a.oran + 0.5 * b.oran, baz: ay, son: a.son < b.son ? a.son : b.son };
  }
  const s = X?.seri?.[kod]; if (!s) return null;
  const son = Object.keys(s).sort().at(-1);
  const b = ayDegeri(s, ay);
  if (!son || !b) return null;
  if (son <= ay) return { oran: 1, baz: ay, son };
  return { oran: s[son] / b[1], baz: b[0], son };
}

// endeks.json (TÜİK derlemesi) + piyasa.json (TCMB zincirli TÜFE, Yİ-ÜFE) → X
export function endeksSeti(endeks, piyasa) {
  const seri = {}, ad = {};
  for (const [kod, v] of Object.entries(endeks?.kodlar || {})) { if (v?.seri) { seri[kod] = v.seri; ad[kod] = v.ad; } }
  const zincir = (z) => (Array.isArray(z?.seri) && z.seri.length ? Object.fromEntries(z.seri.filter((r) => Number.isFinite(r[1])).map((r) => [r[0], r[1]])) : null);
  const t = zincir(piyasa?.tufe); if (t) seri.TUFE = t; // TCMB serisi daha güncel
  const y = zincir(piyasa?.yiufe); if (y && !seri.YIUFE) seri.YIUFE = y;
  return { seri, ad, guncelleme: endeks?.guncelleme || piyasa?.guncelleme || '' };
}

// Tarihli örnekler: endeks serilerini verilen ayda keser; sonraki aylar örneğin tutarını değiştirmez.
export function endeksKes(X, ay) {
  if (!X) return X;
  return { ...X, seri: Object.fromEntries(Object.entries(X.seri).map(([k, s]) => [k, Object.fromEntries(Object.entries(s).filter(([a]) => a <= ay))])) };
}

// ------------------------------------------------------------------ Etki haritası
// Her proje girdisini tek tek değiştirip hangi kalemlerin miktarı, çarpanı ya da türetilen değerinin değiştiğini bulur.
// Sayfa derlenirken bir kez çalışır; elle tutulan bir liste yoktur, motorun kendi hesabından çıkar.
export const ETKI_TURETILEN = [['crane', 'istif makinesi', 'stacker cranes'], ['vinc', 'kule vinç', 'tower cranes'], ['ray', 'ray metrajı', 'rail length'], ['sure', 'montaj süresi', 'erection duration'], ['adamGun', 'montaj kişi-günü', 'erection person-days'], ['pikKisi', 'pik kişi', 'peak headcount'], ['delik', 'ankraj deliği', 'anchor holes'], ['vardiya', 'vardiya çarpanı', 'shift factor']];
// Miktara girmeyen ama özet göstergesini ya da tutarlılık uyarısını besleyen girdiler
export const ETKI_GOSTERGE = { tonaj: [['€ / ton', '€ / t']], palet: [['€ / palet', '€ / pallet'], ['palet/ton uyarısı', 'pallets/t check']], L: [['€ / m²', '€ / m²']], W: [['€ / m²', '€ / m²']], ss: [['deprem modülü uyarısı', 'seismic module check']], kur: [['TL ve $ toplam', 'TRY and $ totals']] };
export function etkiHaritasi() {
  // İki taban: yalnız proje girdileriyle (kütüphane yolu) ve satır girdileri de doluyken (elle girilen yol). Farkların birleşimi alınır.
  const taban = (satirDolu) => {
    const S0 = bosDurum();
    Object.assign(S0.proje, { depoTipi: 'palet', form: 'dik', deprem: 'uc', vardiyaProfil: 'cift', tonaj: 5500, koridor: 6, palet: 55000, L: 200, W: 60, H: 40, aks: 40, ayak: 3000, ankrajAyak: 2, ss: 0.8, hacim: 8000, projeSure: 18 });
    Object.assign(S0.kur, { eurTl: 50, usdTl: 45, tarih: '2026-12-01', kaynak: 'etki' });
    if (satirDolu) for (const r of KALEMLER) for (const x of r.x || []) if (x[4] !== 'sel' && !['n', 'vay', 'm', 'kisi', 'verim'].includes(x[0])) S0.satir[r.k].x[x[0]] = 10;
    return S0;
  };
  // Satır imzası: miktar, çarpan (vardiya × bölge) ve tutar ayrı tutulur; fark türü q (miktar), c (çarpan), t (yalnız tutar: fiyat, kur ya da oran tabanı)
  const imza = (R) => ({ satir: Object.fromEntries(R.satirlar.map((r) => [r.kod, [r.r.oran ? null : r.miktar, `${r.cf}|${r.bolge}`, r.tutar]])), tur: R.turetilen });
  const fark = (a, b) => ({ satir: Object.keys(a.satir).map((k) => { const x = a.satir[k], y = b.satir[k]; const t = (x[0] !== y[0] ? 'q' : '') + (x[1] !== y[1] ? 'c' : ''); return [k, t || (x[2] !== y[2] ? 't' : '')]; }).filter(([, t]) => t), tur: ETKI_TURETILEN.map((t) => t[0]).filter((k) => a.tur[k] !== b.tur[k]) });
  const out = {};
  const ekle = (k, f) => { const o = (out[k] ||= { satir: new Map(), tur: new Set() }); f.satir.forEach(([x, t]) => { const m = new Set([...(o.satir.get(x) || ''), ...t]); if (m.has('q') || m.has('c')) m.delete('t'); o.satir.set(x, [...m].sort().join('')); }); f.tur.forEach((x) => o.tur.add(x)); };
  for (const dolu of [false, true]) {
    const S0 = taban(dolu);
    const kopya = () => JSON.parse(JSON.stringify(S0));
    const ref = imza(hesapla(S0));
    for (const [k] of PROJE) {
      const S = kopya(); const v = S.proje[k];
      S.proje[k] = isN(v) ? v * 1.37 + 1 : k === 'sure' ? 15 : k === 'vardiya' ? 1.3 : k === 'crane' ? 9 : 7;
      ekle(k, fark(ref, imza(hesapla(S))));
    }
    for (const [k, , , ops] of PROJE_SEC) for (const o of ops) {
      if (o[0] === S0.proje[k]) continue;
      const S = kopya(); S.proje[k] = o[0];
      ekle(k, fark(ref, imza(hesapla(S))));
    }
    { const S = kopya(); S.kur.eurTl = 60; S.kur.usdTl = 50; ekle('kur', fark(ref, imza(hesapla(S)))); }
  }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, { satir: KALEMLER.map((r) => r.k).filter((x) => v.satir.has(x)), tip: Object.fromEntries([...v.satir]), tur: ETKI_TURETILEN.map((t) => t[0]).filter((x) => v.tur.has(x)) }]));
}

// ------------------------------------------------------------------ Durum
export const bosDurum = () => ({
  surum: SURUM,
  kutuphane: true,
  lok: { proje: null },
  bolge: { tip: 'ozel', baz: '' },
  proje: { ad: '', ...Object.fromEntries(PROJE_SEC.map((r) => [r[0], ''])), ...Object.fromEntries(PROJE.map((r) => [r[0], null])) },
  kur: { eurTl: null, usdTl: null, tarih: '', kaynak: '' },
  kar: null, kdv: null,
  satir: Object.fromEntries(KALEMLER.map((r) => [r.k, { on: !r.off, bf: null, pb: r.oran ? '%' : r.pb, dr: K, kay: '', tar: '', not: '', mq: null, gr: null, x: Object.fromEntries((r.x || []).map((x) => [x[0], x[4] === 'sel' ? x[5][0][0] : null])) }])),
});

const isN = (v) => typeof v === 'number' && Number.isFinite(v);
const SIFIR_OLUR = new Set(['ankrajAyak', 'ss', 'hacim']);
const sumOf = (a) => a.reduce((s, v) => s + v, 0);

const D_ETIKET = {
  'd.arac': ['LG-01 araç sayısı', 'LG-01 vehicle count'], 'd.delik': ['ayak × ankraj ya da koridor', 'uprights × anchors or aisles'],
  'd.adamGun': ['montaj ekipleri (MO-01…05)', 'erection crews (MO-01…05)'], 'd.pikKisi': ['montaj ekiplerinin pik kişisi', 'peak crew'],
  'd.pikTork': ['tork ekiplerinin pik kişisi', 'peak crew of torque crews'], 'd.vinc': ['vinç adedi (VE-01 ya da koridor)', 'crane count (VE-01 or aisles)'], 'd.vincAy': ['vinç-ay (VE-01 ya da adet × süre × kullanım)', 'crane-months (VE-01 or count × duration × utilisation)'],
  'd.olcek': ['ölçek çarpanı: depo tipi, bina formu, koridor, tonaj', 'scale factor: warehouse type, shape, aisles, tonnage'], 'd.deprem': ['deprem modül aralığı', 'seismic module spacing'],
  'd.gece': ['vardiya profili', 'shift profile'], 'd.opAG': ['vinç operatörü kişi-günü', 'crane operator person-days'], 'd.destekAG': ['destek kadrosu kişi-günü', 'support staff person-days'],
  'd.forkliftAy': ['forklift-ay', 'forklift-months'], 'd.forkOpAG': ['forklift operatörü kişi-günü', 'forklift operator person-days'], 'd.kisi': ['projeye giren kişi', 'people joining'], 'd.ray': ['ray metrajı', 'rail length'],
};
export const etiket = (key, en) => {
  if (key.startsWith('p.')) { const k = key.slice(2); const r = PROJE.find((x) => x[0] === k) || PROJE_SEC.find((x) => x[0] === k); return r ? (en ? r[2] : r[1]) : key; }
  if (key.startsWith('k.')) { const r = KABUL_MAP[key.slice(2)]; return r ? (en ? r.en : r.ad) : key; }
  return D_ETIKET[key] ? D_ETIKET[key][en ? 1 : 0] : key;
};

// Kütüphanedeki bir kaydın bugünkü değeri
export function kabulDeger(id, X) {
  const r = KABUL_MAP[id]; if (!r) return null;
  const e = r.endeks ? endeksOrani(X, r.endeks, r.ay) : null;
  return { ...r, guncel: r.deger * (e ? e.oran : 1), e };
}

// ------------------------------------------------------------------ Hesap
export function hesapla(S, X = null) {
  const KR = S.kur;
  const LIB = S.kutuphane !== false;
  // Referans proje açıkken boş bırakılan proje faktörleri referans projenin değerini alır
  const PU = S.proje, P = { ...PU }, refP = new Set();
  if (LIB) for (const k of [...PROJE.map((r) => r[0]), ...PROJE_SEC.map((r) => r[0])]) {
    const r = KABUL_MAP[`P.${k}`]; if (!r) continue;
    const v = PU[k], dolu = typeof r.deger === 'string' ? !!v : isN(v) && (v > 0 || (v === 0 && SIFIR_OLUR.has(k)));
    if (!dolu) { P[k] = r.deger; refP.add(k); }
  }
  const kurTamam = !!(KR.tarih && KR.kaynak);
  const eurTl = isN(KR.eurTl) && KR.eurTl > 0 && kurTamam ? KR.eurTl : null;
  const usdTl = isN(KR.usdTl) && KR.usdTl > 0 && kurTamam ? KR.usdTl : null;
  const toEur = (v, pb) => (pb === 'EUR' ? v : pb === 'TL' ? (eurTl ? v / eurTl : null) : pb === 'USD' ? (eurTl && usdTl ? (v * usdTl) / eurTl : null) : null);

  const cache = {}, dcache = {};
  const turetilenKaynak = {}; // proje alanı kabulden türetildiyse

  // Ortak çözücü: ctx.eksik ve ctx.kabul toplar
  function resolver(ctx, st, kod) {
    const getx = (key) => {
      let v;
      if (key.startsWith('p.')) {
        const k = key.slice(2);
        v = P[k];
        if (isN(v) && (v < 0 || (v === 0 && !SIFIR_OLUR.has(k)))) v = null;
        if (!isN(v) && typeof v !== 'string' && LIB && (k === 'sure' || k === 'vardiya' || k === 'crane')) { v = turet(k === 'sure' ? 'sureT' : k === 'vardiya' ? 'vardiyaT' : 'craneT', ctx); if (isN(v)) ctx.turetilen.add(k); }
      } else if (key.startsWith('x.')) { v = st?.x?.[key.slice(2)]; if (!isN(v) && LIB && kod) { const id = `X.${kod}.${key.slice(2)}`; const rk = KABUL_MAP[id]; if (rk) { v = rk.baz ? rk.deger * getx(`p.${rk.baz}`) : rk.deger; ctx.kabul.add(id); } } }
      else if (key.startsWith('d.')) v = turet(key.slice(2), ctx);
      else if (key.startsWith('k.')) { const id = key.slice(2); if (LIB && KABUL_MAP[id]) { v = KABUL_MAP[id].deger; ctx.kabul.add(id); } }
      if (typeof v === 'boolean') return v;
      if (!isN(v)) { if (!ctx.eksik.includes(key)) ctx.eksik.push(key); return NaN; }
      return v;
    };
    const has = (key) => { const v = key.startsWith('p.') ? P[key.slice(2)] : st?.x?.[key.slice(2)] ?? (LIB && kod ? KABUL_MAP[`X.${kod}.${key.slice(2)}`]?.deger : null); return isN(v); };
    return [getx, has];
  }
  const sel = (k) => P[k] || '';
  const pOk = (k) => isN(P[k]) && (P[k] > 0 || (P[k] === 0 && SIFIR_OLUR.has(k)));
  const libVal = (id, ctx) => { if (!LIB || !KABUL_MAP[id]) return NaN; ctx.kabul.add(id); return KABUL_MAP[id].deger; };

  function miktar(r) {
    if (cache[r.k]) return cache[r.k];
    cache[r.k] = { v: null, eksik: [], kabul: new Set(), turetilen: new Set(), dongu: true };
    const st = S.satir[r.k];
    const ctx = { eksik: [], kabul: new Set(), turetilen: new Set() };
    const [g, h] = resolver(ctx, st, r.k);
    let v;
    if (isN(st.mq)) v = st.mq;
    else if (r.q) { v = r.q(g, h, st.x); if (ctx.eksik.length || !isN(v)) v = null; }
    const out = { v: isN(v) ? v : null, eksik: isN(st.mq) ? [] : ctx.eksik, kabul: isN(st.mq) ? new Set() : ctx.kabul, turetilen: ctx.turetilen, elle: isN(st.mq) };
    cache[r.k] = out;
    return out;
  }
  // Başka bir kalemin miktarını türetilen değer olarak kullan (eksik ve kabuller aktarılır)
  const rowQ = (kod, ctx) => { const r = ROW[kod]; if (!S.satir[kod].on) return 0; const m = miktar(r); m.eksik.forEach((e) => ctx.eksik.includes(e) || ctx.eksik.push(e)); m.kabul.forEach((k) => ctx.kabul.add(k)); return m.v; };

  function turet(key, ctx) {
    const c = dcache[key];
    if (c) { c.eksik.forEach((e) => ctx.eksik.includes(e) || ctx.eksik.push(e)); c.kabul.forEach((k) => ctx.kabul.add(k)); return c.v; }
    const my = { eksik: [], kabul: new Set(), turetilen: new Set() };
    dcache[key] = { v: null, eksik: [], kabul: new Set() }; // döngü koruması
    const [g, h] = resolver(my, null);
    let v = null;
    const ekipler = KALEMLER.filter((r) => r.ekip && S.satir[r.k].on);
    const pik = (r) => { const x = S.satir[r.k].x; if (isN(x.kisi)) return x.kisi; const m = rowQ(r.k, my); return isN(m) ? Math.max(1, Math.round((m / (ay(g) * libVal('F.isGunu', my))) * libVal('F.pikOran', my))) : NaN; };
    switch (key) {
      case 'adamGun': { const m = ekipler.map((r) => rowQ(r.k, my)); v = !ekipler.length ? 0 : m.every(isN) ? sumOf(m) : NaN; break; }
      case 'pikKisi': v = sumOf(ekipler.map(pik)); break;
      case 'pikTork': v = sumOf(ekipler.filter((r) => r.tork).map(pik)); break;
      case 'kisi': { const dv = Math.min(libVal('F.devirUst', my), 1 + (libVal('F.devir', my) - 1) * (ay(g) / 12)); v = Math.round(g('d.pikKisi') * Math.max(1, dv)); break; }
      case 'delik': v = isN(P.ayak) && isN(P.ankrajAyak) ? P.ayak * P.ankrajAyak : g(p('koridor')) * 2 * libVal('F.karotHat', my); break;
      case 'arac': { const x = S.satir['LG-01'].x; let bos = false; const val = (k) => (k.startsWith('p.') ? P[k.slice(2)] : x[k.slice(2)] ?? (LIB ? KABUL_MAP[`X.LG-01.${k.slice(2)}`]?.deger : null)); const a = arac((k) => { const n = val(k); if (!isN(n)) { bos = true; my.eksik.push(k === 'x.kap' ? 'x.kap@LG-01' : k); } return n; }, (k) => isN(val(k))); v = bos ? null : a; break; }
      case 'vinc': { const n = S.satir['VE-01'].x.n; v = isN(n) ? n : Math.max(1, Math.ceil(g(p('koridor')) / libVal('V.korVinc', my) - 1e-9)); break; }
      case 'vincAy': { const n = S.satir['VE-01'].x.vay; v = isN(n) ? n : g('d.vinc') * ay(g) * (LIB ? libVal('V.kullanim', my) : 1); break; }
      case 'olcek': {
        const dt = sel('depoTipi'), fm = sel('form');
        const fd = dt ? libVal(`F.depo.${dt}`, my) : (my.eksik.push('p.depoTipi'), NaN);
        const ff = fm ? libVal(`F.form.${fm}`, my) : (my.eksik.push('p.form'), NaN);
        const w = libVal('F.tonAgirlik', my);
        const oran = Math.min(libVal('F.olcekUst', my), Math.max(libVal('F.olcekAlt', my), (g(p('koridor')) * libVal('F.korTon', my)) / tonaj(g)));
        v = fd * ff * (w + (1 - w) * oran);
        break;
      }
      case 'deprem': { const d = sel('deprem'); v = d ? libVal(`F.dep.${d}`, my) : (my.eksik.push('p.deprem'), NaN); break; }
      case 'gece': v = sel('vardiyaProfil') === 'cift'; break;
      case 'vardiyaT': {
        const pr = sel('vardiyaProfil');
        if (!pr) { my.eksik.push('p.vardiyaProfil'); v = NaN; }
        else v = pr === 'gunduz' ? 1 : 1 + libVal('F.pazarPay', my) * 0.5 + (pr === 'cift' ? libVal('F.ekSaat', my) : 0);
        break;
      }
      case 'sureT': {
        const pr = sel('vardiyaProfil');
        if (!pr) { my.eksik.push('p.vardiyaProfil'); v = NaN; break; }
        const gp = 1 + libVal('F.gecePay', my), pp = 1 + libVal('F.pazarPay', my);
        const pay = pr === 'cift' ? 1 : pr === 'pazar' ? 1 / gp : 1 / (gp * pp);
        v = Math.max(libVal('F.minSure', my), Math.round(g('d.adamGun') / (Math.max(1, g('d.vinc')) * libVal('F.kapasite', my) * pay)));
        break;
      }
      case 'opAG': v = S.satir['VE-01'].on ? g('d.vincAy') * libVal('V.opAG', my) * (g('d.gece') ? 1 : libVal('V.opGunduz', my)) : 0; break;
      case 'forkliftAy': { const n = S.satir['VE-06'].x.n; v = isN(n) ? n : Math.max(2, Math.round(ay(g) * libVal('E.forkliftOran', my))); break; }
      case 'forkOpAG': v = (rowQ('VE-06.1', my) ?? NaN) * libVal('F.isGunu', my); break;
      case 'destekAG': {
        const gun = libVal('F.isGunu', my);
        const aylik = ['SG-05', 'SG-05.1', 'MO-08', 'VE-06.1'].map((k) => rowQ(k, my));
        v = g('d.opAG') + sumOf(aylik) * gun;
        break;
      }
      case 'craneT': v = Math.ceil(g(p('koridor')) * libVal('F.craneKor', my) - 1e-9); break;
      case 'ray': { const m = S.satir['MK-02'].x.m; v = isN(m) ? m : g(p('koridor')) * libVal('F.rayKor', my); break; }
    }
    if (!isN(v) && typeof v !== 'boolean') { v = null; if (!my.eksik.length) my.eksik.push(`d.${key}`); }
    dcache[key] = { v, eksik: my.eksik, kabul: my.kabul };
    my.eksik.forEach((e) => ctx.eksik.includes(e) || ctx.eksik.push(e)); my.kabul.forEach((k) => ctx.kabul.add(k)); my.turetilen.forEach((k) => ctx.turetilen?.add(k));
    return v;
  }

  // Kütüphane birim fiyatı (endeksle güncel)
  function libFiyat(id) {
    if (!LIB || !id) return null;
    const k = kabulDeger(id, X); if (!k) return null;
    return k;
  }

  const BK = bolgeCarpan(S);
  const satirlar = [];
  for (const r of KALEMLER) {
    const st = S.satir[r.k];
    const row = { kod: r.k, grup: r.g, r, aktif: !!st.on, birim: r.b2 ? r.b2(st.x) : r.b, pb: r.oran ? '%' : st.pb, bf: st.bf, kaynak: st.kay, tarih: st.tar, dr: st.dr, not: st.not, gercek: st.gr, kabul: new Set() };
    // Kullanıcı fiyatı yoksa kütüphane fiyatı
    if (!isN(st.bf) && r.lib) {
      const k = libFiyat(r.lib);
      if (k) { row.bf = k.guncel; row.pb = r.oran ? '%' : (k.pb || st.pb); row.kaynak = k.kaynak; row.tarih = k.ay; row.dr = k.durum; row.lib = k; row.kabul.add(r.lib); }
    }
    // Kesinti kalemi: oranın işareti ne girilirse girilsin bir kez düşülür
    if (r.kesinti && isN(row.bf)) row.bf = -Math.abs(row.bf);
    if (!r.oran) { const m = miktar(r); row.miktar = m.v; row.eksikGirdi = [...m.eksik]; row.elle = m.elle; m.kabul.forEach((k) => row.kabul.add(k)); row.turetilen = m.turetilen; }
    satirlar.push(row);
  }

  function durumHesap(row, miktarVar, ekGirdi = []) {
    const neden = [];
    if (!row.aktif) return { durum: KD, neden };
    if (!miktarVar) neden.push('miktar');
    if (ekGirdi.length) neden.push('carpan');
    if (!isN(row.bf)) neden.push('fiyat');
    else if (!row.r.oran && toEur(1, row.pb) === null) neden.push('kur');
    if (isN(row.bf) && (!row.kaynak || !row.tarih)) neden.push('kaynak');
    const d = row.lib ? row.dr : row.dr === D ? D : K;
    return { durum: neden.length ? E : d, neden };
  }
  for (const row of satirlar) {
    if (row.r.oran) continue;
    let cf = 1; const cfCtx = { eksik: [], kabul: new Set(), turetilen: new Set() };
    if (row.r.cf) { const [g] = resolver(cfCtx, S.satir[row.kod], row.kod); cf = row.r.cf(g); cfCtx.kabul.forEach((k) => row.kabul.add(k)); cfCtx.turetilen.forEach((k) => row.turetilen?.add(k)); }
    const { durum, neden } = durumHesap(row, isN(row.miktar), cfCtx.eksik);
    row.durum = durum; row.neden = neden; row.eksikGirdi = [...(row.eksikGirdi || []), ...cfCtx.eksik];
    row.bfEur = isN(row.bf) ? toEur(row.bf, row.pb) : null;
    row.cf = row.r.cf ? cf : null;
    row.bolge = BK.aktif && UCRET.has(row.kod) && row.pb === 'TL' ? BK.k : null;
    row.tutar = durum !== E && durum !== KD ? row.miktar * row.bfEur * (isN(cf) ? cf : 1) * (row.bolge ?? 1) : null;
  }
  for (const row of satirlar) {
    if (!row.r.oran) continue;
    const tb = satirlar.filter((x) => !x.r.oran && row.r.taban.includes(x.kod) && x.aktif);
    const verili = tb.filter((x) => isN(x.tutar));
    row.miktar = verili.length ? sumOf(verili.map((x) => x.tutar)) : null;
    row.tabanEksik = tb.length - verili.length;
    row.eksikGirdi = verili.length ? [] : ['taban'];
    const { durum, neden } = durumHesap(row, isN(row.miktar));
    row.durum = durum; row.neden = neden; row.bfEur = null;
    row.tutar = durum !== E && durum !== KD ? (row.miktar * row.bf) / 100 : null;
  }

  const gruplar = GRUPLAR.map(([kod, ad, en]) => {
    const r = satirlar.filter((x) => x.grup === kod && x.aktif);
    const v = r.filter((x) => isN(x.tutar));
    return { kod, ad, en, tutar: sumOf(v.map((x) => x.tutar)), aktif: r.length, verili: v.length, eksik: r.length - v.length };
  });

  const aktif = satirlar.filter((x) => x.aktif);
  const verili = aktif.filter((x) => isN(x.tutar));
  const maliyet = sumOf(verili.map((x) => x.tutar));
  const kar = isN(S.kar) ? (maliyet * S.kar) / 100 : null;
  const teklif = maliyet + (kar || 0);
  const kdv = isN(S.kdv) ? (teklif * S.kdv) / 100 : null;
  const teklifKdv = teklif + (kdv || 0);
  const cev = (v) => ({ eur: v, tl: eurTl && isN(v) ? v * eurTl : null, usd: eurTl && usdTl && isN(v) ? (v * eurTl) / usdTl : null });
  const durumSay = (d) => verili.filter((x) => x.durum === d).length;
  const durumTutar = (d) => sumOf(verili.filter((x) => x.durum === d).map((x) => x.tutar));

  const tabanM2 = isN(P.L) && isN(P.W) ? P.L * P.W : null;
  const gst = (v, n) => (verili.length && isN(n) && n > 0 ? v / n : null);

  const kalib = satirlar.filter((x) => isN(x.gercek)).map((x) => ({ kod: x.kod, r: x.r, model: x.tutar, gercek: x.gercek, fark: isN(x.tutar) ? x.tutar - x.gercek : null, oran: isN(x.tutar) && x.gercek ? (x.tutar - x.gercek) / x.gercek : null }));

  // Tutarlılık uyarıları: hesabı değiştirmez, girdinin gerçekçiliğini sorgular
  function uyarilar() {
    const u = [], ek = (kod, tr, en) => u.push({ kod, tr, en });
    const f = (v, d = 0) => (isN(v) ? v.toLocaleString('tr-TR', { maximumFractionDigits: d }) : '—');
    const fe = (v, d = 0) => (isN(v) ? v.toLocaleString('en-GB', { maximumFractionDigits: d }) : '—');
    for (const [k, tr, en] of PROJE) { const v = PU[k]; if (isN(v) && (v < 0 || (v === 0 && !SIFIR_OLUR.has(k)))) ek('girdi', `${tr}: ${f(v, 2)} geçersiz, boş sayıldı.`, `${en}: ${fe(v, 2)} is invalid and treated as blank.`); }
    const uz = kapsamUyumsuz(S);
    if (uz.length) ek('kapsam', `Seçilen depo tipinde beklenmeyen ${uz.length} kalem hesapta: ${uz.join(', ')}. İşi kimin üstlendiğini doğrulayın.`, `${uz.length} items not expected for this warehouse type are still included: ${uz.join(', ')}. Confirm who is responsible for them.`);
    if (isN(P.crane) && P.crane > 0 && isN(P.koridor) && P.koridor > 0 && S.satir['MK-01'].on && P.crane !== P.koridor) ek('crane', P.crane > P.koridor ? `${f(P.koridor)} koridora ${f(P.crane)} makine girildi. Her koridorda bir makine çalışıyorsa fazlası yedek ya da yanlış girdidir.` : `${f(P.koridor)} koridora ${f(P.crane)} makine girildi. Koridor değiştiren makine ve transfer aracı (MK-05) gerekir.`, P.crane > P.koridor ? `${fe(P.crane)} machines entered for ${fe(P.koridor)} aisles. With one machine per aisle, the extra one is a spare or an input error.` : `${fe(P.crane)} machines entered for ${fe(P.koridor)} aisles. Aisle-changing machines and transfer cars (MK-05) are needed.`);
    if (isN(S.kar) && S.kar < 0) ek('kar', `Kâr oranı eksi (%${f(S.kar, 2)}): teklif, maliyetin ${f((maliyet * -S.kar) / 100)} € altında. Bilerek zararına teklif değilse oranı düzeltin.`, `The margin is negative (${fe(S.kar, 2)}%): the bid is €${fe((maliyet * -S.kar) / 100)} below cost. Correct the rate unless you intend to bid at a loss.`);
    if (isN(S.kdv) && S.kdv < 0) ek('kdv', `KDV oranı eksi olamaz (%${f(S.kdv, 2)}).`, `The VAT rate cannot be negative (${fe(S.kdv, 2)}%).`);
    if (!LIB) return u;
    const kv = (id) => KABUL_MAP[id]?.deger;
    if (isN(P.tonaj) && P.tonaj > 0 && isN(P.koridor) && P.koridor > 0) {
      const tk = P.tonaj / P.koridor;
      if (tk > kv('U.korTonUst')) ek('korTon', `Koridor başına ${f(tk)} t çok yüksek: vinç sayısı az, montaj süresi uzun çıkar.`, `${fe(tk)} t per aisle is very high: few cranes and a long erection duration.`);
    }
    if (isN(P.tonaj) && P.tonaj > 0 && isN(P.palet) && P.palet > 0) {
      const pt = P.palet / P.tonaj;
      if (pt < 4 || pt > 20) ek('palTon', `Ton başına ${f(pt, 1)} palet pozisyonu olağan aralığın (4–20) dışında; tonaj ya da palet sayısını kontrol edin.`, `${fe(pt, 1)} pallet positions per tonne is outside the usual range (4–20); check tonnage or pallet count.`);
    }
    const ctx = { eksik: [], kabul: new Set(), turetilen: new Set() };
    const [g] = resolver(ctx, null);
    const vinc = g('d.vinc'), pik = g('d.pikKisi'), sure = g(p('sure'));
    if (isN(pik) && isN(vinc) && vinc > 0 && pik / vinc > kv('U.pikVinc')) ek('pikVinc', `Vinç başına ${f(pik / vinc)} kişi: ${f(vinc)} kule vinç bu ekibi taşıyamaz. Süreyi uzatın ya da vinç sayısını artırın.`, `${fe(pik / vinc)} people per crane: ${fe(vinc)} tower cranes cannot serve this crew. Extend the duration or add cranes.`);
    if (isN(P.sure) && P.sure > 0) {
      const pr = sel('vardiyaProfil');
      const ag = g('d.adamGun');
      if (pr && isN(ag) && isN(vinc)) {
        const gp = 1 + kv('F.gecePay'), pp = 1 + kv('F.pazarPay');
        const pay = pr === 'cift' ? 1 : pr === 'pazar' ? 1 / gp : 1 / (gp * pp);
        const ger = ag / (vinc * kv('F.kapasite') * pay);
        if (P.sure < ger * 0.8) ek('sure', `Girilen ${f(P.sure)} ay, ${f(vinc)} vinçle gereken yaklaşık ${f(ger)} aydan kısa. Vinç kapasitesi yetmez; pik kişi sayısı gerçekçi değil.`, `The ${fe(P.sure)} months entered is shorter than the ~${fe(ger)} months ${fe(vinc)} cranes need. Crane capacity is insufficient; the peak headcount is unrealistic.`);
      }
    }
    if (isN(sure) && sure > 30) ek('sure', `Montaj süresi ${f(sure)} ay: vinç sayısını artırmayı ya da çift vardiyayı değerlendirin.`, `Erection duration of ${fe(sure)} months: consider more cranes or double shifts.`);
    if (isN(P.ss) && P.ss >= 0.5 && ['bes', 'yok'].includes(sel('deprem'))) ek('ss', `Ss = ${f(P.ss, 2)} g yüksek deprem bölgesi; seçilen deprem modül aralığı seyrek kalabilir. Statik projeyi kontrol edin.`, `Ss = ${fe(P.ss, 2)} g is a high seismic zone; the selected module spacing may be too sparse. Check the structural design.`);
    if (KR.tarih) { const gun = (Date.now() - Date.parse(KR.tarih)) / 864e5; if (gun > 30) ek('kur', `Kur ${f(gun)} gün önceye ait; güncel kuru girin.`, `The FX rate is ${fe(gun)} days old; enter a current rate.`); }
    return u;
  }

  // Senaryo: kule vinç ve mobil vinç
  const ctx0 = { eksik: [], kabul: new Set(), turetilen: new Set() };
  const [g0] = resolver(ctx0, null);
  const kuleKod = ['VE-01', 'VE-02', 'VE-02.1', 'VE-02.2', 'VE-02.3', 'VE-02.4', 'VE-02.5', 'VE-02.6', 'VE-03'];
  const kuleRows = satirlar.filter((x) => kuleKod.includes(x.kod) && x.aktif);
  const kule = kuleRows.length && kuleRows.every((x) => isN(x.tutar)) ? sumOf(kuleRows.map((x) => x.tutar)) : null;
  const mAy = LIB ? kabulDeger('V.mobilAy', X) : null;
  const vincAy = g0('d.vincAy');
  const mobil = mAy && isN(vincAy) ? vincAy * toEur(mAy.guncel, mAy.pb) : null;

  return {
    satirlar, gruplar,
    toplam: { maliyet: cev(maliyet), kar: kar === null ? null : cev(kar), teklif: cev(teklif), kdv: kdv === null ? null : cev(kdv), teklifKdv: cev(teklifKdv) },
    kapsamUyumsuz: kapsamUyumsuz(S),
    teyit: verili.filter((x) => x.durum === KB && x.tutar > 0).sort((a, b) => b.tutar - a.tutar).slice(0, 3).map((x) => ({ kod: x.kod, r: x.r, tutar: x.tutar })),
    kapsam: { toplam: aktif.length, verili: verili.length, eksik: aktif.filter((x) => !isN(x.tutar)).map((x) => x.kod), oran: aktif.length ? verili.length / aktif.length : 0, d: durumSay(D), k: durumSay(K), kb: durumSay(KB), tutarD: durumTutar(D), tutarK: durumTutar(K), tutarKB: durumTutar(KB) },
    gosterge: { eurTon: gst(maliyet, P.tonaj), eurPalet: gst(maliyet, P.palet), eurM2: gst(maliyet, tabanM2), tabanM2 },
    turetilen: { adamGun: dcache.adamGun?.v ?? turet('adamGun', ctx0), pikKisi: turet('pikKisi', ctx0), sure: pOk('sure') ? P.sure : LIB ? turet('sureT', ctx0) : null, sureTuretildi: !pOk('sure') && LIB, vardiya: pOk('vardiya') ? P.vardiya : LIB ? turet('vardiyaT', ctx0) : null, vinc: turet('vinc', ctx0), crane: pOk('crane') ? P.crane : LIB ? turet('craneT', ctx0) : null, craneTuretildi: !pOk('crane') && LIB, ray: turet('ray', ctx0), vincAy: turet('vincAy', ctx0), arac: turet('arac', ctx0), delik: turet('delik', ctx0), kisi: turet('kisi', ctx0) },
    senaryo: { kule, mobil, fark: isN(kule) && isN(mobil) ? mobil - kule : null },
    kur: { eurTl, usdTl, tamam: kurTamam },
    kalib,
    uyarilar: uyarilar(),
    referans: [...refP],
    bolge: { ...BK, kalem: satirlar.filter((x) => isN(x.bolge)).map((x) => x.kod), fark: sumOf(satirlar.filter((x) => isN(x.bolge) && isN(x.tutar)).map((x) => x.tutar - x.tutar / x.bolge)) },
  };
}
