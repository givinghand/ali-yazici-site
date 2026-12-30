// ASRS anahtar teslim hesap motoru, v11.
// Hesap kuralları:
//  1. Kodun içinde sayı yok. Her fiyat, verimlilik, oran ya kullanıcı girdisidir ya da kaynağı, tarihi ve durumu yazılı
//     "varsayımlar ve kabuller" kütüphanesinden (src/data/asrs-kabuller.js) gelir. Kütüphane kapatılırsa motor yalnız girdiyle çalışır.
//  2. Girdisi olmayan kalem EKSİK VERİ olur, toplama katılmaz, listede kalır.
//  3. Durumlar: DOĞRULANMIŞ (fatura, puantaj, teklif) / KAYNAKLI (katalog, piyasa, yasal oran) / KABUL (mühendislik kabulü) / EKSİK VERİ.
//  4. Kapsama oranı gösterilir.  5. Farklı maliyet doğası olan şeyler tek satırda birleştirilmez.
//  6. Her birim fiyat kendi para biriminde (EUR / TL / USD); kur tarihli ve kaynaklı tek girdi.
//  7. Kütüphanedeki TL fiyatlar fiyat ayından son yayımlanan aya resmî endekslerle (TÜİK, TCMB) otomatik güncellenir.
import { E as Ce, Sayi, duz } from './cumle.ts';
import { KABUL_MAP } from '../data/asrs-kabuller.js';
import { BOLGE_IL, BOLGE_KAYNAK } from '../data/bolge-endeks.js';

export const D = 'DOĞRULANMIŞ';
export const K = 'KAYNAKLI';
export const KB = 'KABUL';
export const E = 'EKSİK VERİ';
export const KD = 'KAPSAM DIŞI';
export const PB = ['EUR', 'TL', 'USD'];
export const SURUM = 'v13';

// ------------------------------------------------------------------ Temel proje faktörleri
// [anahtar, TR, EN, birim]. Hepsi boş başlar. Kütüphane açıkken süre ve vardiya çarpanı boşsa kabullerden türetilir.
export const PROJE = [
  // Ana parametreler (ZORUNLU): biri eksikse hesap yapılmaz. Tahmin edilmez, kullanıcıdan gelir.
  ['palet', 'Kapasite: palet / kutu konumu', 'Capacity: pallet / tote positions', 'adet'],
  ['H', 'Saçak yüksekliği (H)', 'Eaves height (H)', 'm'],
  ['koridor', 'Koridor sayısı', 'Number of aisles', 'adet'],
  ['kat', 'Raf kat sayısı', 'Number of rack levels', 'adet'],
  ['goz', 'Raf boyunca göz sayısı', 'Bays along the rack', 'adet'],
  ['korEn', 'Koridor eni (raf yüzleri arası)', 'Aisle width (between rack faces)', 'm'],
  ['L', 'Bina dış boyu (L)', 'Building length (L)', 'm'],
  ['W', 'Bina dış eni (W), kontrol için', 'Building width (W), for checking', 'm'],
  ['tonaj', 'Toplam çelik tonajı (raf + rack-clad taşıyıcı)', 'Total steel tonnage (racking + rack-clad structure)', 'ton'],
  ['ayak', 'Raf ayağı (dikme) sayısı', 'Number of uprights', 'adet'],
  // İkincil girdiler: boşsa referans projeden ya da ana parametrelerden hesaplanır
  ['yuk', 'Birim yük ağırlığı (palet ya da kutu)', 'Unit load weight (pallet or tote)', 'kg'],
  ['hareket', 'Pik saatte giriş + çıkış hareketi', 'Peak-hour moves (in + out)', 'hareket/saat'],
  ['crane', 'İstif makinesi (SRM) adedi', 'Number of stacker cranes (SRM)', 'adet'],
  ['aks', 'Aks sayısı', 'Number of grid lines', 'adet'],
  ['ankrajAyak', 'Ayak başına ankraj', 'Anchors per upright', 'adet'],
  ['ss', 'Deprem: kısa periyot spektral ivme (Ss)', 'Seismic: short-period spectral acceleration (Ss)', 'g'],
  ['hacim', 'Sevkiyat hacmi (uzun profiller için)', 'Shipping volume (for long sections)', 'm³'],
  ['sure', 'Çelik montaj süresi (iş programından)', 'Steel erection duration (from the schedule)', 'ay'],
  ['projeSure', 'Toplam proje süresi (iş programından)', 'Total project duration (from the schedule)', 'ay'],
  ['vardiya', 'Vardiya ve fazla mesai çarpanı', 'Shift and overtime factor', '×'],
];
// Seçimli proje faktörleri: [anahtar, TR, EN, seçenekler [değer, TR, EN]]
export const PROJE_SEC = [
  ['depoTipi', 'Depo tipi', 'Warehouse type', [['palet', 'Palet AS/RS (bina içinde)', 'Pallet AS/RS (inside a building)'], ['rackclad', 'Palet AS/RS, rack-clad', 'Pallet AS/RS, rack-clad'], ['miniload', 'Mini-load AS/RS', 'Mini-load AS/RS'], ['tepsi', 'Tepsi / kutu AS/RS', 'Tray / tote AS/RS'], ['shuttle', 'Shuttle / mekikli depo', 'Shuttle warehouse'], ['konvansiyonel', 'Konvansiyonel yüksek raf', 'Conventional high-bay racking']]],
  ['sicaklik', 'Depo sıcaklığı', 'Storage temperature', [['ortam', 'Ortam sıcaklığı', 'Ambient'], ['soguk', 'Soğuk (+2…+8 °C)', 'Chilled (+2…+8 °C)'], ['donuk', 'Dondurucu (−18 °C ve altı)', 'Frozen (−18 °C and below)']]],
  ['paletTip', 'Palet tipi', 'Pallet type', [['eur', 'Euro palet (800 × 1200)', 'Euro pallet (800 × 1200)'], ['std', 'Standart palet (1000 × 1200)', 'Standard pallet (1000 × 1200)']]],
  ['derinlik', 'Raf derinliği (koridorun her 2 yanında)', 'Rack depth (on both sides of each aisle)', [['tek', 'Tek derinlikli: her yanda 1 palet', 'Single-deep: 1 pallet on each side'], ['cift', 'Çift derinlikli: her yanda arka arkaya 2 palet', 'Double-deep: 2 pallets one behind the other on each side']]],
  ['form', 'Bina formu', 'Building shape', [['dik', 'Dikdörtgen', 'Rectangular'], ['kose', 'Köşe minhalı', 'Corner cut-out'], ['coklu', 'Çoklu minha / L tipi', 'Multiple cut-outs / L-shape'], ['mega', 'Dikdörtgen, 10.000 m² üstü', 'Rectangular, over 10,000 m²']]],
  ['deprem', 'Deprem modül aralığı', 'Seismic module spacing', [['her', 'Her kolonda', 'Every column'], ['iki', '2 kolonda bir (1 dolu 1 boş)', 'Every 2nd column (1 tied, 1 free)'], ['uc', '3 kolonda bir', 'Every 3rd column'], ['bes', '5 kolonda bir', 'Every 5th column'], ['yok', 'Deprem modülü yok', 'No seismic module']]],
  ['vardiyaProfil', 'Vardiya profili', 'Shift profile', [['gunduz', 'Yalnız gündüz, Pazar hariç', 'Day shift only, no Sundays'], ['pazar', 'Gündüz + Pazar mesaisi (×1,5)', 'Day + Sunday overtime (×1.5)'], ['cift', 'Çift vardiya + Pazar + ek saat', 'Double shift + Sunday + overtime']]],
];
export const DEPO_TIPI = PROJE_SEC[0][3];
// REFERANS PROJE (örnek veridir, gerçek bir projeyi temsil etmez): 100 × 31 × 18 m, 4 koridor ve 4 istif makinesi, 950 t çelik, palet AS/RS (rack-clad),
// Euro palet 12.000 kapasite, deprem modülü 2 kolonda bir, deprem kirişi ve çaprazı var. Araç örneği, testler ve yazılar bunu kullanır; değiştirme.
export const REFERANS_PROJE = Object.freeze({ depoTipi: 'rackclad', derinlik: 'cift', paletTip: 'eur', palet: 12000, H: 18, koridor: 4, kat: 8, L: 100, W: 31, tonaj: 950, ayak: 1000, deprem: 'iki', depKiris: true, depCapraz: true });
// Onay kutuları: [anahtar, TR, EN]. Boşsa (eski kayıt) işaretli sayılır.
export const PROJE_ONAY = [
  ['depKiris', 'Deprem kirişi var', 'Seismic beams present'],
  ['depCapraz', 'Deprem çaprazı var', 'Seismic braces present'],
];
// Ana parametreler: hepsi girilmeden hesap yapılmaz
// Kat sayısı ana parametredir ama boş bırakılırsa saçaktan bulunur: ⌊(H − raf altı/üstü boşluk) ÷ kat aralığı⌋ (referans proje kapalıyken de)
// Bina eni ana hesapta raf + koridor enlerinden bulunur (girilen en yalnız kontrol); shuttle'da bulunamaz, orada zorunludur.
export const ZORUNLU = ['depoTipi', 'H', 'koridor', 'derinlik', 'L', 'tonaj', 'ayak'];

// ------------------------------------------------------------------ Gruplar
export const GRUPLAR = [
  ['ST', 'Çelik malzeme', 'Steel material'],
  ['LG', 'Nakliye ve lojistik', 'Freight and logistics'],
  ['SA', 'Saha altyapı işleri', 'Site preparation works'],
  ['MO', 'Çelik montaj işçiliği', 'Steel erection labour'],
  ['VE', 'Vinç ve ekipman', 'Cranes and equipment'],
  ['RC', 'Rack-clad yapı kabuğu', 'Rack-clad building envelope'],
  ['MK', 'Mekanik ve otomasyon', 'Mechanical and automation'],
  ['EL', 'Elektrik', 'Electrical'],
  ['YZ', 'Yazılım', 'Software'],
  ['YG', 'Yangın', 'Fire protection'],
  ['TD', 'Test, devreye alma, teslim', 'Testing, commissioning, handover'],
  ['MH', 'Mühendislik ve proje yönetimi', 'Engineering and project management'],
  ['SG', 'Şantiye giderleri', 'Site overheads'],
  ['FN', 'Finansal ve risk kalemleri', 'Financial and risk items'],
  ['TS', 'Teslim sonrası (opsiyonel modül)', 'After handover (optional module)'],
  ['KD', 'Kapsam dışı işler (isteğe bağlı)', 'Out-of-scope works (optional)'],
];
// AS/RS işine ait olmayan, Türkiye'de ayrı yüklenicinin ya da işverenin yaptığı işler: hesapta tutulur ama varsayılan kapalıdır
export const KAPSAM_DISI = ['SA-07', 'RC-01', 'RC-02', 'RC-03', 'RC-04', 'RC-05', 'RC-07', 'RC-09', 'EL-01', 'EL-02', 'EL-03', 'EL-04', 'EL-05', 'EL-06', 'EL-07', 'YG-01', 'YG-02', 'YG-03', 'YG-04', 'YG-05'];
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
const DIS_NOT = ['AS/RS işine ait değildir; Türkiye’de ayrı yüklenici ya da işveren yapar. Sözleşmede size verilmişse açın.', 'Not part of the AS/RS package; in Türkiye a separate contractor or the client does it. Switch on if the contract gives it to you.'];

// ------------------------------------------------------------------ Kalemler
// k kod, g grup, ad/en, b birim, f/fe miktar mantığı, q(get, has, x) miktar, x kaleme özel girdiler, pb önerilen para birimi,
// lib kütüphanedeki birim fiyat, cf(get) tutar çarpanı, oran yüzde kalemi (taban grupları), off varsayılan kapsam dışı, yeni eklenen kalem.
// get('p.x') proje, get('x.y') kalem girdisi, get('d.z') türetilen, get('k.id') kütüphane. Eksik olan her şey listelenir.
const p = (k) => `p.${k}`;
const tonaj = (g) => g(p('tonaj'));
const taban = (g) => g(p('L')) * g(p('W'));
const cephe = (g) => 2 * (g(p('L')) + g(p('W'))) * g('d.formF') * g(p('H'));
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
  { k: 'ST-01', g: 'ST', cfLib: (g) => g('d.celIklim'), ad: 'Hammadde (rulo / sac / profil)', en: 'Raw material (coil / sheet / section)', b: 'ton', f: 'Tonaj × (1 + kesim firesi)', fe: 'Tonnage × (1 + cutting scrap)', x: [XA('fire', 'Kesim firesi', 'Cutting scrap', '%')], q: (g) => tonaj(g) * (1 + g('x.fire') / 100), pb: 'EUR', endeks: '24.1' },
  { k: 'ST-02', g: 'ST', ad: 'İmalat (rulo form, kesme, delme, kaynak)', en: 'Fabrication (roll forming, cutting, punching, welding)', b: 'ton', f: 'Tonaj', fe: 'Tonnage', q: tonaj, pb: 'EUR', endeks: '24.3' },
  { k: 'ST-03', g: 'ST', ad: 'Yüzey işlemi', en: 'Surface treatment', b: 'ton', f: 'Seçilen işlemin uygulandığı tonaj', fe: 'Tonnage receiving the selected treatment', x: [['islem', 'İşlem', 'Treatment', '', 'sel', [['pregalv', 'Pregalvaniz', 'Pre-galvanised'], ['hdg', 'Sıcak daldırma galvaniz (HDG)', 'Hot-dip galvanised (HDG)'], ['boya', 'Boya / toz boya', 'Paint / powder coat']]], XA('pay', 'İşlem gören tonaj payı', 'Share of tonnage treated', '%')], q: (g) => tonaj(g) * g('x.pay') / 100, pb: 'EUR' },
  { k: 'ST-04', g: 'ST', ad: 'Cıvata, somun, rondela', en: 'Bolts, nuts, washers', b: 'adet', f: 'Bağlantı adedi; adet yoksa tonaj × ton başına bağlantı (kaynaklı oran)', fe: 'Connection count; without it, tonnage × connections per tonne (sourced ratio)', x: [XA('adet', 'Bağlantı adedi', 'Connection count', 'adet'), XA('oran', 'Ton başına bağlantı', 'Connections per tonne', 'adet/ton')], q: (g, h) => (h('x.adet') ? g('x.adet') : h('x.oran') ? tonaj(g) * g('x.oran') : g('x.adet') * g('x.oran')), pb: 'EUR' },
  { k: 'ST-05.1', g: 'ST', ad: 'Ayak plakaları', en: 'Base plates', b: 'adet', f: 'Raf ayağı sayısı', fe: 'Number of uprights', q: (g) => g(p('ayak')), pb: 'EUR' },
  { k: 'ST-05.2', g: 'ST', ad: 'Deprem bağlantıları (eşdeğer)', en: 'Seismic connections (equivalent)', b: 'adet', f: 'Statik projeden adet; yoksa deprem modülü × modül başına eşdeğer bağlantı. Deprem hattı = koridor + 1 (2 kenar sırası kendi hattına, sırt sırta çift ortak hatta); modül = hat × ⌈sıradaki kolon ÷ kolon aralığı⌉, sıradaki kolon = ayak ÷ (2 × koridor × (derinlik + 1)). Eşdeğer bağlantı = 1 kolon bağlantısı + 3 × (2n çapraz + n kiriş), n = ⌈H ÷ 5⌉; kiriş ve çapraz yoksa yalnız kolon bağlantısı', fe: 'Count from the structural design; otherwise seismic modules × equivalent connections per module. Seismic lines = aisles + 1 (each edge row its own line, each back-to-back pair a shared line); modules = lines × ⌈columns per row ÷ column spacing⌉, columns per row = uprights ÷ (2 × aisles × (depth + 1)). Equivalent connections = 1 column tie + 3 × (2n braces + n beams), n = ⌈H ÷ 5⌉; without beams and braces only the column tie', x: [adet], q: (g, h) => xOr(g, h, 'x.adet', () => Math.round(g('d.depModul') * g('d.depU'))), pb: 'EUR' },
  { k: 'ST-05.3', g: 'ST', ad: 'Ray konsolları', en: 'Rail brackets', b: 'adet', f: 'İmalat çiziminden adet; yoksa koridor hareket boyu ÷ konsol aralığı', fe: 'Count from shop drawings; otherwise aisle travel length ÷ bracket spacing', x: [adet], q: (g, h) => xOr(g, h, 'x.adet', () => Math.ceil(g('d.korUzun') / g('k.F.konsolAra') - 1e-9)), pb: 'EUR' },
  { k: 'ST-06', g: 'ST', ad: 'Yedek malzeme (montaj yedeği)', en: 'Spare material (erection spares)', b: '€', f: 'Kesim firesi ST-01’de', fe: 'Cutting scrap is in ST-01', oran: ['ST'], pb: '%' },
  { k: 'ST-07', g: 'ST', yeni: 1, ad: 'Raf aksesuarları (ayak koruyucu, palet dayama, etiket)', en: 'Rack accessories (upright guards, pallet stops, labels)', b: 'koridor', f: 'Koridor sayısı (koridor başı ve raf hattı aksesuarları)', fe: 'Number of aisles (aisle-end and rack-line accessories)', q: (g) => g(p('koridor')), pb: 'EUR' },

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
  { k: 'SA-07', g: 'SA', yeni: 1, ad: 'Radye temel (beton ve donatı)', en: 'Raft foundation (concrete and reinforcement)', b: 'm²', f: 'L × W', fe: 'L × W', q: taban, pb: 'TL', endeks: '23.63' },
  { k: 'SA-06', g: 'SA', yeni: 1, ad: 'Zemin etüdü ve plaka yükleme deneyi', en: 'Ground investigation and plate load test', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'TL' },

  // 4.4 Çelik montaj işçiliği: ekip kişi-günü = kişi × (tonaj ÷ ekip verimi); verim girilmezse tonaj × kişi-gün/ton × ekip payı × ölçek (× deprem çarpanı)
  ...EKIPLER.map(([k, ad, en, tip]) => ({
    k, g: 'MO', ad, en, b: 'kişi-gün', ekip: 1, tork: tip === 'tork', lib: 'L.yevmiye', pb: 'TL',
    f: `Kişi × (tonaj ÷ ekip verimi); verim yoksa tonaj × çelik montaj verimi × ekip payı × ölçek × yükseklik${tip === 'deprem' ? ' × ((1 − 0,45) + 0,45 × deprem eforu); deprem eforu = kolon aralığı (üstel) × eşdeğer bağlantı oranı × hat oranı (kenar ve orta sıralar)' : ''}; tutar × vardiya çarpanı`,
    fe: `Crew × (tonnage ÷ crew output); without output, tonnage × productivity × crew share × scale × height${tip === 'deprem' ? ' × ((1 − 0.45) + 0.45 × seismic effort); seismic effort = column spacing (exponential) × equivalent connection ratio × line ratio (edge and middle rows)' : ''}; amount × shift factor`,
    x: [XA('kisi', 'Ekip kişi sayısı', 'Crew size', 'kişi'), XA('verim', 'Ekip verimi', 'Crew output', 'ton/gün')],
    q: (g, h) => (h('x.kisi') || h('x.verim') ? g('x.kisi') * (tonaj(g) / g('x.verim')) : tonaj(g) * g('k.F.agTon') * g(`k.F.pay.${k}`) * g('d.olcek') * g('d.hMo') * (tip === 'deprem' ? g('d.depIs') : 1)),
    cf: (g) => g(p('vardiya')),
    not: 'Birim fiyat net yevmiyedir. SGK, vergi, yemek ve konaklama ayrı kalemlerde.', note: 'Unit price is the net day rate. Social security, tax, meals and lodging are separate items.',
  })),
  { k: 'MO-06', g: 'MO', yeni: 1, ad: 'Çelik montaj şefi ve formenler', en: 'Erection manager and foremen', b: 'kişi-ay', f: 'Kişi × çelik montaj süresi', fe: 'People × steel erection duration', x: [XA('kisi', 'Kişi', 'People', 'kişi')], q: (g) => g('x.kisi') * ay(g), pb: 'TL' },
  { k: 'MO-07', g: 'MO', yeni: 1, ad: 'Saha kaynak işleri ve sarf malzemesi', en: 'Site welding and consumables', b: 'ton', f: 'Tonaj', fe: 'Tonnage', q: tonaj, lib: 'E.kaynakTon', pb: 'TL' },
  { k: 'MO-08', g: 'MO', yeni: 1, ad: 'Haritacı / ölçüm mühendisi', en: 'Surveyor / survey engineer', b: 'kişi-ay', f: 'Kişi × çelik montaj süresi', fe: 'People × steel erection duration', x: [XA('kisi', 'Kişi', 'People', 'kişi')], q: (g, h) => xOr(g, h, 'x.kisi', () => 1) * ay(g), lib: 'L.harita', pb: 'TL' },
  { k: 'MO-09', g: 'MO', yeni: 1, ad: 'SGK ve işsizlik primi', en: 'Social security and unemployment premium', b: 'kişi-gün', f: 'Çelik montaj ekipleri + destek kadrosu fiili kişi-günü', fe: 'Actual person-days of steel erection crews + support staff', q: (g) => g('d.adamGun') + g('d.destekAG'), lib: 'L.sgk', pb: 'TL' },
  { k: 'MO-10', g: 'MO', yeni: 1, ad: 'Gelir vergisi ve muhtasar yükü', en: 'Income tax and withholding', b: 'kişi-gün', f: 'Çelik montaj ekipleri + destek kadrosu fiili kişi-günü', fe: 'Actual person-days of steel erection crews + support staff', q: (g) => g('d.adamGun') + g('d.destekAG'), lib: 'L.gv', pb: 'TL' },
  { k: 'MO-11', g: 'MO', yeni: 1, off: 1, ad: 'Kıdem ve ihbar tazminatları', en: 'Severance and notice pay', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'TL', not: 'Çoğu taşeron sözleşmesinde ayrı ödenmez; gerekirse açın.', note: 'Usually not paid separately under subcontracts; switch on if needed.' },

  // 4.5 Vinç ve ekipman
  { k: 'VE-01', g: 'VE', cfLib: (g) => g('d.hVe'), ad: 'Kule vinç kirası', en: 'Tower crane rental', b: 'vinç-ay', f: 'Toplam vinç-ay; girilmezse vinç adedi × çelik montaj süresi × vinç kullanım oranı (vinçler aşamalı gelip gider); adet girilmezse ⌈koridor ÷ vinç başına koridor⌉', fe: 'Total crane-months; otherwise cranes × steel erection duration × crane utilisation (cranes arrive and leave in phases); without a count, ⌈aisles ÷ aisles per crane⌉', x: [XA('n', 'Vinç adedi', 'Cranes', 'adet'), XA('vay', 'Toplam vinç-ay (biliniyorsa)', 'Total crane-months (if known)', 'vinç-ay')], q: (g) => g('d.vincAy'), lib: 'V.kira', pb: 'TL' },
  { k: 'VE-02', g: 'VE', cfLib: (g) => g('d.hVe'), ad: 'Kule vinç kurulum bedeli', en: 'Tower crane erection fee', b: 'vinç', f: 'Vinç adedi', fe: 'Crane count', q: (g) => g('d.vinc'), lib: 'V.kurulum', pb: 'TL' },
  { k: 'VE-02.1', g: 'VE', yeni: 1, cfLib: (g) => g('d.hVe'), ad: 'Kule vinç söküm bedeli', en: 'Tower crane dismantling fee', b: 'vinç', f: 'Vinç adedi', fe: 'Crane count', q: (g) => g('d.vinc'), lib: 'V.sokum', pb: 'TL' },
  { k: 'VE-02.2', g: 'VE', yeni: 1, ad: 'Kule vinç nakliyesi (gidiş-dönüş)', en: 'Tower crane haulage (both ways)', b: 'tır', f: 'Vinç adedi × vinç başına tır × 2', fe: 'Cranes × trucks per crane × 2', q: (g) => g('d.vinc') * g('k.V.tirVinc') * 2, lib: 'V.tir', pb: 'TL' },
  { k: 'VE-02.3', g: 'VE', yeni: 1, ad: 'Tır yükleme, depo indirme ve depo vinci', en: 'Truck loading, yard unloading and yard crane', b: 'işlem', f: 'Vinç adedi × vinç başına işlem', fe: 'Cranes × operations per crane', q: (g) => g('d.vinc') * g('k.V.yuklemeIslem'), lib: 'V.yukleme', pb: 'TL' },
  { k: 'VE-02.4', g: 'VE', yeni: 1, ad: 'Kurulum ve söküm için mobil vinç', en: 'Mobile crane for erection and dismantling', b: 'gün', f: 'Vinç adedi × vinç başına mobil vinç günü', fe: 'Cranes × mobile crane days per crane', q: (g) => g('d.vinc') * g('k.V.mobilGun'), lib: 'V.mobil', pb: 'TL' },
  { k: 'VE-02.5', g: 'VE', yeni: 1, ad: 'Kule vinç kırılma sigortası', en: 'Tower crane breakdown insurance', b: 'vinç-ay', f: 'VE-01 vinç-ay', fe: 'VE-01 crane-months', q: (g) => g('d.vincAy'), lib: 'V.sigorta', pb: 'TL' },
  { k: 'VE-02.6', g: 'VE', yeni: 1, ad: 'Kule vinç bakım, servis, arıza ve parça', en: 'Tower crane maintenance, service, breakdowns and parts', b: 'vinç-ay', f: 'VE-01 vinç-ay', fe: 'VE-01 crane-months', q: (g) => g('d.vincAy'), lib: 'V.bakim', pb: 'TL' },
  { k: 'VE-02.7', g: 'VE', yeni: 1, off: 1, ad: 'Kule vinç saha içi yer değiştirme (deplasman)', en: 'Tower crane relocation on site', b: 'adet', f: 'Yer değiştirme sayısı', fe: 'Number of relocations', x: [adet], q: (g) => g('x.adet'), lib: 'V.deplasman', pb: 'TL' },
  { k: 'VE-03', g: 'VE', ad: 'Kule vinç operatörleri', en: 'Tower crane operators', b: 'kişi-gün', f: 'Vinç × süre × operatör kişi-gün/vinç/ay × (gündüzde payı) × (1 + gece ek mesai payı)', fe: 'Cranes × duration × operator person-days/crane/month × (day share) × (1 + night overtime share)', q: (g) => g('d.opAG') * (g('d.gece') ? 1 + g('k.V.opMesai') : 1), lib: 'L.op', pb: 'TL' },
  { k: 'VE-04', g: 'VE', ad: 'Mobil vinç (montaj için, operatörlü)', en: 'Mobile crane (for erection, with operator)', b: 'gün', f: 'İş programından mobil vinç günü', fe: 'Mobile crane days from the schedule', x: [XA('gun', 'Vinç-gün', 'Crane-days', 'gün')], q: (g) => g('x.gun'), pb: 'TL' },
  { k: 'VE-05', g: 'VE', ad: 'Manlift / makaslı platform', en: 'Boom lift / scissor lift', b: 'adet-ay', f: 'Adet × çelik montaj süresi', fe: 'Units × steel erection duration', x: [adet], q: (g) => g('x.adet') * ay(g), pb: 'TL' },
  { k: 'VE-06', g: 'VE', ad: 'Forklift kirası ve yakıt', en: 'Forklift rental and fuel', b: 'forklift-ay', f: 'Forklift-ay; girilmezse MAX(2, çelik montaj süresi × oran)', fe: 'Forklift-months; otherwise MAX(2, duration × ratio)', x: [XA('n', 'Forklift-ay', 'Forklift-months', 'forklift-ay')], q: (g) => g('d.forkliftAy'), lib: 'E.forklift', pb: 'TL' },
  { k: 'VE-06.1', g: 'VE', yeni: 1, ad: 'Forklift operatörü', en: 'Forklift operator', b: 'kişi-ay', f: 'VE-06 forklift-ay', fe: 'VE-06 forklift-months', q: (g) => g('d.forkliftAy'), lib: 'L.forkOp', pb: 'TL' },
  { k: 'VE-07', g: 'VE', ad: 'Tork cihazları', en: 'Torque tools', b: 'adet', f: 'Adet; girilmezse ⌈tork ekipleri pik kişisi × oran⌉', fe: 'Quantity; otherwise ⌈peak crew of torque crews × ratio⌉', x: [adet], q: (g, h) => xOr(g, h, 'x.adet', () => Math.ceil(g('d.pikTork') * g('k.E.torkOran') - 1e-9)), lib: 'E.tork', pb: 'TL' },
  { k: 'VE-08', g: 'VE', ad: 'Spiral, kesme/taşlama diskleri ve el aletleri', en: 'Angle grinders, discs and hand tools', b: 'ton', f: 'Tonaj', fe: 'Tonnage', q: tonaj, lib: 'E.spiralTon', pb: 'TL' },
  { k: 'VE-09', g: 'VE', yeni: 1, ad: 'Kırıcı-delici (ağır hizmet)', en: 'Heavy-duty breaker drill', b: 'adet', f: 'Adet', fe: 'Quantity', x: [adet], q: (g, h) => xOr(g, h, 'x.adet', () => 1), lib: 'E.kirici', pb: 'TL' },
  { k: 'VE-10', g: 'VE', yeni: 1, ad: 'Calaskar / çektirme', en: 'Chain hoists / come-alongs', b: 'adet', f: 'Adet', fe: 'Quantity', x: [adet], q: (g, h) => xOr(g, h, 'x.adet', () => g('k.E.calaskarN')), lib: 'E.calaskar', pb: 'TL' },
  { k: 'VE-11', g: 'VE', yeni: 1, ad: 'Vinç sapanları ve mapa takımları', en: 'Crane slings and shackle sets', b: 'adet', f: 'Adet; girilmezse ⌈vinç × vinç başına takım⌉', fe: 'Quantity; otherwise ⌈cranes × sets per crane⌉', x: [adet], q: (g, h) => xOr(g, h, 'x.adet', () => Math.ceil(g('d.vinc') * g('k.E.sapanVinc') - 1e-9)), lib: 'E.sapan', pb: 'TL' },

  // 4.7 Rack-clad yapı kabuğu
  { k: 'RC-01', g: 'RC', off: 1, not: 'Bina kabuğu işveren kapsamındadır; yalnız sözleşmede yükleniciye verilmişse açın.', note: 'The building envelope is in the client’s scope; switch on only if the contract gives it to the contractor.', ad: 'Çatı kaplama', en: 'Roof cladding', b: 'm²', f: 'L × W', fe: 'L × W', q: taban, pb: 'EUR' },
  { k: 'RC-02', g: 'RC', off: 1, not: 'Bina kabuğu işveren kapsamındadır; yalnız sözleşmede yükleniciye verilmişse açın.', note: 'The building envelope is in the client’s scope; switch on only if the contract gives it to the contractor.', ad: 'Cephe kaplama', en: 'Wall cladding', b: 'm²', f: '2 × (L + W) × H', fe: '2 × (L + W) × H', q: cephe, pb: 'EUR' },
  { k: 'RC-03', g: 'RC', off: 1, not: 'Bina kabuğu işveren kapsamındadır; yalnız sözleşmede yükleniciye verilmişse açın.', note: 'The building envelope is in the client’s scope; switch on only if the contract gives it to the contractor.', ad: 'Yalıtım', en: 'Insulation', b: 'm²', f: 'Çatı + cephe alanı', fe: 'Roof + wall area', q: (g) => taban(g) + cephe(g), pb: 'EUR' },
  { k: 'RC-04', g: 'RC', off: 1, not: 'Bina kabuğu işveren kapsamındadır; yalnız sözleşmede yükleniciye verilmişse açın.', note: 'The building envelope is in the client’s scope; switch on only if the contract gives it to the contractor.', ad: 'Oluk ve yağmur iniş', en: 'Gutters and downpipes', b: 'm', f: 'Çatı planından metraj', fe: 'Length from the roof plan', x: [XA('m', 'Metraj', 'Length', 'm')], q: (g) => g('x.m'), pb: 'TL' },
  { k: 'RC-05', g: 'RC', ad: 'Aydınlatma', en: 'Lighting', b: 'm²', f: 'L × W', fe: 'L × W', q: taban, pb: 'TL' },
  { k: 'RC-06', g: 'RC', ad: 'Kapılar', en: 'Doors', b: 'adet', f: 'Adet', fe: 'Quantity', x: [adet], q: (g) => g('x.adet'), pb: 'EUR' },
  { k: 'RC-07', g: 'RC', ad: 'Duman tahliye', en: 'Smoke ventilation', b: 'adet', f: 'Adet', fe: 'Quantity', x: [adet], q: (g) => g('x.adet'), pb: 'EUR' },
  { k: 'RC-08', g: 'RC', yeni: 1, ad: 'Yükleme rampası ve dock ekipmanı', en: 'Loading docks and dock equipment', b: 'adet', f: 'Rampa adedi', fe: 'Number of docks', x: [adet], q: (g) => g('x.adet'), pb: 'EUR' },
  { k: 'RC-09', g: 'RC', yeni: 1, off: 1, ad: 'İklimlendirme / sıcaklık kontrolü (ilaç, gıda, soğuk depo)', en: 'HVAC / temperature control (pharma, food, cold store)', b: 'm³', f: 'L × W × H', fe: 'L × W × H', q: (g) => taban(g) * g(p('H')), cfLib: (g) => g('d.iklim'), pb: 'EUR' },

  // 4.8 Mekanik ve otomasyon
  { k: 'MK-01', g: 'MK', ad: 'İstif makinesi (SRM)', en: 'Stacker cranes', b: 'adet', f: 'Makine adedi; referans fiyat kaldırma yüksekliği, yük, raf derinliği ve sıcaklıkla büyür', fe: 'Number of cranes; the reference price grows with lift height, load, rack depth and temperature', q: (g) => g(p('crane')), cfLib: (g) => g('d.srmK'), pb: 'EUR', endeks: '28.22' },
  { k: 'MK-02', g: 'MK', ad: 'İstif makinesi rayı malzemesi', en: 'Crane rail material', b: 'm', f: 'Ray metrajı; girilmezse koridor × (bina boyu − 2 m). Üst kılavuz çelik imalatına ve tonaja dahil', fe: 'Rail length; otherwise aisles × (building length − 2 m). The top guide is part of the steel fabrication and tonnage', x: [XA('m', 'Ray metrajı', 'Rail length', 'm')], q: (g) => g('d.ray'), pb: 'EUR', endeks: '24.1' },
  { k: 'MK-02.1', g: 'MK', yeni: 1, ad: 'İstif makinesi rayı montaj işçiliği', en: 'Crane rail installation labour', b: 'm', f: 'MK-02 ray metrajı', fe: 'MK-02 rail length', q: (g) => g('d.ray'), lib: 'F.rayMontaj', pb: 'EUR' },
  { k: 'MK-03', g: 'MK', ad: 'Busbar / enerji hattı', en: 'Busbar / power rail', b: 'm', f: 'Busbar metrajı; girilmezse koridor × hareket boyu', fe: 'Busbar length; otherwise aisles × travel length', x: [XA('m', 'Busbar metrajı', 'Busbar length', 'm')], q: (g, h) => xOr(g, h, 'x.m', () => g('d.korUzun') * g('k.F.busKat')), pb: 'EUR' },
  { k: 'MK-04', g: 'MK', cfLib: (g) => g('d.yukK'), ad: 'Konveyör hatları', en: 'Conveyor lines', b: 'm', f: 'Konveyör metrajı', fe: 'Conveyor length', x: [XA('m', 'Konveyör metrajı', 'Conveyor length', 'm')], q: (g) => g('x.m'), pb: 'EUR', endeks: '28.22' },
  { k: 'MK-05', g: 'MK', ad: 'Transfer araçları ve asansörler', en: 'Transfer cars and lifts', b: 'adet', f: 'Adet; girilmezse shuttle depoda max(koridor, ⌈pik hareket ÷ asansör kapasitesi⌉), makine koridordan azsa 1 transfer aracı, yoksa 0', fe: 'Quantity; otherwise in a shuttle store max(aisles, ⌈peak moves ÷ lift capacity⌉), one transfer car if machines are fewer than aisles, else 0', x: [adet], q: (g, h) => xOr(g, h, 'x.adet', () => g('d.lift')), libF: (sel) => (sel('depoTipi') === 'shuttle' ? 'R.MK-05.lift' : 'R.MK-05'), pb: 'EUR' },
  { k: 'MK-06', g: 'MK', cfLib: (g) => g('d.yukK'), ad: 'P&D istasyonları', en: 'P&D stations', b: 'adet', f: 'Adet', fe: 'Quantity', x: [adet], q: (g) => g('x.adet'), pb: 'EUR' },
  { k: 'MK-07', g: 'MK', ad: 'Palet kontur kontrolü', en: 'Pallet profile check', b: 'adet', f: 'Adet', fe: 'Quantity', x: [adet], q: (g) => g('x.adet'), pb: 'EUR' },
  { k: 'MK-08', g: 'MK', yeni: 1, ad: 'İstif makinesi bakım alanı, çit ve erişim merdivenleri', en: 'Crane maintenance area, fencing and access ladders', b: 'koridor', f: 'Koridor sayısı', fe: 'Number of aisles', q: (g) => g(p('koridor')), pb: 'EUR' },
  { k: 'MK-09', g: 'MK', yeni: 1, off: 1, ad: 'Mekik, mini-load ya da tepsi makinesi', en: 'Shuttle, mini-load or tray machine', b: 'adet', f: 'Adet; girilmezse shuttle depoda max(koridor, ⌈pik hareket ÷ araç kapasitesi⌉), mini-load ve tepside koridor başına bir makine (lift MK-05’te). Mini-load ve tepsi için referans fiyat piyasa tahminidir, teklifle değiştirin', fe: 'Quantity; otherwise in a shuttle store max(aisles, ⌈peak moves ÷ vehicle capacity⌉), one machine per aisle for mini-load and tray (lifts in MK-05). The mini-load and tray reference price is a market estimate; replace it with a quote', x: [adet], q: (g, h) => xOr(g, h, 'x.adet', () => g('d.mekik')), libF: (sel) => (sel('depoTipi') === 'shuttle' ? 'R.MK-09.shuttle' : AILE[sel('depoTipi')] === 'kutu' ? 'R.MK-09.kutu' : null), pb: 'EUR' },

  // 4.9 Elektrik
  { k: 'EL-01', g: 'EL', ad: 'OG panolar ve trafo', en: 'MV switchgear and transformer', b: 'adet', f: 'Adet', fe: 'Quantity', x: [adet], q: (g) => g('x.adet'), pb: 'EUR' },
  { k: 'EL-02', g: 'EL', ad: 'AG panolar', en: 'LV panels', b: 'adet', f: 'Adet', fe: 'Quantity', x: [adet], q: (g) => g('x.adet'), pb: 'EUR' },
  { k: 'EL-03', g: 'EL', ad: 'Kablo tavası', en: 'Cable trays', b: 'm', f: 'Metraj', fe: 'Length', x: [XA('m', 'Metraj', 'Length', 'm')], q: (g) => g('x.m'), pb: 'TL' },
  { k: 'EL-04', g: 'EL', ad: 'Saha kablolaması', en: 'Field cabling', b: 'm', f: 'Metraj', fe: 'Length', x: [XA('m', 'Metraj', 'Length', 'm')], q: (g) => g('x.m'), pb: 'TL' },
  { k: 'EL-05', g: 'EL', ad: 'Topraklama', en: 'Earthing', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'TL' },
  { k: 'EL-06', g: 'EL', yeni: 1, ad: 'Yıldırımdan korunma (paratoner)', en: 'Lightning protection', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'TL' },
  { k: 'EL-07', g: 'EL', yeni: 1, ad: 'UPS ve jeneratör', en: 'UPS and generator', b: 'adet', f: 'Adet', fe: 'Quantity', x: [adet], q: (g) => g('x.adet'), pb: 'EUR' },
  { k: 'EL-08', g: 'EL', yeni: 1, ad: 'Elektrik ve istif makinesi ön hazırlık ekibi', en: 'Electrical and stacker crane preparation crew', b: 'kişi-gün', f: 'Makine × makine başına kişi-gün', fe: 'Machines × person-days per machine', q: (g) => g('d.makine') * g('k.F.elKor'), lib: 'L.elDestek', pb: 'TL' },

  // 4.10 Yazılım
  { k: 'YZ-01', g: 'YZ', ad: 'WMS lisansı', en: 'WMS licence', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'EUR' },
  { k: 'YZ-02', g: 'YZ', ad: 'WCS lisansı', en: 'WCS licence', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'EUR' },
  { k: 'YZ-03', g: 'YZ', ad: 'PLC ve koridor başı kontrol yazılımı', en: 'PLC and per-aisle control software', b: 'koridor', f: 'Koridor sayısı', fe: 'Number of aisles', q: (g) => g(p('koridor')), pb: 'EUR' },
  { k: 'YZ-04', g: 'YZ', ad: 'ERP entegrasyonu', en: 'ERP integration', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'EUR' },
  { k: 'YZ-05', g: 'YZ', yeni: 1, ad: 'Sunucu, ağ ve el terminalleri', en: 'Servers, network and handheld terminals', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'EUR' },

  // 4.11 Yangın
  { k: 'YG-01', g: 'YG', ad: 'Yangın algılama', en: 'Fire detection', b: 'm²', f: 'L × W', fe: 'L × W', q: taban, pb: 'EUR' },
  { k: 'YG-02', g: 'YG', cfLib: (g) => g('d.sprIklim'), ad: 'Raf içi sprinkler', en: 'In-rack sprinklers', b: 'm²·hat', f: 'L × W × sprinkler hattı (⌈raf üst kotu ÷ 10 m⌉, en az 2 hat)', fe: 'L × W × sprinkler lines (⌈top of rack ÷ 10 m⌉, at least 2 lines)', q: (g) => taban(g) * g('d.sprKat'), pb: 'EUR' },
  { k: 'YG-03', g: 'YG', cfLib: (g) => g('d.sprIklim'), ad: 'Tavan ESFR', en: 'Ceiling ESFR', b: 'm²', f: 'L × W', fe: 'L × W', q: taban, pb: 'EUR' },
  { k: 'YG-04', g: 'YG', off: 1, ad: 'Oksijen azaltma sistemi', en: 'Oxygen reduction system', b: 'm³', f: 'L × W × H', fe: 'L × W × H', q: (g) => taban(g) * g(p('H')), pb: 'EUR' },
  { k: 'YG-05', g: 'YG', yeni: 1, ad: 'Yangın suyu deposu ve pompa dairesi', en: 'Fire water tank and pump room', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'TL' },

  // 4.12 Test, devreye alma, teslim
  { k: 'TD-01', g: 'TD', ad: 'FAT (fabrika kabul testi)', en: 'FAT (factory acceptance test)', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'EUR' },
  { k: 'TD-02', g: 'TD', ad: 'SAT ve devreye alma', en: 'SAT and commissioning', b: 'adet', f: 'Makine sayısı', fe: 'Number of machines', q: (g) => g('d.makine'), pb: 'EUR' },
  { k: 'TD-03', g: 'TD', ad: 'Eğitim', en: 'Training', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'EUR' },
  { k: 'TD-04', g: 'TD', ad: 'Dokümantasyon', en: 'Documentation', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'EUR' },
  { k: 'TD-05', g: 'TD', ad: 'As-built çizimler', en: 'As-built drawings', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'TL' },
  { k: 'TD-06', g: 'TD', off: 1, ad: 'Validasyon (IQ / OQ / PQ, ilaç projelerinde)', en: 'Validation (IQ / OQ / PQ, pharma projects)', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'EUR' },
  { k: 'TD-07', g: 'TD', yeni: 1, ad: 'Raf tolerans ölçümü ve yük testi (EN 15620)', en: 'Rack tolerance survey and load test (EN 15620)', b: 'koridor', f: 'Koridor sayısı (ölçüm raf hattı boyunca yapılır)', fe: 'Number of aisles (surveyed along each rack line)', q: (g) => g(p('koridor')), pb: 'TL' },

  // 4.13 Mühendislik ve proje yönetimi
  { k: 'MH-01', g: 'MH', ad: 'Statik hesap', en: 'Structural calculation', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'EUR' },
  { k: 'MH-02', g: 'MH', ad: 'İmalat çizimleri', en: 'Shop drawings', b: 'ton', f: 'Tonaj', fe: 'Tonnage', q: tonaj, pb: 'EUR' },
  { k: 'MH-03', g: 'MH', ad: 'Onay süreçleri', en: 'Approval process', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'TL' },
  { k: 'MH-04', g: 'MH', ad: 'Proje yönetimi', en: 'Project management', b: 'ay', f: 'Toplam proje süresi', fe: 'Total project duration', q: (g) => g(p('projeSure')), pb: 'EUR' },
  { k: 'MH-05', g: 'MH', ad: 'Süpervizörlük', en: 'Supervision', b: 'kişi-ay', f: 'Süpervizör × çelik montaj süresi', fe: 'Supervisors × steel erection duration', x: [XA('kisi', 'Süpervizör', 'Supervisors', 'kişi')], q: (g) => g('x.kisi') * ay(g), pb: 'EUR' },
  { k: 'MH-06', g: 'MH', yeni: 1, ad: 'Yapı ruhsatı, yapı denetim ve harçlar (rack-clad)', en: 'Building permit, inspection and fees (rack-clad)', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'TL' },

  { k: 'MH-07', g: 'MH', yeni: 1, off: 1, ad: 'Merkez ofis genel gider payı', en: 'Head office overhead share', b: '€', f: 'Kâr oranınız genel gideri zaten içeriyorsa açmayın', fe: 'Leave off if your margin already covers overhead', oran: FN_TABAN, pb: '%' },

  // 4.6 Şantiye giderleri
  { k: 'SG-01', g: 'SG', ad: 'Koğuş ve konaklama', en: 'Dormitory and lodging', b: 'kişi-gün', f: 'Çelikçi + vinç ve forklift operatörü fiili kişi-günü', fe: 'Actual person-days of erectors + crane and forklift operators', q: (g) => g('d.adamGun') + g('d.opAG') + g('d.forkOpAG'), lib: 'L.konak', pb: 'TL' },
  { k: 'SG-02', g: 'SG', ad: 'Personel yemeği', en: 'Staff meals', b: 'kişi-gün', f: 'Çelik montaj ekipleri + destek kadrosu fiili kişi-günü (mesai çarpanı hariç)', fe: 'Actual person-days of crews + support staff (no overtime factor)', q: (g) => g('d.adamGun') + g('d.destekAG'), lib: 'L.yemek', pb: 'TL' },
  { k: 'SG-03', g: 'SG', ad: 'Ulaşım (personel servisi)', en: 'Transport (crew shuttle)', b: 'araç-ay', f: 'Servis aracı × çelik montaj süresi', fe: 'Shuttle vehicles × steel erection duration', x: [XA('n', 'Servis aracı', 'Shuttle vehicles', 'adet')], q: (g) => g('x.n') * ay(g), pb: 'TL' },
  { k: 'SG-04', g: 'SG', ad: 'Temel KKD seti, çarşaf ve battaniye', en: 'Basic PPE set, sheets and blankets', b: 'kişi', f: 'Projeye giren kişi = pik kişi × devir çarpanı', fe: 'People joining = peak headcount × turnover factor', q: (g) => g('d.kisi'), lib: 'K.kkd', pb: 'TL' },
  { k: 'SG-04.1', g: 'SG', yeni: 1, ad: 'İşe giriş sağlık raporu', en: 'Pre-employment medical report', b: 'kişi', f: 'Projeye giren kişi', fe: 'People joining', q: (g) => g('d.kisi'), lib: 'K.saglik', pb: 'TL' },
  { k: 'SG-04.2', g: 'SG', yeni: 1, ad: 'MYK mesleki yeterlilik belgesi', en: 'Vocational qualification certificate', b: 'kişi', f: 'Projeye giren kişi × belge gereken pay', fe: 'People joining × share needing it', q: (g) => Math.round(g('d.kisi') * g('k.K.mykOran')), lib: 'K.myk', pb: 'TL' },
  { k: 'SG-04.3', g: 'SG', yeni: 1, ad: 'Emniyet kemeri, lanyard ve şok emici', en: 'Harness, lanyard and shock absorber', b: 'takım', f: 'Pik kişi × kişi başına takım', fe: 'Peak headcount × sets per person', q: (g) => Math.ceil(g('d.pikKisi') * g('k.K.kemerOran') - 1e-9), lib: 'K.kemer', pb: 'TL' },
  { k: 'SG-04.4', g: 'SG', yeni: 1, ad: 'IRATA ve yüksekte çalışma sertifikası', en: 'IRATA and work-at-height certificate', b: 'kişi', f: 'Projeye giren kişi × sertifika gereken pay', fe: 'People joining × share needing it', q: (g) => Math.round(g('d.kisi') * g('k.K.irataOran')), lib: 'K.irata', pb: 'TL' },
  { k: 'SG-04.5', g: 'SG', yeni: 1, ad: 'Koğuş demirbaşı: ranza ve yatak', en: 'Dormitory fixtures: bunks and mattresses', b: 'kişi', f: 'Pik kişi', fe: 'Peak headcount', q: (g) => g('d.pikKisi'), lib: 'K.ranza', pb: 'TL' },
  { k: 'SG-05', g: 'SG', ad: 'C sınıfı İSG uzmanı (gündüz)', en: 'Class C HSE specialist (day)', b: 'ay', f: 'Çelik montaj süresi', fe: 'Steel erection duration', q: ay, lib: 'L.isgC', pb: 'TL' },
  { k: 'SG-05.1', g: 'SG', yeni: 1, ad: 'A sınıfı İSG uzmanı (gece vardiyası)', en: 'Class A HSE specialist (night shift)', b: 'ay', f: 'Çift vardiyada çelik montaj süresi × gece vardiyalı ay payı', fe: 'With double shifts, duration × night-shift month share', q: (g) => (g('d.gece') ? Math.round(ay(g) * g('k.F.gecePay')) : 0), lib: 'L.isgA', pb: 'TL' },
  { k: 'SG-05.2', g: 'SG', yeni: 1, ad: 'İşyeri hekimi', en: 'Workplace physician', b: 'ay', f: 'Çelik montaj süresi', fe: 'Steel erection duration', q: ay, pb: 'TL' },
  { k: 'SG-06', g: 'SG', ad: 'Şantiye ofisi ve konteynerler', en: 'Site office and containers', b: 'ay', f: 'Çelik montaj süresi', fe: 'Steel erection duration', q: ay, pb: 'TL' },
  { k: 'SG-07', g: 'SG', ad: 'Şantiye elektrik ve su tüketimi', en: 'Site power and water', b: 'ay', f: 'Çelik montaj süresi', fe: 'Steel erection duration', q: ay, pb: 'TL' },
  { k: 'SG-08', g: 'SG', ad: 'Güvenlik', en: 'Security', b: 'ay', f: 'Çelik montaj süresi', fe: 'Steel erection duration', q: ay, pb: 'TL' },
  { k: 'SG-09', g: 'SG', ad: 'Haberleşme', en: 'Communications', b: 'ay', f: 'Çelik montaj süresi', fe: 'Steel erection duration', q: ay, pb: 'TL' },
  { k: 'SG-10', g: 'SG', ad: 'Şantiye temizliği ve saha düzeni', en: 'Site cleaning and housekeeping', b: 'kişi-gün', f: 'Taban alanı ÷ 1.000 × temizlik verimi × çelik montaj süresi', fe: 'Footprint ÷ 1,000 × cleaning productivity × duration', q: (g) => Math.round((taban(g) / 1000) * g('k.F.temizlikAG') * ay(g)), lib: 'L.temizlik', pb: 'TL' },
  { k: 'SG-11', g: 'SG', yeni: 1, ad: 'Atık bertarafı', en: 'Waste disposal', b: 'ay', f: 'Çelik montaj süresi', fe: 'Steel erection duration', q: ay, pb: 'TL' },

  // 4.14 Finansal kalemler
  ...[
    ['FN-01', 'Teminat mektupları', 'Bank guarantees'],
    ['FN-02', 'CAR / EAR sigortası', 'CAR / EAR insurance'],
    ['FN-03', 'Finansman maliyeti', 'Financing cost'],
    ['FN-14', 'Akreditif ve banka masrafları', 'Letter of credit and bank charges', 1, null, { off: 1, f: 'İthal ekipman akreditifle alınıyorsa açın', fe: 'Switch on if imported equipment is bought under a letter of credit' }],
    ['FN-07', 'Damga vergisi (sözleşme)', 'Stamp duty (contract)', 1, 'N.damga'],
    ['FN-05', 'Garanti karşılığı', 'Warranty provision'],
    ['FN-04', 'Kur riski', 'Currency risk'],
    ['FN-08', 'Fiyat artışı (eskalasyon) payı', 'Price escalation allowance', 1],
    ['FN-10', 'Tasarım değişikliği ve metraj artışı', 'Design changes and quantity growth', 1],
    ['FN-11', 'Hatalı imalat ve yeniden işleme', 'Fabrication defects and rework', 1],
    ['FN-12', 'Hava, vinç ve bekleme kaynaklı gecikme', 'Delay from weather, cranes and waiting', 1],
    ['FN-13', 'Tedarik ve sevkiyat gecikmesi', 'Supply and delivery delay', 1],
    ['FN-06', 'Diğer beklenmeyen giderler', 'Other contingencies', 0, null, { f: 'Yukarıda adı geçmeyen küçük riskler', fe: 'Minor risks not named above' }],
  ].map(([k, ad, en, yeni, lib, ek]) => ({ k, g: 'FN', yeni, lib, ad, en, b: '€', f: '', fe: '', oran: FN_TABAN, pb: '%', ...ek, ...(['FN-01', 'FN-03', 'FN-08'].includes(k) ? { cfLib: (g) => g('d.sureK') } : {}) })),
  { k: 'FN-09', g: 'FN', yeni: 1, off: 1, lib: 'N.durus', kesinti: 1, ad: 'Taşeron kaynaklı duruş kesintisi', en: 'Subcontractor-caused stoppage deduction', b: '€', f: 'Oranı artı da eksi de yazsanız bedelden düşülür', fe: 'Always deducted, whether the rate is typed as plus or minus', oran: ['MO', 'VE', 'SG'], pb: '%' },

  // 4.15 Teslim sonrası
  { k: 'TS-01', g: 'TS', off: 1, ad: 'Garanti süresince periyodik kontrol', en: 'Periodic inspections during warranty', b: 'kontrol', f: 'Garanti yılı × yıllık kontrol sayısı', fe: 'Warranty years × inspections per year', x: [XA('yil', 'Garanti süresi', 'Warranty period', 'yıl'), XA('n', 'Yıllık kontrol', 'Inspections per year', 'adet')], q: (g) => g('x.yil') * g('x.n'), pb: 'TL', not: 'Koşullu garanti: periyodik kontrol yaptırılmazsa garanti kapsam dışı kalır.', note: 'Conditional warranty: without periodic inspections the warranty lapses.' },
  { k: 'TS-02', g: 'TS', off: 1, ad: 'Yedek parça paketi', en: 'Spare parts package', b: 'paket', f: 'Paket', fe: 'Lump sum', q: paket, pb: 'EUR' },
  { k: 'TS-03', g: 'TS', off: 1, ad: 'Bakım sözleşmesi (yüklenici maliyeti)', en: 'Maintenance contract (contractor cost)', b: 'yıl', f: 'Sözleşme süresi', fe: 'Contract term', x: [XA('yil', 'Süre', 'Term', 'yıl')], q: (g) => g('x.yil'), pb: 'EUR' },
];
// Kapsam dışı işler kendi kodlarını korur (disiplin ve fiyat kartı aynı kalır), en alttaki KD grubunda kapalı başlar
for (const r of KALEMLER) if (KAPSAM_DISI.includes(r.k)) { r.disGrup = r.g; r.g = 'KD'; r.off = 1; r.dis = 1; if (!r.not) { r.not = DIS_NOT[0]; r.note = DIS_NOT[1]; } }
const ROW = Object.fromEntries(KALEMLER.map((r) => [r.k, r]));

// ------------------------------------------------------------------ Bütçe yapısı (PMBOK Guide 8. baskı, Finans alanı)
// Maliyet tahminleri + risk payı (contingency reserve) = maliyet temel çizgisi; temel çizgi + yönetim rezervi = proje bütçesi.
// Her kalem tek bir kategoridedir; kategoriler toplamı her zaman toplam maliyete eşittir.
export const BUTCE = [
  ['dogrudan', 'Doğrudan iş maliyeti', 'Direct works', 'malzeme, işçilik, ekipman, nakliye, otomasyon', 'materials, labour, equipment, freight, automation'],
  ['surec', 'Süreç ve yönetim maliyeti', 'Process and management', 'mühendislik, proje yönetimi, şantiye giderleri', 'engineering, project management, site overheads'],
  ['kalite', 'Kalite, teslim ve garanti', 'Quality, handover and warranty', 'testler, devreye alma, eğitim, garanti karşılığı', 'tests, commissioning, training, warranty provision'],
  ['finansal', 'Finansal maliyet', 'Financial costs', 'teminat, sigorta, finansman, damga vergisi', 'guarantees, insurance, financing, stamp duty'],
  ['dis', 'Kapsam dışı işler', 'Out-of-scope works', 'açtığınız ek işler', 'extra works you switched on'],
  ['risk', 'Risk payı', 'Contingency reserve', 'adı konmuş riskler: kur, fiyat artışı, tasarım, imalat, gecikme', 'identified risks: currency, escalation, design, fabrication, delay'],
];
export const RISK_KOD = ['FN-04', 'FN-08', 'FN-10', 'FN-11', 'FN-12', 'FN-13', 'FN-06'];
export const butceKat = (r) => (RISK_KOD.includes(r.k) ? 'risk' : r.k === 'FN-05' ? 'kalite' : r.k === 'FN-09' ? 'dogrudan'
  : { FN: 'finansal', MH: 'surec', SG: 'surec', TD: 'kalite', TS: 'kalite', KD: 'dis' }[r.g] || 'dogrudan');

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
const KABUK = ['RC-01', 'RC-02', 'RC-03', 'RC-04', 'RC-05', 'RC-06', 'RC-07', 'RC-08', 'EL-06', 'MH-06'];
const RAYLI = ['MK-01', 'MK-02', 'MK-02.1', 'MK-03', 'ST-05.3'];
export const KAPSAM_PROFIL = {
  rackclad: { kapali: [], acik: [], kontrol: [] },
  palet: { kapali: KABUK, acik: [], kontrol: ['YG-02', 'YG-03'] },
  miniload: { kapali: [...KABUK, ...RAYLI, 'MK-07', 'MK-08'], acik: ['MK-09'], kontrol: ['MK-04', 'MK-05', 'MK-06', 'YZ-02', 'YZ-03'] },
  tepsi: { kapali: [...KABUK, ...RAYLI, 'MK-07', 'MK-08'], acik: ['MK-09'], kontrol: ['MK-04', 'MK-05', 'MK-06', 'YZ-02', 'YZ-03'] },
  shuttle: { kapali: [...KABUK, ...RAYLI, 'MK-08'], acik: ['MK-09'], kontrol: ['MK-04', 'MK-05', 'MK-06', 'YZ-02', 'YZ-03'] },
  konvansiyonel: { kapali: [...KABUK, ...RAYLI, 'MK-04', 'MK-05', 'MK-06', 'MK-07', 'MK-08', 'LG-04', 'LG-05', 'EL-08', 'YZ-02', 'YZ-03', 'TD-01', 'TD-02'], acik: [], kontrol: ['YZ-01', 'YZ-04', 'YG-02'] },
};
export const beklenen = (tip, k) => { const p = KAPSAM_PROFIL[tip || 'rackclad'] || KAPSAM_PROFIL.rackclad; return p.kapali.includes(k) ? false : p.acik.includes(k) ? true : !ROW[k].off; };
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
export const ETKI_TURETILEN = [['crane', 'istif makinesi', 'stacker cranes'], ['vinc', 'kule vinç', 'tower cranes'], ['ray', 'ray metrajı', 'rail length'], ['sure', 'çelik montaj süresi', 'steel erection duration'], ['adamGun', 'çelik montaj kişi-günü', 'steel erection person-days'], ['pikKisi', 'pik kişi', 'peak headcount'], ['delik', 'ankraj deliği', 'anchor holes'], ['vardiya', 'vardiya çarpanı', 'shift factor']];
// Miktara girmeyen ama özet göstergesini ya da tutarlılık uyarısını besleyen girdiler
export const ETKI_GOSTERGE = { tonaj: [['€ / ton', '€ / t'], ['tonaj kontrolü', 'tonnage check']], palet: [['€ / palet', '€ / pallet'], ['kapasite kontrolü', 'capacity check']], kat: [['kapasite ve yükseklik kontrolü', 'capacity and height check']], hareket: [['koridor kapasitesi kontrolü', 'aisle throughput check']], L: [['€ / m²', '€ / m²']], W: [['€ / m²', '€ / m²']], ss: [['deprem modülü uyarısı', 'seismic module check']], kur: [['TL ve $ toplam', 'TRY and $ totals']] };
export function etkiHaritasi() {
  // İki taban: yalnız proje girdileriyle (kütüphane yolu) ve satır girdileri de doluyken (elle girilen yol). Farkların birleşimi alınır.
  const taban = (satirDolu) => {
    const S0 = bosDurum();
    // Ana parametreler referans projenin değerleriyle dolu; ikinciller boş kalır ki türetme zinciri görünsün
    Object.assign(S0.proje, REFERANS_PROJE, { sicaklik: 'ortam', form: 'dik', vardiyaProfil: 'cift', yuk: 1000, hareket: 35, ankrajAyak: 4, ss: 0.8 });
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
    const R0 = hesapla(S0), ref = imza(R0);
    for (const [k] of PROJE) {
      const S = kopya(); const v = S.proje[k], t = R0.turetilenProje[k] ?? R0.turetilen[k];
      S.proje[k] = k === 'hareket' ? v * 2 : isN(v) ? v * 1.37 + 1 : isN(t) ? Math.round(t * 1.37 + 1) : k === 'projeSure' ? 24 : 7;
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
  proje: { ad: '', ...Object.fromEntries(PROJE_SEC.map((r) => [r[0], ''])), ...Object.fromEntries(PROJE_ONAY.map((r) => [r[0], true])), ...Object.fromEntries(PROJE.map((r) => [r[0], null])) },
  kur: { eurTl: null, usdTl: null, tarih: '', kaynak: '' },
  kar: null, kdv: null, rezerv: null,
  satir: Object.fromEntries(KALEMLER.map((r) => [r.k, { on: !r.off, bf: null, pb: r.oran ? '%' : r.pb, dr: K, kay: '', tar: '', not: '', mq: null, gr: null, x: Object.fromEntries((r.x || []).map((x) => [x[0], x[4] === 'sel' ? x[5][0][0] : null])) }])),
});

const isN = (v) => typeof v === 'number' && Number.isFinite(v);
const SIFIR_OLUR = new Set(['ankrajAyak', 'ss', 'hacim']);
const sumOf = (a) => a.reduce((s, v) => s + v, 0);

const D_ETIKET = {
  'd.arac': ['LG-01 araç sayısı', 'LG-01 vehicle count'], 'd.delik': ['ayak × ankraj ya da koridor', 'uprights × anchors or aisles'],
  'd.adamGun': ['çelik montaj ekipleri (MO-01…05)', 'steel erection crews (MO-01…05)'], 'd.pikKisi': ['çelik montaj ekiplerinin pik kişisi', 'peak crew'],
  'd.pikTork': ['tork ekiplerinin pik kişisi', 'peak crew of torque crews'], 'd.vinc': ['vinç adedi (VE-01 ya da koridor)', 'crane count (VE-01 or aisles)'], 'd.vincAy': ['vinç-ay (VE-01 ya da adet × süre × kullanım)', 'crane-months (VE-01 or count × duration × utilisation)'],
  'd.olcek': ['ölçek çarpanı: depo tipi, bina formu, koridor, tonaj', 'scale factor: warehouse type, shape, aisles, tonnage'], 'd.depHat': ['deprem hattı (koridor + 1)', 'seismic lines (aisles + 1)'], 'd.depModul': ['deprem modülü adedi', 'seismic modules'], 'd.depAra': ['deprem kolon aralığı', 'seismic column spacing'], 'd.depKolon': ['sıradaki kolon sayısı', 'columns per row'], 'd.depU': ['modül başına eşdeğer bağlantı', 'equivalent connections per module'], 'd.depIs': ['ara örme deprem çarpanı', 'infill seismic factor'],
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

// ------------------------------------------------------------------ Yerleşim kontrolü
// Girilen koridor, derinlik, kat, boy ve en ile bu binaya kaç konum sığdığını, gereken eni, makine kapasitesini
// ve tonaj ile ayak sayısının olağan aralıkta olup olmadığını denetler. Hiçbir girdinin yerine geçmez; yalnız uyarır.
export const AILE = { palet: 'palet', rackclad: 'palet', konvansiyonel: 'konv', shuttle: 'shuttle', miniload: 'kutu', tepsi: 'kutu' };
const DERINLIK = { palet: [1, 2], konv: [1], shuttle: [4, 6, 8, 10, 12, 15, 20], kutu: [1, 2] };
// FEM 9.851 çift çevrim: (L/5, 2H/3) ve (2L/3, H/5) noktaları; trapez hız profili
export function srmKapasite(Lr, Hr, d, k = (id) => KABUL_MAP[id].deger) {
  const tt = (s, v, a) => (s <= (v * v) / a ? 2 * Math.sqrt(s / a) : s / v + v / a);
  const t = (dx, dy) => Math.max(tt(Math.abs(dx), k('C.vx'), k('C.ax')), tt(Math.abs(dy), k('C.vy'), k('C.ay')));
  const td = t(Lr / 5, (2 * Hr) / 3) + t((2 * Lr) / 3 - Lr / 5, (2 * Hr) / 3 - Hr / 5) + t((2 * Lr) / 3, Hr / 5) + 4 * (k('C.tf') + (d > 1 ? k('C.tfCift') : 0));
  return { cevrim: td, hareket: ((2 * 3600) / td) * k('C.kullanim') };
}
// Koridor eni: girilen; yoksa palet rafında palet tipine göre (seçilmezse Euro ve standart ortası), diğer tiplerde aile kabulü
export function koridorEni(P, k = (id) => KABUL_MAP[id].deger) {
  const a = AILE[P.depoTipi]; if (!a) return null;
  if (typeof P.korEn === 'number' && P.korEn > 0) return P.korEn;
  if (a !== 'palet') return k(`G.kor.${a}`);
  return P.paletTip === 'eur' || P.paletTip === 'std' ? k(`G.kor.${P.paletTip}`) : (k('G.kor.eur') + k('G.kor.std')) / 2;
}
// Ana hesapta bina eni = koridor × (koridor eni + 2 × derinlik × konum derinliği) + yan pay; shuttle'da bulunamaz
export function enHesap(P, k = (id) => KABUL_MAP[id].deger) {
  const a = AILE[P.depoTipi], A = Math.round(P.koridor);
  if (!a || a === 'shuttle' || !(A > 0) || !P.derinlik) return null;
  const d = P.derinlik === 'cift' ? 2 : 1;
  return Math.round((A * (koridorEni(P, k) + 2 * d * k(`G.derin.${a}`)) + (A - 1) * k('G.sirt') + k('G.yan')) * 100) / 100;
}
export function yerlesim(P) {
  const tip = P.depoTipi, H = P.H, ok = (x) => typeof P[x] === 'number' && Number.isFinite(P[x]) && P[x] > 0;
  if (!tip || !AILE[tip] || !['H', 'koridor', 'kat', 'L'].every(ok) || !P.derinlik) return null;
  const kab = new Set(), k = (id) => { kab.add(id); return KABUL_MAP[id].deger; };
  const a = AILE[tip], A = Math.round(P.koridor), kat = Math.round(P.kat), L = P.L, W = P.W;
  const d = a === 'shuttle' ? null : P.derinlik === 'cift' ? 2 : 1;
  const yuk = ok('yuk') ? P.yuk : k(`G.yuk.${a}`);
  const katAra = k(`G.kat.${a}`), katMax = Math.max(1, Math.floor((H - k('G.altUst')) / katAra));
  const goz = k(`G.goz.${a}`), gozK = k(`G.gozK.${a}`), kor = koridorEni(P, k), der = k(`G.derin.${a}`);
  const dolu = k('G.dolu'), yan = k('G.yan');
  const gozGir = ok('goz') ? Math.round(P.goz) : null;
  const gozN = gozGir ?? Math.max(0, Math.floor((L - k('G.boyPay')) / goz)), Lraf = gozGir ? Math.min(L, gozN * goz) : gozN * goz;
  const konum = d ? A * 2 * d * kat * gozK * gozN : null, kapasite = d ? Math.floor(konum * dolu) : null;
  const Wgerek = d ? Math.round((A * (kor + 2 * d * der) + (A - 1) * k('G.sirt') + yan) * 100) / 100 : null, Wgir = ok('Wgir') ? P.Wgir : null;
  // Palet tipine göre sığan konum aralığı (bilgi): koridorlar düşülür, boyca yalnız toplam G.boyPay
  const aralik = d && (a === 'palet' || a === 'konv') ? Object.fromEntries(['std', 'eur'].map((t) => { const n = gozGir ? gozGir * k(`G.gozK.${t}`) : Math.floor((L - k('G.boyPay')) / k(`G.cep.${t}`)); return [t, Math.floor(A * 2 * d * kat * n * dolu)]; })) : null;
  const q = a === 'palet' && Lraf > 0 ? srmKapasite(Lraf, kat * katAra, d, k).hareket : null;
  const hareket = a === 'palet' ? (ok('hareket') ? P.hareket : ok('palet') ? P.palet * k('G.hareketOran') : null) : null;
  const ss = typeof P.ss === 'number' && P.ss >= 0 ? P.ss : k('C.ssRef');
  const ssF = Math.min(1.15, Math.max(0.92, 1 + k('C.ssCelik') * (ss - k('C.ssRef'))));
  const tKon = k(tip === 'rackclad' ? 'C.celik.rackclad' : `C.celik.${a}`) * Math.pow(H / k('C.hRef'), k('C.celikHUs')) * Math.pow(yuk / 1000, k('C.celikYukUs')) * ssF;
  const nKon = d ? konum : ok('palet') ? P.palet / dolu : null;
  return {
    tip, aile: a, A, d, kat, katMax, katAra, gozN, gozGir, kor, L, W, Wgir, Lraf, Wgerek, konum, kapasite, aralik, yuk,
    tonajBek: nKon ? Math.round(nKon * tKon) : null, ayakBek: d ? A * 2 * (gozN + 1) * (d + 1) : null,
    q, hareketKap: q ? A * q : null, hareket, Hmax: k(`G.Hmax.${a}`),
    sigmadi: (d && ok('palet') && P.palet > (aralik ? aralik.eur : kapasite)) || (Wgerek && Wgir && Math.abs(Wgir - Wgerek) > k('G.enTol') * Wgerek) || kat > katMax, kabul: [...kab],
  };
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
  // Ana parametreler kullanıcıdan gelir; biri eksikse hesap yapılmaz (referans proje bunların yerine geçmez)
  const anaDolu = (k) => (k === 'depoTipi' || k === 'derinlik' ? !!PU[k] : isN(PU[k]) && PU[k] > 0);
  const anaEksik = ZORUNLU.filter((k) => !anaDolu(k));
  for (const k of ZORUNLU) if (anaDolu(k)) { P[k] = PU[k]; refP.delete(k); }
  const turP = {};
  if (anaDolu('kat')) { P.kat = PU.kat; refP.delete('kat'); }
  else if (anaDolu('depoTipi') && anaDolu('H') && AILE[PU.depoTipi]) {
    // Palet raflarında kat = ⌊yükseklik ÷ 2⌋ (kullanıcı kuralı); kutu ve shuttle'da kendi kat aralığıyla
    const ai = AILE[PU.depoTipi], ka = KABUL_MAP[`G.kat.${ai}`].deger;
    P.kat = Math.max(1, ai === 'palet' || ai === 'konv' ? Math.floor(PU.H / KABUL_MAP['G.katOto'].deger + 1e-9) : Math.floor((PU.H - KABUL_MAP['G.altUst'].deger) / ka + 1e-9)); turP.kat = P.kat; refP.delete('kat');
  }
  // Bina eni ana hesapta raf + koridordan; girilen en yalnız kontrol. Shuttle'da en girilmelidir.
  P.Wgir = isN(PU.W) && PU.W > 0 ? PU.W : null;
  if (!anaEksik.length) {
    const Wh = enHesap(P);
    if (isN(Wh) && Wh > 0) { P.W = Wh; turP.W = Wh; refP.delete('W'); }
    else if (P.Wgir) P.W = P.Wgir;
    else { delete P.W; anaEksik.push('W'); }
  }
  // Kapasite isteğe bağlı: girilmezse yerleşimden (koridor × 2 taraf × derinlik × kat × boydaki palet aralığı × doluluk) bulunur.
  // Palet rafında standart ve Euro palet aralığının ortası hesaba girer, aralığın kendisi ekranda gösterilir.
  let paletAralik = null;
  if (anaDolu('palet')) { P.palet = PU.palet; refP.delete('palet'); }
  else if (!anaEksik.length) {
    const Y0 = yerlesim({ ...P, palet: undefined });
    const v = Y0?.aralik ? (Y0.aralik[P.paletTip] ?? Math.round((Y0.aralik.std + Y0.aralik.eur) / 2)) : Y0?.kapasite;
    if (isN(v) && v > 0) { P.palet = v; turP.palet = v; paletAralik = Y0.aralik || { std: v, eur: v }; refP.delete('palet'); }
    else { delete P.palet; refP.delete('palet'); anaEksik.push('palet'); }
  } else { delete P.palet; refP.delete('palet'); }
  // İkincil değerler yalnız girilen ana parametrelerden hesaplanır: aks = boy ÷ aks aralığı, sevkiyat hacmi = tonaj × oran
  if (LIB && !anaEksik.length) {
    if (!(isN(PU.aks) && PU.aks > 0)) { P.aks = Math.ceil(P.L / KABUL_MAP['G.aksAra'].deger - 1e-9); turP.aks = P.aks; refP.delete('aks'); }
    if (!(isN(PU.hacim) && PU.hacim >= 0)) { P.hacim = Math.round(P.tonaj * KABUL_MAP['G.hacimTon'].deger); turP.hacim = P.hacim; refP.delete('hacim'); }
    if (!(isN(PU.hareket) && PU.hareket > 0) && AILE[P.depoTipi] === 'palet') { P.hareket = Math.round(P.palet * KABUL_MAP['G.hareketOran'].deger); turP.hareket = P.hareket; refP.delete('hareket'); }
  }
  const Y = LIB && !anaEksik.length ? yerlesim(P) : null;
  if (LIB && !P.deprem && isN(P.ss)) {
    const e = (k) => KABUL_MAP[`C.dep.${k}`].deger;
    P.deprem = P.ss >= e('her') ? 'her' : P.ss >= e('iki') ? 'iki' : P.ss >= e('uc') ? 'uc' : P.ss >= e('bes') ? 'bes' : 'yok';
    turP.deprem = P.deprem;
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
        if (!isN(v) && typeof v !== 'string' && LIB && (k === 'sure' || k === 'vardiya' || k === 'crane' || k === 'projeSure')) { v = turet({ sure: 'sureT', vardiya: 'vardiyaT', crane: 'craneT', projeSure: 'projeSureT' }[k], ctx); if (isN(v)) ctx.turetilen.add(k); }
        else if (k in turP) ctx.turetilen.add(k);
      } else if (key.startsWith('x.')) {
        v = st?.x?.[key.slice(2)];
        if (isN(v) && v < 0) { ctx.negatif = true; v = null; } // eksi miktar girdisi geçersiz
        if (!isN(v) && LIB && kod) { const id = `X.${kod}.${key.slice(2)}`; const rk = KABUL_MAP[id]; if (rk) { v = rk.baz ? rk.deger * getx(rk.baz.startsWith('d.') ? rk.baz : `p.${rk.baz}`) : rk.deger; ctx.kabul.add(id); if (ctx.xv && isN(v)) ctx.xv[key.slice(2)] = v; } }
      }
      else if (key.startsWith('d.')) v = turet(key.slice(2), ctx);
      else if (key.startsWith('k.')) { const id = key.slice(2); if (LIB && KABUL_MAP[id]) { v = KABUL_MAP[id].deger; ctx.kabul.add(id); } }
      if (typeof v === 'boolean') return v;
      if (!isN(v)) { if (!ctx.eksik.includes(key)) ctx.eksik.push(key); return NaN; }
      return v;
    };
    const has = (key) => { const u = st?.x?.[key.slice(2)]; const v = key.startsWith('p.') ? P[key.slice(2)] : (isN(u) && u >= 0 ? u : null) ?? (LIB && kod ? KABUL_MAP[`X.${kod}.${key.slice(2)}`]?.deger : null); return isN(v); };
    return [getx, has];
  }
  const sel = (k) => P[k] || '';
  const pOk = (k) => isN(P[k]) && (P[k] > 0 || (P[k] === 0 && SIFIR_OLUR.has(k)));
  const libVal = (id, ctx) => { if (!LIB || !KABUL_MAP[id]) return NaN; ctx.kabul.add(id); return KABUL_MAP[id].deger; };

  function miktar(r) {
    if (cache[r.k]) return cache[r.k];
    cache[r.k] = { v: null, eksik: [], kabul: new Set(), turetilen: new Set(), dongu: true };
    const st = S.satir[r.k];
    const ctx = { eksik: [], kabul: new Set(), turetilen: new Set(), xv: {} };
    const [g, h] = resolver(ctx, st, r.k);
    let v;
    if (isN(st.mq) && st.mq < 0) ctx.negatif = true;
    if (isN(st.mq) && st.mq >= 0) v = st.mq;
    else if (r.q) { v = r.q(g, h, st.x); if (ctx.eksik.length || !isN(v)) v = null; }
    const elle = isN(st.mq) && st.mq >= 0;
    const out = { v: isN(v) ? v : null, eksik: elle ? [] : ctx.eksik, kabul: elle ? new Set() : ctx.kabul, turetilen: ctx.turetilen, elle, negatif: !!ctx.negatif, xv: ctx.xv };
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
      case 'delik': v = isN(P.ayak) && P.ayak > 0 ? P.ayak * (isN(P.ankrajAyak) ? P.ankrajAyak : libVal('F.ankrajAyak', my)) : g(p('koridor')) * 2 * libVal('F.karotHat', my); break;
      case 'arac': { const x = S.satir['LG-01'].x; let bos = false; const val = (k) => (k.startsWith('p.') ? P[k.slice(2)] : x[k.slice(2)] ?? (LIB ? KABUL_MAP[`X.LG-01.${k.slice(2)}`]?.deger : null)); const a = arac((k) => { const n = val(k); if (!isN(n)) { bos = true; my.eksik.push(k === 'x.kap' ? 'x.kap@LG-01' : k); } return n; }, (k) => isN(val(k))); v = bos ? null : a; break; }
      case 'vinc': { const n = S.satir['VE-01'].x.n; v = isN(n) && n >= 0 ? n : tonaj(g) > libVal('V.vincEsik', my) ? 2 : 1; break; } // raylı ya da yer değiştiren vinç; sayı yalnız tonaja bağlı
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
      // Robot koridorun iki yanından alır: N koridorda 2N raf sırası, ikisi kenarda, kalan 2(N−1) sıra ortada sırt sırta N−1 çift.
      // Deprem hattı N + 1: kenar sıraları duvar tarafında birer hat, sırt sırta çift ortak tek hat (2 + N − 1 = N + 1).
      case 'depHat': v = Math.round(g(p('koridor'))) + 1; break;
      case 'depAra': { const d = sel('deprem'); if (!d) { my.eksik.push('p.deprem'); v = NaN; break; } v = { her: 1, iki: 2, uc: 3, bes: 5, yok: 0 }[d]; break; }
      // Sıradaki kolon (çerçeve) sayısı ayaktan: ayak = 2N sıra × kolon × (derinlik + 1)
      case 'depKolon': { const A = Math.round(g(p('koridor'))), dd = P.derinlik === 'cift' ? 2 : 1; v = isN(P.ayak) && P.ayak > 0 ? Math.max(1, Math.round(P.ayak / (2 * A * (dd + 1)))) : (Y?.gozN ?? NaN) + 1; break; }
      case 'depModul': { const ar = g('d.depAra'); v = ar ? g('d.depHat') * Math.ceil(g('d.depKolon') / ar - 1e-9) : 0; break; }
      // Modül başına eşdeğer bağlantı: 1 kolon bağlantısı + ağırlık × (2n çapraz + n kiriş), n = ⌈H ÷ adım⌉
      case 'depU': { const n = Math.ceil(g(p('H')) / libVal('C.depAdim', my) - 1e-9); v = 1 + libVal('C.depAgir', my) * (2 * n * (P.depCapraz === false ? 0 : 1) + n * (P.depKiris === false ? 0 : 1)); break; }
      // Ara örmenin deprem payı: kolon aralığı üstel azalır (3 kolonda bir = 1), eşdeğer bağlantı ve hat oranı referansa göre
      case 'depIs': {
        const ar = g('d.depAra'), A = Math.round(g(p('koridor'))), pay = libVal('C.depIsPay', my);
        const fa = ar ? Math.exp(-libVal('C.depUs', my) * (ar - 2)) : 0; // referans proje 2 kolonda bir
        const hat = ((A + 1) / (2 * A)) / libVal('C.depHatRef', my);
        v = 1 - pay + pay * fa * (g('d.depU') / libVal('C.depURef', my)) * hat;
        break;
      }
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
      case 'projeSureT': v = ay(g) + libVal('G.onSure', my); break;
      case 'korUzun': v = g(p('koridor')) * Math.max(0, g(p('L')) - libVal('G.rayPay', my)); break;
      case 'ray': { const m = S.satir['MK-02'].x.m; v = isN(m) && m >= 0 ? m : g('d.korUzun'); break; } // yalnız alt ray; üst kılavuz çelikte
      case 'hMo': case 'hVe': {
        const k = libVal(key === 'hMo' ? 'C.moH' : 'C.veH', my), hb = libVal('C.hBaz', my);
        v = (1 + k * Math.max(g(p('H')) - hb, 0)) / (1 + k * Math.max(libVal('C.hRef', my) - hb, 0));
        break;
      }
      case 'srmK': {
        const taban = KABUL_MAP['R.MK-01']?.deger, kald = Math.max(0, g(p('H')) - 2 - 10);
        const yk = isN(P.yuk) && P.yuk > 0 ? P.yuk : (Y?.yuk ?? 1000);
        const cift = P.derinlik === 'cift' && AILE[P.depoTipi] !== 'shuttle' ? libVal('C.srmCift', my) : 0;
        const sc = sel('sicaklik') === 'donuk' ? libVal('C.srmDonuk', my) : sel('sicaklik') === 'soguk' ? libVal('C.srmSoguk', my) : 1;
        v = (((taban + libVal('C.srmEgim', my) * kald) * Math.pow(yk / 1000, libVal('C.srmYukUs', my)) + cift) * sc) / taban;
        break;
      }
      case 'iklim': v = sel('sicaklik') === 'donuk' ? libVal('C.iklimDonuk', my) : 1; break;
      // Ölçek ve koşul kuralları (referans projede 1,00 ya da referans adetleri verir)
      case 'makine': v = S.satir['MK-01'].on && AILE[sel('depoTipi')] !== 'shuttle' && AILE[sel('depoTipi')] !== 'kutu' ? (isN(P.crane) && P.crane > 0 ? P.crane : g('d.craneT')) : g(p('koridor')); break;
      case 'har': v = isN(P.hareket) && P.hareket > 0 ? P.hareket : g(p('palet')) * libVal('G.hareketOran', my); break;
      case 'formF': { const f = sel('form'); v = f === 'kose' ? libVal('S.formKose', my) : f === 'coklu' ? libVal('S.formCoklu', my) : 1; break; }
      case 'dumanN': v = Math.max(1, Math.ceil(taban(g) / libVal('S.dumanAlan', my) - 1e-6)); break;
      case 'kapiN': v = Math.max(2, Math.ceil((2 * (g(p('L')) + g(p('W'))) * g('d.formF')) / libVal('S.kapiCevre', my) - 1e-6)); break;
      case 'rampaN': v = Math.max(1, Math.ceil(g('d.har') / libVal('S.rampaHar', my) - 1e-6)); break;
      case 'konturN': v = Math.max(1, Math.ceil(g('d.har') / libVal('S.konturHar', my) - 1e-6)); break;
      case 'pdN': v = Math.max(g(p('koridor')) * libVal('S.pdKor', my), Math.ceil(g('d.har') / libVal('S.pdHar', my) - 1e-6)); break;
      case 'konvKor': { const A = g(p('koridor')); v = A * Math.min(1.6, Math.max(1, Math.sqrt(g('d.har') / (A * libVal('S.konvHarKor', my))))); break; }
      case 'trafoN': v = Math.max(1, Math.ceil(g('d.makine') / libVal('S.trafoMakine', my) - 1e-6)); break;
      case 'yuk': v = isN(P.yuk) && P.yuk > 0 ? P.yuk : libVal(`G.yuk.${AILE[sel('depoTipi')] || 'palet'}`, my); break;
      case 'yukK': v = Math.pow(g('d.yuk') / 1000, libVal('S.konvYukUs', my)); break;
      case 'sprKat': v = Math.max(libVal('C.sprMin', my), Math.ceil((g(p('kat')) * libVal(`G.kat.${AILE[sel('depoTipi')] || 'palet'}`, my)) / libVal('C.sprAra', my) - 1e-9)); break;
      case 'sprIklim': v = sel('sicaklik') === 'donuk' ? libVal('S.sprDonuk', my) : 1; break;
      case 'celIklim': v = sel('sicaklik') === 'donuk' ? libVal('S.celikDonuk', my) : 1; break;
      case 'sureK': v = g(p('projeSure')) / libVal('S.sureRef', my); break;
      case 'lift': {
        const A = g(p('koridor'));
        if (sel('depoTipi') === 'shuttle') v = Math.max(A, isN(P.hareket) && P.hareket > 0 ? Math.ceil(P.hareket / libVal('C.qLift', my) - 1e-9) : 0);
        else v = S.satir['MK-01'].on && isN(P.crane) && P.crane > 0 && P.crane < A ? 1 : 0;
        break;
      }
      case 'mekik': {
        const A = g(p('koridor'));
        v = sel('depoTipi') === 'shuttle' ? Math.max(A, isN(P.hareket) && P.hareket > 0 ? Math.ceil(P.hareket / libVal('C.qShuttle', my) - 1e-9) : 0) : A;
        break;
      }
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
    // Eksi birim fiyat geçersizdir (kesinti kalemi FN-09 hariç; onun işareti aşağıda zorlanır)
    const bfNeg = isN(st.bf) && st.bf < 0 && !r.kesinti;
    const row = { kod: r.k, grup: r.g, r, aktif: !!st.on, birim: r.b2 ? r.b2(st.x) : r.b, pb: r.oran ? '%' : st.pb, bf: bfNeg ? null : st.bf, kaynak: st.kay, tarih: st.tar, dr: st.dr, not: st.not, gercek: st.gr, kabul: new Set(), negatif: bfNeg };
    const libId = r.libF ? r.libF(sel) : r.lib;
    // Kullanıcı fiyatı yoksa kütüphane fiyatı
    if (!isN(row.bf) && libId) {
      const k = libFiyat(libId);
      if (k) { row.bf = k.guncel; row.pb = r.oran ? '%' : (k.pb || st.pb); row.kaynak = k.kaynak; row.tarih = k.ay; row.dr = k.durum; row.lib = k; row.kabul.add(libId); }
    }
    // Kesinti kalemi: oranın işareti ne girilirse girilsin bir kez düşülür
    if (r.kesinti && isN(row.bf)) row.bf = -Math.abs(row.bf);
    if (!r.oran) { const m = miktar(r); row.miktar = m.v; row.eksikGirdi = [...m.eksik]; row.elle = m.elle; m.kabul.forEach((k) => row.kabul.add(k)); row.turetilen = m.turetilen; row.xDeger = m.xv; if (m.negatif) row.negatif = true; }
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
    if (row.r.cf) { const [g] = resolver(cfCtx, S.satir[row.kod], row.kod); cf = row.r.cf(g); }
    // Referans fiyatın proje koşuluna uyarlanması (yükseklik, yük, sıcaklık); kullanıcının kendi teklifine uygulanmaz
    if (row.r.cfLib && row.lib) { const [g] = resolver(cfCtx, S.satir[row.kod], row.kod); cf *= row.r.cfLib(g); }
    cfCtx.kabul.forEach((k) => row.kabul.add(k)); cfCtx.turetilen.forEach((k) => row.turetilen?.add(k));
    const { durum, neden } = durumHesap(row, isN(row.miktar), cfCtx.eksik);
    row.durum = durum; row.neden = neden; row.eksikGirdi = [...(row.eksikGirdi || []), ...cfCtx.eksik];
    row.bfEur = isN(row.bf) ? toEur(row.bf, row.pb) : null;
    row.cf = row.r.cf || (row.r.cfLib && row.lib) ? cf : null;
    row.bolge = BK.aktif && UCRET.has(row.kod) && row.pb === 'TL' ? BK.k : null;
    row.tutar = durum !== E && durum !== KD ? row.miktar * row.bfEur * (isN(cf) ? cf : 1) * (row.bolge ?? 1) : null;
    if (anaEksik.length && row.aktif) { row.durum = E; row.neden = ['ana']; row.tutar = null; }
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
    let cfO = 1;
    if (row.r.cfLib && row.lib && durum !== E && durum !== KD) { const c0 = { eksik: [], kabul: new Set(), turetilen: new Set() }; const [g] = resolver(c0, S.satir[row.kod], row.kod); cfO = row.r.cfLib(g); c0.kabul.forEach((k) => row.kabul.add(k)); if (!isN(cfO)) cfO = 1; row.cf = cfO; }
    row.tutar = durum !== E && durum !== KD ? (row.miktar * row.bf * cfO) / 100 : null;
    if (anaEksik.length && row.aktif) { row.durum = E; row.neden = ['ana']; row.tutar = null; }
  }

  const gruplar = GRUPLAR.map(([kod, ad, en]) => {
    const r = satirlar.filter((x) => x.grup === kod && x.aktif);
    const v = r.filter((x) => isN(x.tutar));
    return { kod, ad, en, tutar: sumOf(v.map((x) => x.tutar)), aktif: r.length, verili: v.length, eksik: r.length - v.length };
  });

  const aktif = satirlar.filter((x) => x.aktif);
  const verili = aktif.filter((x) => isN(x.tutar));
  const maliyet = sumOf(verili.map((x) => x.tutar));
  const KAR_UST = LIB ? KABUL_MAP['U.karUst'].deger : 100, KDV_UST = LIB ? KABUL_MAP['U.kdvUst'].deger : 100;
  const karOk = isN(S.kar) && S.kar <= KAR_UST, kdvOk = isN(S.kdv) && S.kdv >= 0 && S.kdv <= KDV_UST;
  const kar = karOk ? (maliyet * S.kar) / 100 : null;
  const teklif = maliyet + (kar || 0);
  const kdv = kdvOk ? (teklif * S.kdv) / 100 : null;
  const teklifKdv = teklif + (kdv || 0);
  // Yönetim rezervi maliyete ve teklife girmez; proje bütçesinde ayrı gösterilir
  const rezOran = isN(S.rezerv) ? S.rezerv : LIB ? KABUL_MAP['N.rezerv'].deger : null;
  const rezOk = isN(rezOran) && rezOran >= 0 && rezOran <= KAR_UST;
  function butce() {
    const kat = BUTCE.map(([id, tr, en, atr, aen]) => {
      const rs = satirlar.filter((x) => x.aktif && butceKat(x.r) === id);
      const tutar = sumOf(rs.filter((x) => isN(x.tutar)).map((x) => x.tutar));
      return { id, tr, en, atr, aen, kodlar: rs.map((x) => x.kod), tutar, pay: maliyet > 0 ? tutar / maliyet : null };
    });
    const risk = kat.find((k) => k.id === 'risk').tutar, rezerv = rezOk ? (maliyet * rezOran) / 100 : null;
    return { kat, ongorulen: maliyet - risk, risk, temel: maliyet, rezervOran: rezOk ? rezOran : null, rezervRef: !isN(S.rezerv) && rezOk, rezerv, butce: maliyet + (rezerv || 0) };
  }
  const cev = (v) => ({ eur: v, tl: eurTl && isN(v) ? v * eurTl : null, usd: eurTl && usdTl && isN(v) ? (v * eurTl) / usdTl : null });
  const durumSay = (d) => verili.filter((x) => x.durum === d).length;
  const durumTutar = (d) => sumOf(verili.filter((x) => x.durum === d).map((x) => x.tutar));

  const tabanM2 = isN(P.L) && isN(P.W) ? P.L * P.W : null;
  const gst = (v, n) => (verili.length && isN(n) && n > 0 ? v / n : null);

  const kalib = satirlar.filter((x) => isN(x.gercek)).map((x) => ({ kod: x.kod, r: x.r, model: x.tutar, gercek: x.gercek, fark: isN(x.tutar) ? x.tutar - x.gercek : null, oran: isN(x.tutar) && x.gercek ? (x.tutar - x.gercek) / x.gercek : null }));

  // Tutarlılık uyarıları: hesabı değiştirmez, girdinin gerçekçiliğini sorgular
  function uyarilar() {
    const u = [], ek = (kod, tr, c) => u.push({ kod, tr, en: duz(c), c });
    const f = (v, d = 0) => (isN(v) ? v.toLocaleString('tr-TR', { maximumFractionDigits: d }) : '—');
    const fe = (v, d = 0) => (isN(v) ? new Sayi(v.toLocaleString('en-GB', { maximumFractionDigits: d })) : '—');
    for (const [k, tr, en] of PROJE) { const v = PU[k]; if (isN(v) && (v < 0 || (v === 0 && !SIFIR_OLUR.has(k)))) ek('girdi', `${tr}: ${f(v, 2)} geçersiz, boş sayıldı.`, Ce`${en}: ${fe(v, 2)} is invalid and treated as blank.`); }
    const uz = kapsamUyumsuz(S);
    if (uz.length) ek('kapsam', `Seçilen depo tipinde beklenmeyen ${uz.length} kalem hesapta: ${uz.join(', ')}. İşi kimin üstlendiğini doğrulayın.`, Ce`${uz.length} items not expected for this warehouse type are still included: ${uz.join(', ')}. Confirm who is responsible for them.`);
    if (isN(P.crane) && P.crane > 0 && isN(P.koridor) && P.koridor > 0 && S.satir['MK-01'].on && P.crane !== P.koridor) ek('crane', P.crane > P.koridor ? `${f(P.koridor)} koridora ${f(P.crane)} makine girildi. Her koridorda bir makine çalışıyorsa fazlası yedek ya da yanlış girdidir.` : `${f(P.koridor)} koridora ${f(P.crane)} makine girildi. Koridor değiştiren makine ve transfer aracı (MK-05) gerekir.`, P.crane > P.koridor ? Ce`${fe(P.crane)} machines entered for ${fe(P.koridor)} aisles. With one machine per aisle, the extra one is a spare or an input error.` : Ce`${fe(P.crane)} machines entered for ${fe(P.koridor)} aisles. Aisle-changing machines and transfer cars (MK-05) are needed.`);
    if (isN(S.kar) && S.kar < 0) ek('kar', `Kâr oranı eksi (%${f(S.kar, 2)}): teklif, maliyetin ${f((maliyet * -S.kar) / 100)} € altında. Bilerek zararına teklif değilse oranı düzeltin.`, Ce`The margin is negative (${fe(S.kar, 2)}%): the bid is €${fe((maliyet * -S.kar) / 100)} below cost. Correct the rate unless you intend to bid at a loss.`);
    if (isN(S.kdv) && S.kdv < 0) ek('kdv', `KDV oranı eksi olamaz (%${f(S.kdv, 2)}).`, Ce`The VAT rate cannot be negative (${fe(S.kdv, 2)}%).`);
    if (isN(S.kar) && S.kar > KAR_UST) ek('kar', `Kâr oranı %${f(S.kar, 2)} olağan üst sınırın (%${f(KAR_UST)}) üstünde; yazım hatası sayıldı, teklife katılmadı.`, Ce`A ${fe(S.kar, 2)}% markup is above the usual limit (${fe(KAR_UST)}%); treated as a typo and left out of the bid.`);
    if (isN(S.kdv) && S.kdv > KDV_UST) ek('kdv', `KDV oranı %${f(S.kdv, 2)} olağan üst sınırın (%${f(KDV_UST)}) üstünde; teklife katılmadı.`, Ce`A ${fe(S.kdv, 2)}% VAT rate is above the usual limit (${fe(KDV_UST)}%); left out of the bid.`);
    if (isN(S.rezerv) && !rezOk) ek('rezerv', `Yönetim rezervi oranı %${f(S.rezerv, 2)}, 0 ile ${f(KAR_UST)} arasında olmalı; bütçeye katılmadı.`, Ce`The management reserve rate of ${fe(S.rezerv, 2)}% must be between 0 and ${fe(KAR_UST)}; left out of the budget.`);
    const neg = satirlar.filter((x) => x.negatif).map((x) => x.kod);
    if (neg.length) ek('negatif', `Eksi miktar ya da birim fiyat geçersiz, boş sayıldı: ${neg.join(', ')}. İndirim için FN-09 ya da kâr oranını kullanın.`, Ce`Negative quantities or unit prices are invalid and treated as blank: ${neg.join(', ')}. Use FN-09 or the margin for discounts.`);
    if (KR.tarih && Date.parse(KR.tarih) > Date.now() + 864e5) ek('kur', `Kur tarihi (${KR.tarih}) ileri bir tarih; yayımlanmış bir kur girin.`, Ce`The FX date (${KR.tarih}) is in the future; enter a published rate.`);
    if (!LIB) return u;
    if (Y) {
      if (Y.aralik) {
        const ar = `${f(Y.A)} koridor × ${Y.d === 2 ? 'çift' : 'tek'} derinlikli × ${f(Y.kat)} kat ve ${f(Y.L, 1)} m boyla yaklaşık ${f(Y.aralik.std)} standart (1000×1200) ile ${f(Y.aralik.eur)} Euro (800×1200) palet sığar`;
        const are = Ce`${fe(Y.A)} aisles × ${Y.d === 2 ? 'double-deep' : 'single-deep'} × ${fe(Y.kat)} levels at ${fe(Y.L, 1)} m length hold about ${fe(Y.aralik.std)} standard (1000×1200) to ${fe(Y.aralik.eur)} Euro (800×1200) pallets`;
        if (P.palet > Y.aralik.eur) ek('yerlesim', `${ar}; girilen kapasite ${f(P.palet)} Euro paletle bile sığmaz. Kapasiteyi ya da yerleşimi kontrol edin.`, Ce`${are}; the capacity entered, ${fe(P.palet)}, does not fit even with Euro pallets. Check the capacity or the layout.`);
        else if (P.palet < Y.aralik.std * 0.9) ek('yerlesimAz', `${ar}; girilen kapasite ${f(P.palet)} standart paletle bile %${f((1 - P.palet / Y.aralik.std) * 100)} az. Kapasiteyi, kat sayısını ya da boyu kontrol edin.`, Ce`${are}; the capacity entered, ${fe(P.palet)}, is ${fe((1 - P.palet / Y.aralik.std) * 100)}% lower even with standard pallets. Check the capacity, the level count or the length.`);
      } else {
        if (Y.d && P.palet > Y.kapasite) ek('yerlesim', `Girilen ${f(Y.A)} koridor × ${Y.d === 2 ? 'çift' : 'tek'} derinlikli × ${f(Y.kat)} kat ve ${f(Y.L, 1)} m boyla yaklaşık ${f(Y.kapasite)} kullanılabilir konum çıkıyor; girilen kapasite ${f(P.palet)}. Kapasiteyi ya da yerleşimi kontrol edin.`, Ce`${fe(Y.A)} aisles × ${Y.d === 2 ? 'double-deep' : 'single-deep'} × ${fe(Y.kat)} levels at ${fe(Y.L, 1)} m length give about ${fe(Y.kapasite)} usable positions; the capacity entered is ${fe(P.palet)}. Check the capacity or the layout.`);
        else if (Y.d && P.palet < Y.kapasite * 0.9) ek('yerlesimAz', `Girilen ${f(Y.A)} koridor × ${Y.d === 2 ? 'çift' : 'tek'} derinlikli × ${f(Y.kat)} kat ve ${f(Y.L, 1)} m boyla yaklaşık ${f(Y.kapasite)} kullanılabilir konum çıkıyor; girilen kapasite ${f(P.palet)} bundan %${f((1 - P.palet / Y.kapasite) * 100)} az. Kapasiteyi, kat sayısını ya da boyu kontrol edin.`, Ce`${fe(Y.A)} aisles × ${Y.d === 2 ? 'double-deep' : 'single-deep'} × ${fe(Y.kat)} levels at ${fe(Y.L, 1)} m length give about ${fe(Y.kapasite)} usable positions; the capacity entered, ${fe(P.palet)}, is ${fe((1 - P.palet / Y.kapasite) * 100)}% lower. Check the capacity, the level count or the length.`);
      }
      if (Y.Wgerek && Y.Wgir && Math.abs(Y.Wgir - Y.Wgerek) > KABUL_MAP['G.enTol'].deger * Y.Wgerek) ek('en', `Raf ve koridor enlerinden bina eni ${f(Y.Wgerek, 1)} m (${f(Y.A)} koridor × ${f(Y.kor, 2)} m + ${Y.d === 2 ? 'çift' : 'tek'} derinlikli raflar); girilen en ${f(Y.Wgir, 1)} m. Hesapta ${f(Y.Wgerek, 1)} m kullanıldı.`, Ce`From rack and aisle widths the building is ${fe(Y.Wgerek, 1)} m wide (${fe(Y.A)} aisles × ${fe(Y.kor, 2)} m + ${Y.d === 2 ? 'double-deep' : 'single-deep'} racks); the width entered is ${fe(Y.Wgir, 1)} m. The calculation uses ${fe(Y.Wgerek, 1)} m.`);
      if (Y.kat > Y.katMax) ek('kat', `${f(Y.kat)} kat ${f(P.H)} m saçağa sığmaz; bu depo tipinde kat aralığı yaklaşık ${f(Y.katAra, 2)} m, en çok ${f(Y.katMax)} kat.`, Ce`${fe(Y.kat)} levels do not fit a ${fe(P.H)} m eaves height; with about ${fe(Y.katAra, 2)} m per level this type allows at most ${fe(Y.katMax)}.`);
      if (Y.tonajBek && Math.abs(P.tonaj / Y.tonajBek - 1) > 0.35) ek('tonajKontrol', `Girilen tonaj (${f(P.tonaj)} t) bu konum sayısı ve yükseklik için olağan değerden (yaklaşık ${f(Y.tonajBek)} t) %${f(Math.abs(P.tonaj / Y.tonajBek - 1) * 100)} ${P.tonaj > Y.tonajBek ? 'yüksek' : 'düşük'}. Statik hesabı kontrol edin.`, Ce`The tonnage entered (${fe(P.tonaj)} t) is ${fe(Math.abs(P.tonaj / Y.tonajBek - 1) * 100)}% ${P.tonaj > Y.tonajBek ? 'above' : 'below'} the usual value for these positions and height (about ${fe(Y.tonajBek)} t). Check the structural design.`);
      if (Y.ayakBek && Math.abs(P.ayak / Y.ayakBek - 1) > 0.35) ek('ayakKontrol', `Girilen ayak sayısı (${f(P.ayak)}) koridor, derinlik ve boydan beklenen değerden (yaklaşık ${f(Y.ayakBek)}) çok farklı.`, Ce`The number of uprights entered (${fe(P.ayak)}) differs a lot from the value expected from aisles, depth and length (about ${fe(Y.ayakBek)}).`);
      if (P.H > Y.Hmax) ek('yukseklik', `Saçak ${f(P.H)} m bu depo tipinin olağan sınırının (${f(Y.Hmax)} m) üstünde; makine ve raf teklifini üreticiden alın.`, Ce`Eaves of ${fe(P.H)} m exceed the usual limit for this type (${fe(Y.Hmax)} m); get machine and racking quotes from the manufacturer.`);
      if (Y.hareket && Y.hareketKap && Y.hareketKap < Y.hareket) ek('hareket', `${f(Y.A)} koridorun saatlik kapasitesi yaklaşık ${f(Y.hareketKap)} hareket; istenen ${f(Y.hareket)} hareket için en az ${f(Math.ceil(Y.hareket / Y.q))} koridor gerekir.`, Ce`${fe(Y.A)} aisles handle about ${fe(Y.hareketKap)} moves/h; ${fe(Y.hareket)} moves/h need at least ${fe(Math.ceil(Y.hareket / Y.q))} aisles.`);
    }
    if (sel('sicaklik') && sel('sicaklik') !== 'ortam' && !S.satir['RC-09'].on) ek('sicaklik', 'Soğuk ya da dondurucu depo seçildi ama iklimlendirme (RC-09) kapsam dışı. Soğutmayı kimin yaptığını doğrulayın.', 'A chilled or frozen store is selected but climate control (RC-09) is out of scope. Confirm who provides refrigeration.');
    // Paket çapraz kontrolü: grup toplamı denetimin parametrik formülünden çok saparsa
    if (isN(P.koridor) && isN(tabanM2)) {
      const A = P.koridor, gt = (k) => gruplar.find((x) => x.kod === k);
      const formul = { YZ: 180000 + A * 25000, TD: 45000 + 30000 * A, MH: 180000 + 18 * (P.tonaj || 0) + 18000 * A };
      const sap = KABUL_MAP['U.capraz'].deger;
      for (const [k, v] of Object.entries(formul)) {
        const G = gt(k); if (!G || !G.aktif || G.eksik || !(G.tutar > 0)) continue;
        const o = G.tutar / v - 1;
        if (Math.abs(o) > sap) ek('capraz', `${k} grubu (${f(G.tutar)} €) parametrik kontrol değerinden (${f(v)} €) %${f(Math.abs(o) * 100)} ${o > 0 ? 'yüksek' : 'düşük'}. Kapsamı ve adetleri kontrol edin.`, Ce`Group ${k} (€${fe(G.tutar)}) is ${fe(Math.abs(o) * 100)}% ${o > 0 ? 'above' : 'below'} the parametric check value (€${fe(v)}). Check scope and quantities.`);
      }
    }
    const kv = (id) => KABUL_MAP[id]?.deger;
    if (isN(P.tonaj) && P.tonaj > 0 && isN(P.koridor) && P.koridor > 0 && AILE[sel('depoTipi')] === 'palet') {
      const tk = P.tonaj / P.koridor;
      if (tk > kv('U.korTonUst')) ek('korTon', `Koridor başına ${f(tk)} t çok yüksek: vinç sayısı az, çelik montaj süresi uzun çıkar.`, Ce`${fe(tk)} t per aisle is very high: few cranes and a long steel erection duration.`);
    }
    if (isN(P.tonaj) && P.tonaj > 0 && isN(P.palet) && P.palet > 0 && AILE[sel('depoTipi')] === 'palet') {
      const pt = P.palet / P.tonaj;
      if (pt < 4 || pt > 20) ek('palTon', `Ton başına ${f(pt, 1)} palet pozisyonu olağan aralığın (4–20) dışında; tonaj ya da palet sayısını kontrol edin.`, Ce`${fe(pt, 1)} pallet positions per tonne is outside the usual range (4–20); check tonnage or pallet count.`);
    }
    const ctx = { eksik: [], kabul: new Set(), turetilen: new Set() };
    const [g] = resolver(ctx, null);
    const vinc = g('d.vinc'), pik = g('d.pikKisi'), sure = g(p('sure'));
    if (isN(pik) && isN(vinc) && vinc > 0 && pik / vinc > kv('U.pikVinc')) ek('pikVinc', `Vinç başına ${f(pik / vinc)} kişi: ${f(vinc)} kule vinç bu ekibi taşıyamaz. Süreyi uzatın ya da vinç sayısını artırın.`, Ce`${fe(pik / vinc)} people per crane: ${fe(vinc)} tower cranes cannot serve this crew. Extend the duration or add cranes.`);
    if (isN(P.sure) && P.sure > 0) {
      const pr = sel('vardiyaProfil');
      const ag = g('d.adamGun');
      if (pr && isN(ag) && isN(vinc)) {
        const gp = 1 + kv('F.gecePay'), pp = 1 + kv('F.pazarPay');
        const pay = pr === 'cift' ? 1 : pr === 'pazar' ? 1 / gp : 1 / (gp * pp);
        const ger = ag / (vinc * kv('F.kapasite') * pay);
        if (P.sure < ger * 0.8) ek('sure', `Girilen ${f(P.sure)} ay, ${f(vinc)} vinçle gereken yaklaşık ${f(ger)} aydan kısa. Vinç kapasitesi yetmez; pik kişi sayısı gerçekçi değil.`, Ce`The ${fe(P.sure)} months entered is shorter than the ~${fe(ger)} months ${fe(vinc)} cranes need. Crane capacity is insufficient; the peak headcount is unrealistic.`);
      }
    }
    if (isN(sure) && sure > 30) ek('sure', `Çelik montaj süresi ${f(sure)} ay: vinç sayısını artırmayı ya da çift vardiyayı değerlendirin.`, Ce`Steel erection duration of ${fe(sure)} months: consider more cranes or double shifts.`);
    if (isN(P.ss) && P.ss >= 0.5 && ['bes', 'yok'].includes(sel('deprem'))) ek('ss', `Ss = ${f(P.ss, 2)} g yüksek deprem bölgesi; seçilen deprem modül aralığı seyrek kalabilir. Statik projeyi kontrol edin.`, Ce`Ss = ${fe(P.ss, 2)} g is a high seismic zone; the selected module spacing may be too sparse. Check the structural design.`);
    if (KR.tarih) { const gun = (Date.now() - Date.parse(KR.tarih)) / 864e5; if (gun > 30) ek('kur', `Kur ${f(gun)} gün önceye ait; güncel kuru girin.`, Ce`The FX rate is ${fe(gun)} days old; enter a current rate.`); }
    return u;
  }

  // Düşük / baz / yüksek bant: varsayım fiyatlı kalem grup kartıyla, kaynaklı ±%12, doğrulanmış ±%5; yüzde kalemleri matrahıyla birlikte oynar.
  // Sınıf, hesaplanan bandın AACE 56R-08 (bina ve genel inşaat) aralıklarından hangisine sığdığına göre verilir.
  function bant() {
    if (!verili.length) return null;
    const kv = (id) => KABUL_MAP[id]?.deger;
    let lo = 0, hi = 0, baz = 0;
    const gk = {}; // grup başına bant genişliği ve tutar (yalnız varsayım fiyatlı kalemler)
    for (const x of verili) {
      if (x.r.oran) continue;
      const g = x.r.disGrup || x.grup;
      const [a, b] = x.durum === D ? [1 - kv('B.D'), 1 + kv('B.D')] : x.durum === K ? [1 - kv('B.K'), 1 + kv('B.K')] : [kv(`B.${g}.alt`) ?? 0.8, kv(`B.${g}.ust`) ?? 1.3];
      lo += x.tutar * a; hi += x.tutar * b; baz += x.tutar;
      if (x.durum === KB) { const o = (gk[g] ||= { g, tutar: 0, gen: 0 }); o.tutar += x.tutar; o.gen += x.tutar * (b - a); }
    }
    const oranli = sumOf(verili.filter((x) => x.r.oran).map((x) => x.tutar));
    const k = baz ? [lo / baz, hi / baz] : [1, 1];
    const dusuk = lo + oranli * k[0], yuksek = hi + oranli * k[1];
    const kb = sumOf(verili.filter((x) => x.durum === KB).map((x) => x.tutar)) / (maliyet || 1);
    const ARALIK = { 5: [-30, -20, 30, 50], 4: [-20, -10, 20, 30], 3: [-15, -5, 10, 20], 2: [-10, -5, 5, 15] };
    const alt = maliyet ? (dusuk / maliyet - 1) * 100 : 0, ust = maliyet ? (yuksek / maliyet - 1) * 100 : 0;
    const sinif = [2, 3, 4].find((c) => alt >= ARALIK[c][0] - 1e-9 && ust <= ARALIK[c][3] + 1e-9) ?? 5;
    // Bandı en çok genişleten varsayım fiyatlı gruplar: teklif önce bunlara alınmalı
    const etken = Object.values(gk).sort((a2, b2) => b2.gen - a2.gen).slice(0, 2).map((o) => ({ g: o.g, pay: o.tutar / (maliyet || 1) }));
    return { dusuk, yuksek, alt, ust, sinif, varsayimPay: kb, aralik: ARALIK[sinif], etken };
  }
  // Sağ paneldeki maliyet kırılımı: her satır kalem kodlarının toplamı, miktar sürücüsü ve ortalama birim fiyatla
  function kirilim() {
    const ctx = { eksik: [], kabul: new Set(), turetilen: new Set() };
    const [g] = resolver(ctx, null);
    const sv = (k) => { const v = g(k); return isN(v) && v > 0 ? v : null; };
    const gr = (k) => KALEMLER.filter((r) => r.g === k).map((r) => r.k);
    const rq = (k) => { const x = satirlar.find((y) => y.kod === k); return x?.aktif && isN(x.miktar) ? x.miktar : null; };
    const fnK = (id) => KALEMLER.filter((r) => r.g === 'FN' && butceKat(r) === id).map((r) => r.k);
    const matrah = sumOf(verili.filter((x) => !x.r.oran && x.grup !== 'TS').map((x) => x.tutar)) || null;
    const L = [
      ['celik', 'Çelik malzeme (raf ve taşıyıcı)', 'Steel material (racking and structure)', gr('ST'), P.tonaj, 'ton'],
      ['montaj', 'Çelik montaj işçiliği (yevmiye, SGK, vergi)', 'Steel erection labour (wages, social security, tax)', gr('MO'), sv('d.adamGun'), 'kişi-gün'],
      ['vinc', 'Kule vinç ve saha ekipmanı', 'Tower cranes and site equipment', gr('VE'), sv('d.vincAy'), 'vinç-ay'],
      ['lojistik', 'Nakliye ve lojistik', 'Freight and logistics', gr('LG'), P.tonaj, 'ton'],
      ['temel', 'Temel ve saha altyapısı', 'Foundation and site works', gr('SA'), tabanM2, 'm²'],
      ['kabuk', 'Kapı ve yükleme rampaları', 'Doors and loading docks', gr('RC'), null, ''],
      ['srm', 'İstif makinesi (SRM)', 'Stacker cranes (SRM)', ['MK-01'], rq('MK-01'), 'adet'],
      ['mekik', 'Mekik / mini-load makinesi', 'Shuttle / mini-load machines', ['MK-09'], rq('MK-09'), 'adet'],
      ['ray', 'Ray ve busbar', 'Rails and busbar', ['MK-02', 'MK-02.1', 'MK-03'], sv('d.korUzun'), 'm'],
      ['konveyor', 'Konveyör, transfer, P&D, kontur, bakım alanı', 'Conveyors, transfer, P&D, profile check, maintenance area', ['MK-04', 'MK-05', 'MK-06', 'MK-07', 'MK-08'], P.koridor, 'koridor'],
      ['elektrik', 'Elektrik ve makine ön hazırlığı', 'Electrical and machine preparation', gr('EL'), P.koridor, 'koridor'],
      ['yazilim', 'Yazılım ve kontrol (WMS, WCS, PLC)', 'Software and controls (WMS, WCS, PLC)', gr('YZ'), P.koridor, 'koridor'],
      ['test', 'Test, devreye alma, teslim', 'Testing, commissioning, handover', gr('TD'), P.koridor, 'koridor'],
      ['muh', 'Mühendislik ve proje yönetimi', 'Engineering and project management', gr('MH').filter((k) => k !== 'MH-07'), sv(p('projeSure')), 'ay'],
      ['merkez', ROW['MH-07'].ad, ROW['MH-07'].en, ['MH-07'], matrah, '€'],
      ['santiye', 'Şantiye giderleri', 'Site overheads', gr('SG'), sv(p('sure')), 'ay'],
      ['finans', 'Teminat, sigorta, finansman, damga vergisi', 'Guarantees, insurance, financing, stamp duty', fnK('finansal'), matrah, '€'],
      ['garanti', ROW['FN-05'].ad, ROW['FN-05'].en, ['FN-05'], matrah, '€'],
      ['kesinti', ROW['FN-09'].ad, ROW['FN-09'].en, ['FN-09'], rq('FN-09'), '€'],
      ...RISK_KOD.map((k) => [k, ROW[k].ad, ROW[k].en, [k], matrah, '€']),
      ['ts', 'Teslim sonrası', 'After handover', gr('TS'), null, ''],
    ];
    // Kapsam dışı işler tek tek, en altta; açılıp kapatılabilsin diye kapalı olanlar da listede kalır
    for (const r of KALEMLER.filter((x) => x.g === 'KD')) L.push([r.k, r.ad, r.en, [r.k], rq(r.k), ROW[r.k].b === 'paket' ? '' : ROW[r.k].b, 1]);
    // Satırlar bütçe kategorisine göre dizilir; kapsam dışı işler en altta kalır
    const KSIRA = { dogrudan: 0, surec: 1, kalite: 2, finansal: 3, risk: 4, dis: 5 };
    return L.map(([id, tr, en, kodlar, mk, birim, dis]) => {
      const hepsi = satirlar.filter((x) => kodlar.includes(x.kod));
      if (!hepsi.length) return null;
      const rs = hepsi.filter((x) => x.aktif);
      if (!rs.length && !dis && id !== 'ts' && id !== 'merkez' && !kodlar.some((k) => beklenen(P.depoTipi, k))) return null;
      if (!rs.length) return { id, kat: butceKat(hepsi[0].r), tr, en, kodlar: hepsi.map((x) => x.kod), grup: hepsi[0].grup, aktif: false, dis: !!dis, miktar: null, birim, birimFiyat: null, tutar: null, eksik: 0 };
      const v = rs.filter((x) => isN(x.tutar)), t = sumOf(v.map((x) => x.tutar));
      const m = isN(mk) && mk > 0 ? mk : null;
      return { id, kat: butceKat(hepsi[0].r), tr, en, kodlar: hepsi.map((x) => x.kod), grup: rs[0].grup, aktif: true, dis: !!dis, miktar: m, birim, birimFiyat: m && v.length ? (birim === '€' ? (t / m) * 100 : t / m) : null, tutar: v.length ? t : null, eksik: rs.length - v.length };
    }).filter(Boolean).sort((a, b) => KSIRA[a.kat] - KSIRA[b.kat]);
  }
  // Kesin teklif kilidi: eksik kalem, eksik kur ya da depo tipinin kritik paketi fiyatsızsa sonuç kısmi sayılır
  const KRITIK = { palet: ['ST-01', 'MO-01', 'MK-01'], konv: ['ST-01', 'MO-01'], shuttle: ['ST-01', 'MK-09', 'MK-05'], kutu: ['ST-01', 'MK-09'] };
  function kilit() {
    const n = [];
    const ak = satirlar.filter((x) => x.aktif);
    if (anaEksik.length) return { kesin: false, neden: ['ana'], kritik: [] };
    if (!verili.length) n.push('hesap');
    if (!eurTl && ak.some((x) => x.pb === 'TL' || x.pb === 'USD')) n.push('kur');
    const kr = (KRITIK[AILE[sel('depoTipi')]] || []).filter((k) => { const x = satirlar.find((y) => y.kod === k); return x.aktif && !isN(x.tutar); });
    if (kr.length) n.push('kritik');
    if (ak.some((x) => !isN(x.tutar))) n.push('eksik');
    return { kesin: !n.length, neden: n, kritik: kr };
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
    turetilen: { depHat: turet('depHat', ctx0), depModul: turet('depModul', ctx0), adamGun: dcache.adamGun?.v ?? turet('adamGun', ctx0), pikKisi: turet('pikKisi', ctx0), sure: pOk('sure') ? P.sure : LIB ? turet('sureT', ctx0) : null, sureTuretildi: !pOk('sure') && LIB, projeSure: pOk('projeSure') ? P.projeSure : LIB ? turet('projeSureT', ctx0) : null, vardiya: pOk('vardiya') ? P.vardiya : LIB ? turet('vardiyaT', ctx0) : null, vinc: turet('vinc', ctx0), crane: pOk('crane') ? P.crane : LIB ? turet('craneT', ctx0) : null, craneTuretildi: !pOk('crane') && LIB, ray: turet('ray', ctx0), vincAy: turet('vincAy', ctx0), arac: turet('arac', ctx0), delik: turet('delik', ctx0), kisi: turet('kisi', ctx0) },
    senaryo: { kule, mobil, fark: isN(kule) && isN(mobil) ? mobil - kule : null },
    kur: { eurTl, usdTl, tamam: kurTamam },
    kalib,
    uyarilar: uyarilar(),
    hesaplanmadi: !verili.length,
    anaEksik,
    marj: kar !== null && teklif > 0 ? kar / teklif : null,
    bant: bant(),
    kirilim: kirilim(),
    butce: butce(),
    kilit: kilit(),
    yerlesim: Y,
    turetilenProje: turP,
    paletAralik,
    referans: [...refP],
    bolge: { ...BK, kalem: satirlar.filter((x) => isN(x.bolge)).map((x) => x.kod), fark: sumOf(satirlar.filter((x) => isN(x.bolge) && isN(x.tutar)).map((x) => x.tutar - x.tutar / x.bolge)) },
  };
}

// ------------------------------------------------------------------ Finansal görünüm
// Toplamın para birimine göre dağılımı ve proje süresince fiyatların nasıl kayacağı. Harcama proje süresine eşit yayılır;
// her ayın tutarı ayın ortasındaki fiyat ve kurla bulunur. TL kalemler TL enflasyonuyla artar, avroya çevrilirken kurun
// artışı kadar azalır; avro ve dolar kalemleri kendi enflasyonlarıyla, dolar kalemleri ayrıca dolar/avro değişimiyle oynar.
// o = { tufe, kur, eurEnf, usdEnf, usdEur } yıllık yüzde; ay = proje süresi (ay)
export function finansal(R, o = {}) {
  if (!R || R.hesaplanmadi || !R.satirlar) return null;
  const ay = isN(o.ay) && o.ay > 0 ? Math.round(o.ay) : isN(R.turetilen?.projeSure) ? Math.round(R.turetilen.projeSure) : null;
  if (!ay) return null;
  const r = (k, d) => (isN(o[k]) ? o[k] / 100 : d);
  const tufe = r('tufe', null), eurEnf = r('eurEnf', 0.02), usdEnf = r('usdEnf', 0.025), usdEur = r('usdEur', 0);
  if (tufe === null) return null;
  const kur = r('kur', (1 + tufe) / (1 + eurEnf) - 1);
  const ort = (f) => { let s = 0; for (let m = 1; m <= ay; m++) s += f((m - 0.5) / 12); return s / ay; };
  const aktif = R.satirlar.filter((x) => x.aktif && isN(x.tutar));
  const duz = aktif.filter((x) => !x.r.oran), tumu = sumOf(aktif.map((x) => x.tutar)), taban = sumOf(duz.map((x) => x.tutar));
  if (!(taban > 0)) return null;
  const olcek = tumu / taban; // yüzde kalemleri matrahlarıyla birlikte oynar
  const pay = { TL: 0, EUR: 0, USD: 0 };
  for (const x of duz) pay[x.pb in pay ? x.pb : 'EUR'] += x.tutar * olcek;
  const hesap = (tf, kr, ef, uf, ue, sok = 0) => {
    const tlEnf = pay.TL * (ort((t) => (1 + tf) ** t) - 1);
    const tlKur = pay.TL * (ort((t) => (1 + tf) ** t / ((1 + kr) ** t * (1 + sok))) - ort((t) => (1 + tf) ** t));
    const eur = pay.EUR * (ort((t) => (1 + ef) ** t) - 1);
    const usd = pay.USD * (ort((t) => (1 + uf) ** t * (1 + ue) ** t) - 1);
    return { tlEnf, tlKur, tlNet: tlEnf + tlKur, eur, usd, toplam: tlEnf + tlKur + eur + usd };
  };
  const baz = hesap(tufe, kur, eurEnf, usdEnf, usdEur);
  const ppp = (1 + tufe) / (1 + eurEnf) - 1;
  const senaryo = [
    ['ppp', 'Kur, enflasyon farkı kadar artar', 'The rate rises by the inflation gap', hesap(tufe, ppp, eurEnf, usdEnf, usdEur), ppp],
    ['reel+', 'TL reel değer kazanır: kur artışı 10 puan geride', 'TRY gains in real terms: rate rise 10 points behind', hesap(tufe, Math.max(-0.5, ppp - 0.1), eurEnf, usdEnf, usdEur), Math.max(-0.5, ppp - 0.1)],
    ['reel-', 'TL reel değer kaybeder: kur artışı 10 puan önde', 'TRY loses in real terms: rate rise 10 points ahead', hesap(tufe, ppp + 0.1, eurEnf, usdEnf, usdEur), ppp + 0.1],
    ['enf+', 'TL enflasyonu 10 puan yüksek, kur girilen değerde', 'TRY inflation 10 points higher, rate as entered', hesap(tufe + 0.1, kur, eurEnf, usdEnf, usdEur), kur],
    ['sok', 'Kur bugün %10 sıçrar, sonra girilen hızla artar', 'The rate jumps 10% today, then rises as entered', hesap(tufe, kur, eurEnf, usdEnf, usdEur, 0.1), kur],
  ].map(([id, tr, en, h, k]) => ({ id, tr, en, kur: k * 100, ...h }));
  const sat = (k) => R.satirlar.find((x) => x.kod === k);
  const karsilik = ['FN-04', 'FN-08'].map(sat).filter((x) => x?.aktif && isN(x.tutar)).reduce((a, x) => a + x.tutar, 0);
  return { ay, tufe: tufe * 100, kur: kur * 100, eurEnf: eurEnf * 100, usdEnf: usdEnf * 100, usdEur: usdEur * 100, ppp: ppp * 100, toplam: tumu, pay, baz, senaryo, karsilik, kalan: karsilik - baz.toplam };
}
// TÜFE serisinden son yıllık değişim (TCMB tablosundaki yıllık %); yoksa son 12 ayın zincir endeksinden
export function yillikTufe(piyasa) {
  const s = piyasa?.tufe?.seri; if (!Array.isArray(s) || !s.length) return null;
  const son = s.at(-1);
  if (isN(son[3])) return { oran: son[3], ay: son[0] };
  const once = s.at(-13); return once && isN(son[1]) && isN(once[1]) ? { oran: (son[1] / once[1] - 1) * 100, ay: son[0] } : null;
}
