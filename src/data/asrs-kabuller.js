// ASRS hesap motoru: varsayımlar ve kabuller kütüphanesi.
// Kaynak: iki derleme.
//   U = saha maliyet icmali ve günlük puantaj derlemesi (kalibrasyon seti).
//   M = fiziksel oranlı TL/EUR fiyatlandırma modeli.
// Her kayıt: id, grup, ad (TR/EN), değer, birim, para birimi, fiyat ayı, güncelleme endeksi, durum, kaynak hücresi, açıklama.
// Durum: DOĞRULANMIŞ = fatura veya puantaj; KAYNAKLI = piyasa araştırması, teklif, yasal oran; KABUL = mühendislik kabulü.
// Endeks: fiyat ayından son yayımlanan aya kadar otomatik güncelleme. KARMA = %50 TÜFE + %50 brüt asgari ücret (M modelindeki formül).
//   TUFE = TCMB/TÜİK TÜFE; ASGARI = brüt asgari ücret; GENEL = Yİ-ÜFE genel; 24.1 = ana demir-çelik; 28 = makine ve ekipman;
//   28.22 = kaldırma ve taşıma ekipmanları; 19.2 = rafine petrol ürünleri. Endeksi olmayan kayıt (null) güncellenmez.

const U = (h) => `Saha maliyet icmali · ${h}`;
const M = (h) => `Fiyatlandırma modeli · ${h}`;
const D = 'DOĞRULANMIŞ', K = 'KAYNAKLI', KB = 'KABUL';

// [id, grup, ad, en, değer, birim, pb, ay, endeks, durum, kaynak, açıklama]
export const KABULLER = [
  // ---------------------------------------------------------------- Montaj verimi ve ekip yapısı (fiziksel, enflasyondan bağımsız)
  ['F.agTon', 'Montaj verimi', 'Çelik montaj verimi', 'Steel erection productivity', 3.15, 'AG/ton', null, '2026-12', null, D, M("Parametreler (Fiziksel)!B5"), 'Kalibrasyon seti puantajı: 17.302 fiili çelikçi adam-günü ÷ 5.500 ton (5.000 t + 500 t artış) = 3,15 AG/t.'],
  ['F.pay.MO-01', 'Montaj verimi', 'Ekip payı: sıkım tezgahında modül montajı', 'Crew share: module assembly on the jig', 0.28, 'pay', null, '2026-12', null, KB, M("Fiyatlandırma Motoru!C21"), 'Toplam montaj adam-gününün bu ekibe düşen payı.'],
  ['F.pay.MO-02', 'Montaj verimi', 'Ekip payı: modüller arası ara örme', 'Crew share: infill between modules', 0.30, 'pay', null, '2026-12', null, KB, M("Fiyatlandırma Motoru!C22"), 'Deprem modül aralığı çarpanı yalnızca bu ekibe uygulanır.'],
  ['F.pay.MO-03', 'Montaj verimi', 'Ekip payı: cıvata tamamlama ve sıkım', 'Crew share: bolt completion and torquing', 0.20, 'pay', null, '2026-12', null, KB, M("Fiyatlandırma Motoru!C23"), ''],
  ['F.pay.MO-04', 'Montaj verimi', 'Ekip payı: harita kontrolü ve grout dökümü', 'Crew share: survey check and grouting', 0.10, 'pay', null, '2026-12', null, KB, M("Fiyatlandırma Motoru!C24"), ''],
  ['F.pay.MO-05', 'Montaj verimi', 'Ekip payı: ayak toplama tezgahı', 'Crew share: upright assembly jig', 0.12, 'pay', null, '2026-12', null, KB, M("Fiyatlandırma Motoru!C25"), 'Beş ekibin payları toplamı 1,00.'],
  ['F.korTon', 'Montaj verimi', 'Ölçek bazı: koridor başına tonaj', 'Scale base: tonnes per aisle', 900, 'ton/koridor', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B6"), 'Ölçek çarpanı = %70 + %30 × (koridor × 900 ÷ tonaj); oran 0,5–2 aralığında sınırlanır.'],
  ['F.craneKor', 'Montaj verimi', 'Koridor başına stacker crane', 'Stacker cranes per aisle', 1, 'adet/koridor', null, '2026-12', null, KB, 'Motor kabulü', 'Tek derin birim yük AS/RS\'te her koridorda bir stacker crane çalışır. Crane adedi girilmezse koridor sayısı kullanılır; transfer arabalı ya da çift derin sistemlerde adedi girin.'],
  ['F.olcekAlt', 'Montaj verimi', 'Ölçek oranı alt sınırı', 'Scale ratio lower bound', 0.5, '×', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Koridor başına tonaj çok yüksekse (koridor × 900 ÷ tonaj < 0,5) oran 0,5 alınır; verim en fazla %15 iyileşir.'],
  ['F.olcekUst', 'Montaj verimi', 'Ölçek oranı üst sınırı', 'Scale ratio upper bound', 2, '×', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Koridor başına tonaj çok düşükse oran 2 alınır; adam-gün en fazla %30 artar.'],
  ['F.tonAgirlik', 'Montaj verimi', 'Ölçekte tonaj ağırlığı', 'Tonnage weight in scaling', 0.70, 'pay', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B17"), '%70 tonaj, %30 koridor ağırlığı.'],
  ['F.pikOran', 'Montaj verimi', 'Pik / ortalama saha mevcudu', 'Peak / average site headcount', 1.39, '×', null, '2026-12', null, D, U('puantaj'), 'Kalibrasyon seti: pik ayında günlük ortalama 77 kişi ÷ ortalama 55,5 kişi (17.302 AG ÷ 12 ay ÷ 26 gün) = 1,39. Pik = adam-gün ÷ (süre × 26) × 1,39; süre kısalırsa pik artar.'],
  ['F.devir', 'Montaj verimi', 'Personel devir çarpanı', 'Staff turnover factor', 3, '×', null, '2026-12', null, D, M("Parametreler (Fiziksel)!B11"), 'Kalibrasyon seti: 12 aylık montajda projeye girip çıkan 230 kişi ÷ pik 77 kişi = 2,99. Süreyle ölçeklenir: 1 + (3 − 1) × süre ÷ 12, en fazla 4.'],
  ['F.devirUst', 'Montaj verimi', 'Personel devir çarpanı üst sınırı', 'Staff turnover factor cap', 4, '×', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Uzun projelerde devir çarpanı bu değerle sınırlanır.'],
  ['U.korTonAlt', 'Tutarlılık', 'Koridor başına tonaj: alt uyarı sınırı', 'Tonnes per aisle: lower warning bound', 300, 'ton/koridor', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Bunun altında koridor sayısı ya da tonaj hatalı girilmiş olabilir; vinç sayısı gereğinden fazla çıkar.'],
  ['U.korTonUst', 'Tutarlılık', 'Koridor başına tonaj: üst uyarı sınırı', 'Tonnes per aisle: upper warning bound', 1500, 'ton/koridor', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Bunun üstünde vinç sayısı az, montaj süresi uzun çıkar.'],
  ['U.pikVinc', 'Tutarlılık', 'Kule vinç başına en fazla pik kişi', 'Max peak headcount per tower crane', 45, 'kişi/vinç', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Kalibrasyon setinde 77 kişi ÷ 3 vinç ≈ 26 kişi/vinç. 45 üstü sahada kanca darboğazı ve güvenli çalışma alanı sorunu demektir.'],
  ['U.palTon', 'Tutarlılık', 'Ton başına palet pozisyonu aralığı', 'Pallet positions per tonne range', '4–20', 'palet/ton', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Kalibrasyon seti 10 palet/ton. Aralık dışı değerlerde tonaj ya da palet sayısını kontrol edin.'],
  ['F.kapasite', 'Montaj verimi', 'Kule vinç başına aylık montaj kapasitesi (çift vardiya)', 'Monthly erection capacity per tower crane (double shift)', 480, 'AG/vinç-ay', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B16"), 'Modeldeki 1.440 AG/ay ÷ 3 kule vinç. Montaj süresi = adam-gün ÷ (vinç × 480 × vardiya profili payı), en az 3 ay. Yalnız gündüz: ÷ (1 + gece payı) ÷ (1 + Pazar payı); gündüz + Pazar: ÷ (1 + gece payı). Vinç kancası darboğazdır.'],
  ['F.minSure', 'Montaj verimi', 'En kısa montaj süresi', 'Minimum erection duration', 3, 'ay', null, '2026-12', null, KB, M("Fiyatlandırma Motoru!J12"), ''],
  ['F.pazarPay', 'Montaj verimi', 'Pazar fiili çalışma payı', 'Sunday working share', 0.138, 'pay', null, '2026-12', null, D, M("Parametreler (Fiziksel)!B8"), 'Kalibrasyon seti puantajı: 2.388 Pazar adam-günü ÷ 17.302 = 0,138. Pazar ×1,5 yevmiye.'],
  ['F.ekSaat', 'Montaj verimi', 'İlave saatlik mesai payı', 'Additional overtime share', 0.077, 'pay', null, '2026-12', null, D, M("Parametreler (Fiziksel)!B9"), 'Kalibrasyon seti puantajı: 1.331 eşdeğer gün ÷ 17.302 = 0,077 (gece vardiyalı dönemde, günlerin yarısında 1 saat × 1,5).'],
  ['F.isGunu', 'Montaj verimi', 'Aylık iş günü', 'Working days per month', 26, 'gün/ay', null, '2026-12', null, KB, U('I13:I28'), 'Aylık ücretler 26 iş gününe bölünerek yevmiyeye çevrildi.'],
  ['F.gecePay', 'Montaj verimi', 'Gece vardiyalı ay payı', 'Share of months with night shift', 0.333, 'pay', null, '2026-12', null, KB, U('H22'), 'Kalibrasyon seti: 12 aylık montajın 4 ayında gece vardiyası (A sınıfı ilave uzman 4 ay).'],

  // ---------------------------------------------------------------- Proje tipine göre çarpanlar
  ['F.depo.palet', 'Çarpanlar', 'Depo tipi: palet AS/RS', 'Warehouse type: pallet AS/RS', 1.00, '×', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B27"), ''],
  ['F.depo.rackclad', 'Çarpanlar', 'Depo tipi: palet AS/RS, rack-clad', 'Warehouse type: pallet AS/RS, rack-clad', 1.00, '×', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B27"), 'Rack-clad için palet AS/RS katsayısı kullanılır.'],
  ['F.depo.miniload', 'Çarpanlar', 'Depo tipi: mini-load', 'Warehouse type: mini-load', 1.18, '×', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B28"), 'İnce profil, yüksek cıvata yoğunluğu.'],
  ['F.depo.tepsi', 'Çarpanlar', 'Depo tipi: tepsi / kutu AS/RS', 'Warehouse type: tray / tote AS/RS', 1.12, '×', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B29"), 'Sık kat aralığı ve hassas montaj.'],
  ['F.depo.shuttle', 'Çarpanlar', 'Depo tipi: shuttle', 'Warehouse type: shuttle', 0.92, '×', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B30"), 'Daha sade kiriş ve ray yapısı.'],
  ['F.depo.konvansiyonel', 'Çarpanlar', 'Depo tipi: konvansiyonel yüksek raf', 'Warehouse type: conventional high-bay', 0.75, '×', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B31"), ''],
  ['F.form.dik', 'Çarpanlar', 'Bina formu: dikdörtgen', 'Building shape: rectangular', 1.00, '×', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!G27:G29"), ''],
  ['F.form.kose', 'Çarpanlar', 'Bina formu: köşe minhalı', 'Building shape: corner cut-out', 1.03, '×', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!G30"), ''],
  ['F.form.coklu', 'Çarpanlar', 'Bina formu: çoklu minha / L tipi', 'Building shape: multiple cut-outs / L-shape', 1.06, '×', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!G32"), ''],
  ['F.form.mega', 'Çarpanlar', 'Bina formu: dikdörtgen, 10.000 m² üstü', 'Building shape: rectangular, over 10,000 m²', 0.98, '×', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!G31"), 'Büyük ölçek ekonomisi.'],
  ['F.dep.her', 'Çarpanlar', 'Deprem modülü: her aksta', 'Seismic module: every bay', 1.35, '×', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B35"), 'Ara örme eforu +%35.'],
  ['F.dep.iki', 'Çarpanlar', 'Deprem modülü: 2 aksta bir', 'Seismic module: every 2nd bay', 1.18, '×', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B36"), ''],
  ['F.dep.uc', 'Çarpanlar', 'Deprem modülü: 3 aksta bir', 'Seismic module: every 3rd bay', 1.00, '×', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B37"), 'Standart.'],
  ['F.dep.bes', 'Çarpanlar', 'Deprem modülü: 5 aksta bir', 'Seismic module: every 5th bay', 0.78, '×', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B38"), ''],
  ['F.dep.yok', 'Çarpanlar', 'Deprem modülü yok', 'No seismic module', 0.55, '×', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B39"), ''],

  // ---------------------------------------------------------------- İşçilik ücretleri (TL)
  ['L.yevmiye', 'İşçilik', 'Çelikçi net yevmiyesi', 'Steel erector net day rate', 80000 / 26, 'TL/AG', 'TL', '2026-07', 'KARMA', K, U('I14'), 'Piyasa araştırması ve saha taraması: 2026 ortalama net 80.000 TL/ay ÷ 26 iş günü. Yıl ortalaması olduğu için fiyat ayı Temmuz 2026.'],
  ['L.yevmiye2025', 'İşçilik', 'Çelikçi net yevmiyesi, 2025', 'Steel erector net day rate, 2025', (22104.67 * 2.85) / 26, 'TL/AG', 'TL', '2025-07', 'KARMA', K, U('I13'), '2025 net asgari ücret 22.104,67 TL × 2,85 ÷ 26. Referans; kaleme bağlı değil.'],
  ['L.sgk', 'İşçilik', 'SGK ve işsizlik primi', 'Social security and unemployment premium', 26428 / 26, 'TL/AG', 'TL', '2026-07', 'KARMA', K, U('I26'), '50.000 TL net maaşın 12 aylık ortalama brütü 68.201 TL × %38,75 = 26.428 TL/ay ÷ 26.'],
  ['L.gv', 'İşçilik', 'Gelir vergisi ve muhtasar yükü', 'Income tax and withholding', 7970.56 / 26, 'TL/AG', 'TL', '2026-07', 'KARMA', K, U('I60'), '50.000 TL net maaşın 12 aylık ortalama gelir ve damga vergisi 7.970,56 TL/ay ÷ 26.'],
  ['L.yemek', 'İşçilik', 'Personel yemeği', 'Staff meals', 518, 'TL/AG', 'TL', '2026-07', 'TUFE', K, U('I28'), 'Piyasa teklifi, Temmuz–Aralık 2026. İlk 12 ay 460 TL idi.'],
  ['L.yemek2025', 'İşçilik', 'Personel yemeği, Tem 2025 – Haz 2026', 'Staff meals, Jul 2025 – Jun 2026', 460, 'TL/AG', 'TL', '2025-07', 'TUFE', K, U('I27'), 'Referans; kaleme bağlı değil.'],
  ['L.konak', 'İşçilik', 'Koğuş ve konaklama', 'Dormitory and lodging', 350, 'TL/AG', 'TL', '2026-01', 'GENEL', K, U('I29'), 'İcmalde kapsam dışı (—) bırakılmış; çelikçi, vinç ve forklift operatörlerinin fiili günleriyle çarpılır.'],
  ['L.op', 'İşçilik', 'Kule vinç operatörü yevmiyesi', 'Tower crane operator day rate', 120000 / 26, 'TL/AG', 'TL', '2026-07', 'KARMA', K, U('I18'), 'Piyasa rayici 120.000 TL/ay ÷ 26.'],
  ['L.isgC', 'İşçilik', 'C sınıfı İSG uzmanı (gündüz)', 'Class C HSE specialist (day)', 80000, 'TL/ay', 'TL', '2026-07', 'KARMA', K, U('I21'), 'Tam zamanlı; piyasa ücreti.'],
  ['L.isgA', 'İşçilik', 'A sınıfı İSG uzmanı (gece vardiyası)', 'Class A HSE specialist (night shift)', 90000, 'TL/ay', 'TL', '2026-07', 'KARMA', K, U('I22'), 'Gece vardiyası olan aylarda.'],
  ['L.harita', 'İşçilik', 'Haritacı / ölçüm mühendisi', 'Surveyor / survey engineer', 80000, 'TL/ay', 'TL', '2026-07', 'KARMA', K, U('I23'), 'Tam zamanlı, piyasa ücreti.'],
  ['L.forkOp', 'İşçilik', 'Forklift operatörü', 'Forklift operator', 75000, 'TL/ay', 'TL', '2026-07', 'KARMA', K, U('I24'), 'Piyasa rayici.'],
  ['L.temizlik', 'İşçilik', 'Şantiye temizlik işçiliği', 'Site cleaning labour', 3200, 'TL/AG', 'TL', '2026-01', 'KARMA', KB, M("Parametreler (Fiziksel)!F45"), 'Ön kabul; teklif ve saha verisiyle teyit edilmeli.'],
  ['L.elDestek', 'İşçilik', 'Elektrik / crane ön hazırlık işçiliği', 'Electrical / crane preparation labour', 4800, 'TL/AG', 'TL', '2026-01', 'KARMA', KB, M("Parametreler (Fiziksel)!F46"), 'Ön kabul; teklif ve saha verisiyle teyit edilmeli.'],
  ['F.temizlikAG', 'İşçilik', 'Temizlik verimi', 'Cleaning productivity', 6.5, 'AG / 1.000 m² / ay', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B20"), ''],
  ['F.elKor', 'İşçilik', 'Elektrik / crane ön hazırlık', 'Electrical / crane preparation', 25, 'AG/koridor', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B21"), ''],

  // ---------------------------------------------------------------- Vinç (faturalar ve teklifler)
  ['V.korVinc', 'Vinç', 'Vinç başına koridor', 'Aisles per crane', 2, 'koridor/vinç', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B13"), 'Her 2 koridora 1 kule vinç.'],
  ['V.kullanim', 'Vinç', 'Kule vinç kullanım oranı (vinç-ay ÷ vinç × süre)', 'Tower crane utilisation (crane-months ÷ cranes × duration)', 20 / 30, 'pay', null, '2026-12', null, KB, U('H32:H35'), '16 t 10 ay + 14 t 7 ay + 18 t 3 ay = 20 vinç-ay; vinçlerin sahada olduğu 10 ayda 3 vincin tam kapasitesi 30 vinç-ay. Vinçler aşamalı gelip gittiği için oran %67.'],
  ['V.kira', 'Vinç', 'Kule vinç aylık kirası (16 t)', 'Tower crane monthly rent (16 t)', 230000, 'TL/vinç-ay', 'TL', '2026-02', 'GENEL', D, U('I32'), 'Faturadan teyitli; 10 ay.'],
  ['V.kira14', 'Vinç', 'Kule vinç aylık kirası (14 t)', 'Tower crane monthly rent (14 t)', 210000, 'TL/vinç-ay', 'TL', '2026-02', 'GENEL', K, U('I33'), 'Piyasa rayici. Referans; kaleme bağlı değil.'],
  ['V.kira18', 'Vinç', 'Kule vinç ilave ay kirası (18 t)', 'Tower crane extra month rent (18 t)', 280500, 'TL/vinç-ay', 'TL', '2026-11', 'GENEL', D, U('I35'), '375.000 TL KDV dahil ÷ 1,2 − 32.000 TL sigorta. 2 aylık paket 1.300.000 TL (kurulum, söküm, nakliye dahil). Referans.'],
  ['V.kurulum', 'Vinç', 'Kule vinç kurulum bedeli', 'Tower crane erection fee', 135000, 'TL/vinç', 'TL', '2026-02', 'GENEL', D, U('I36, I39'), 'Faturadan teyitli.'],
  ['V.sokum', 'Vinç', 'Kule vinç söküm bedeli', 'Tower crane dismantling fee', 135000, 'TL/vinç', 'TL', '2026-09', 'GENEL', D, U('I38, I40'), 'Faturadan teyitli.'],
  ['V.tir', 'Vinç', 'Kule vinç nakliyesi', 'Tower crane haulage', 8500, 'TL/tır', 'TL', '2026-02', '19.2', D, U('I41'), 'Tır başı bedel; yakıt ağırlıklı olduğu için rafine petrol ürünleri endeksiyle güncellenir.'],
  ['V.tirVinc', 'Vinç', 'Vinç başına tır (tek yön)', 'Trucks per crane (one way)', 6, 'tır', null, '2026-12', null, D, U('H41, H42'), '14 t gidiş-dönüş 12 tır, 16 t geliş 6 tır.'],
  ['V.yukleme', 'Vinç', 'Tır yükleme, depo indirme ve depo vinci', 'Loading, unloading and yard crane', 36000, 'TL/işlem', 'TL', '2026-02', 'GENEL', K, U('I43'), ''],
  ['V.yuklemeIslem', 'Vinç', 'Vinç başına yükleme-indirme işlemi', 'Handling operations per crane', 3, 'işlem', null, '2026-12', null, D, U('H43'), '2 vinç × 3 işlem.'],
  ['V.sigorta', 'Vinç', 'Kule vinç kırılma sigortası', 'Tower crane breakdown insurance', 32000, 'TL/vinç-ay', 'TL', '2026-02', 'GENEL', D, U('I44'), 'Faturadan teyitli.'],
  ['V.mobil', 'Vinç', 'Kurulum ve söküm için mobil vinç', 'Mobile crane for erection and dismantling', 90000, 'TL/gün', 'TL', '2026-02', 'GENEL', K, U('I45'), 'Piyasa fiyatı.'],
  ['V.mobilGun', 'Vinç', 'Kule vinç başına mobil vinç günü', 'Mobile crane days per tower crane', 4, 'gün', null, '2026-12', null, D, U('H45'), '3 kule vinç × 4 gün = 12 gün.'],
  ['V.bakim', 'Vinç', 'Kule vinç bakım, servis, arıza ve parça', 'Tower crane maintenance, service, breakdown, parts', 338000 / 20, 'TL/vinç-ay', 'TL', '2026-09', 'GENEL', D, U('I46'), 'Faturalı 25.000 + 54.000 + 126.000 + 133.000 = 338.000 TL ÷ 20 vinç-ay.'],
  ['V.deplasman', 'Vinç', 'Kule vinç saha içi yer değiştirme', 'Tower crane relocation on site', 200000, 'TL/adet', 'TL', '2026-09', 'GENEL', D, U('I37'), 'Saha içi söküm ve yeniden kurulum; faturadan teyitli.'],
  ['V.opAG', 'Vinç', 'Kule vinç operatörü adam-günü (çift vardiya)', 'Tower crane operator man-days (double shift)', 36, 'AG/vinç/ay', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B14"), 'Yalnız gündüz çalışmada %55 alınır.'],
  ['V.opGunduz', 'Vinç', 'Gündüz çalışmada operatör payı', 'Operator share in day-only work', 0.55, 'pay', null, '2026-12', null, KB, M("Destek & İlave Ekipler!D6"), ''],
  ['V.opMesai', 'Vinç', 'Operatör ek mesai payı (gece vardiyası)', 'Operator overtime share (night shift)', 0.43, 'pay', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B15"), 'Kalibrasyon seti: Pazar ×2 ve günlük ek saat ×2 = 379 eşdeğer gün ÷ 874 operatör günü.'],
  ['V.kiraEur', 'Vinç', 'Kule vinç aylık kirası (EUR)', 'Tower crane monthly rent (EUR)', 4500, 'EUR/vinç-ay', 'EUR', '2026-01', null, KB, M("Parametreler (Fiziksel)!F20"), 'Referans; fatura (TL) tercih edildi.'],
  ['V.kurulumEur', 'Vinç', 'Kule vinç kurulum, söküm, nakliye (EUR)', 'Tower crane erection, dismantling, haulage (EUR)', 18000, 'EUR/vinç', 'EUR', '2026-01', null, KB, M("Parametreler (Fiziksel)!F21"), 'Referans.'],
  ['V.mobilAy', 'Vinç', 'Mobil vinç aylık (operatör ve yakıt dahil)', 'Mobile crane monthly (operator and fuel incl.)', 15500, 'EUR/vinç-ay', 'EUR', '2026-01', null, KB, M("Parametreler (Fiziksel)!F22"), 'Kule vinç / mobil vinç senaryo karşılaştırmasında kullanılır.'],

  // ---------------------------------------------------------------- Ekipman ve el aletleri
  ['E.tork', 'Ekipman', 'Kalibrasyonlu tork cihazı / darbeli somun sıkma', 'Calibrated torque tool / impact wrench', 55000, 'TL/adet', 'TL', '2026-12', '28', K, U('I53'), 'Tam alım bedeli; kalibrasyon setinde 40 adet.'],
  ['E.torkOran', 'Ekipman', 'Tork cihazı oranı', 'Torque tool ratio', 1.05, 'adet / pik kişi', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B12"), 'Tork kullanan ekiplerin (MO-01, MO-03) pik kişisi başına.'],
  ['E.torkEur', 'Ekipman', 'Tork cihazı (EUR)', 'Torque tool (EUR)', 1375, 'EUR/adet', 'EUR', '2026-01', null, KB, M("Parametreler (Fiziksel)!F19"), 'Referans.'],
  ['E.kirici', 'Ekipman', 'Kırıcı-delici (ağır hizmet)', 'Heavy-duty breaker drill', 80000, 'TL/adet', 'TL', '2026-12', '28', K, U('I54'), 'Proje başına 1 adet.'],
  ['E.calaskar', 'Ekipman', 'Calaskar / çektirme', 'Chain hoist / come-along', 5000, 'TL/adet', 'TL', '2026-12', '28', K, U('I55'), 'Proje başına 10 adet.'],
  ['E.calaskarN', 'Ekipman', 'Calaskar adedi', 'Chain hoists', 10, 'adet', null, '2026-12', null, D, U('H55'), ''],
  ['E.sapan', 'Ekipman', 'Vinç sapanı ve mapa takımı', 'Crane slings and shackle sets', 4000, 'TL/adet', 'TL', '2026-12', '28', K, U('I56'), ''],
  ['E.sapanVinc', 'Ekipman', 'Vinç başına sapan takımı', 'Sling sets per crane', 25 / 3, 'adet/vinç', null, '2026-12', null, D, U('H56'), '25 takım ÷ 3 kule vinç.'],
  ['E.kaynakTon', 'Ekipman', 'Saha kaynak işleri ve sarf', 'Site welding and consumables', 55000 / 5500, 'TL/ton', 'TL', '2026-12', 'GENEL', KB, U('I57'), '55.000 TL paket ÷ 5.500 ton.'],
  ['E.spiralTon', 'Ekipman', 'Spiral, kesme/taşlama diskleri ve el aletleri', 'Angle grinders, discs and hand tools', 90000 / 5500, 'TL/ton', 'TL', '2026-12', 'GENEL', KB, U('I58'), '90.000 TL paket ÷ 5.500 ton.'],
  ['E.elAletEur', 'Ekipman', 'Genel saha el aletleri (EUR)', 'General site hand tools (EUR)', 1.8, 'EUR/ton', 'EUR', '2026-01', null, KB, M("Parametreler (Fiziksel)!F23"), 'Referans; icmal kırılımı tercih edildi.'],
  ['E.forklift', 'Ekipman', 'Forklift kirası ve yakıt', 'Forklift rental and fuel', 60000, 'TL/ay', 'TL', '2026-07', 'GENEL', K, U('I59'), 'Piyasa teklifi; kalibrasyon setinde fiili 7 ay.'],
  ['E.forkliftOran', 'Ekipman', 'Montaj ayı başına forklift-ay', 'Forklift-months per erection month', 0.6, 'forklift-ay/ay', null, '2026-12', null, KB, M("Destek & İlave Ekipler!D10"), 'En az 2 forklift-ay. Kalibrasyon seti: 7 ay ÷ 12 ay = 0,58.'],
  ['E.forkliftEur', 'Ekipman', 'Forklift kirası ve yakıt (EUR)', 'Forklift rental and fuel (EUR)', 1500, 'EUR/ay', 'EUR', '2026-01', null, KB, M("Parametreler (Fiziksel)!F15"), 'Referans.'],

  // ---------------------------------------------------------------- KKD, belge ve koğuş
  ['K.kkd', 'KKD ve belgeler', 'Temel KKD seti, çarşaf ve battaniye', 'Basic PPE set, sheets and blankets', 3000, 'TL/kişi', 'TL', '2026-12', 'GENEL', K, U('I47'), 'Baret, yelek, ayakkabı, eldiven, gözlük.'],
  ['K.saglik', 'KKD ve belgeler', 'İşe giriş sağlık raporu (ağır ve tehlikeli işler)', 'Pre-employment medical (hazardous work)', 1000, 'TL/kişi', 'TL', '2026-12', 'TUFE', K, U('I48'), 'Sözleşme gereği.'],
  ['K.myk', 'KKD ve belgeler', 'MYK mesleki yeterlilik belgesi', 'Vocational qualification certificate', 900, 'TL/kişi', 'TL', '2026-12', 'TUFE', K, U('I49'), ''],
  ['K.mykOran', 'KKD ve belgeler', 'MYK belgesi gereken personel payı', 'Share of staff needing certification', 191 / 230, 'pay', null, '2026-12', null, D, U('H49'), '191 ÷ 230 kişi.'],
  ['K.kemer', 'KKD ve belgeler', 'Emniyet kemeri, lanyard ve şok emici', 'Harness, lanyard and shock absorber', 1500, 'TL/takım', 'TL', '2026-12', 'GENEL', K, U('I50'), ''],
  ['K.kemerOran', 'KKD ve belgeler', 'Pik kişi başına emniyet kemeri takımı', 'Harness sets per peak person', 30 / 77, 'takım/kişi', null, '2026-12', null, D, U('H50'), '30 takım ÷ pik 77 kişi.'],
  ['K.irata', 'KKD ve belgeler', 'IRATA ve yüksekte çalışma sertifikası', 'IRATA and work-at-height certificate', 2250, 'TL/kişi', 'TL', '2026-12', 'TUFE', K, U('I51'), ''],
  ['K.irataOran', 'KKD ve belgeler', 'Sertifika gereken personel payı', 'Share of staff needing the certificate', 51 / 230, 'pay', null, '2026-12', null, D, U('H51'), '51 ÷ 230 kişi.'],
  ['K.ranza', 'KKD ve belgeler', 'Koğuş demirbaşı: ranza ve yatak', 'Dormitory fixtures: bunk and mattress', 4000, 'TL/pik kişi', 'TL', '2026-12', 'GENEL', K, U('I52'), 'Pik ay günlük ortalama mevcut üzerinden.'],

  // ---------------------------------------------------------------- İlave disiplinler
  ['F.rayKor', 'İlave disiplinler', 'Crane rayı metrajı (alt + üst)', 'Crane rail length (bottom + top)', 240, 'm/koridor', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B18"), ''],
  ['F.rayMontaj', 'İlave disiplinler', 'Raycı montajı', 'Rail installation', 65, 'EUR/m', 'EUR', '2026-01', null, KB, M("Parametreler (Fiziksel)!F43"), 'Ön kabul; teklif ve saha verisiyle teyit edilmeli.'],
  ['F.karotHat', 'İlave disiplinler', 'Raf hattı başına karot / ankraj', 'Core holes / anchors per rack line', 120, 'delik/hat', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B19"), 'Raf hattı = koridor × 2. Ayak ve ankraj sayısı girilirse o kullanılır.'],
  ['F.karot', 'İlave disiplinler', 'Karot ve kimyasal ankraj işçiliği', 'Core drilling and chemical anchor labour', 1800, 'TL/delik', 'TL', '2026-01', 'GENEL', KB, M("Parametreler (Fiziksel)!F44"), 'Ön kabul; teklif ve saha verisiyle teyit edilmeli.'],

  // ---------------------------------------------------------------- Finansal
  ['N.damga', 'Finansal', 'Sözleşme damga vergisi', 'Contract stamp duty', 0.948, '%', null, '2026-12', null, K, '488 sayılı Damga Vergisi Kanunu, (1) sayılı tablo; ' + M("Parametreler (Fiziksel)!F24"), 'Binde 9,48.'],
  ['N.durus', 'Finansal', 'Taşeron kaynaklı duruş kesintisi', 'Subcontractor-caused stoppage deduction', -3.7, '%', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B22"), 'Kalibrasyon seti: taşeron kaynaklı 31 duruş günü = −1.403,5 eşdeğer gün. Opsiyonel.'],
];


// ---------------------------------------------------------------- Referans proje: eksik kalan fiyat, oran ve girdiler
// Referans proje tam bir örnek olsun diye kütüphanede fiyatı olmayan her kaleme piyasa tahmini eklendi (Aralık 2026).
// Hepsi KABUL durumundadır: kendi teklif veya faturanızla değiştirin. EUR fiyatlar endekslenmez; TL fiyatlar TÜİK endeksiyle güncellenir.
const PT = 'Piyasa araştırması ve benzer proje teklifleri, Ara 2026 (referans proje tahmini)';
const RF = (kod, grup, ad, en, deger, birim, pb, endeks, aciklama = '') => [`R.${kod}`, grup, ad, en, deger, birim, pb, '2026-12', endeks, KB, PT, aciklama];
// baz verilirse değer o proje faktörüyle çarpılır (ör. koridor başına 120 m busbar), böylece proje büyüdükçe girdi de büyür
const RX = (kod, key, ad, en, deger, birim, aciklama = '', baz = null) => [`X.${kod}.${key}`, 'Referans girdiler', ad, en, deger, birim, null, '2026-12', null, KB, PT, aciklama, baz];
const RP = (key, ad, en, deger, birim, aciklama = '') => [`P.${key}`, 'Referans proje', ad, en, deger, birim, null, '2026-12', null, KB, 'Referans proje tanımı', aciklama];
export const REFERANS_EK = [
  // Referans projenin kendisi (proje faktörleri boşken kullanılır)
  RP('depoTipi', 'Depo tipi', 'Warehouse type', 'rackclad', '', 'Palet AS/RS, rack-clad (raf binayı taşır, 40 m).'),
  RP('form', 'Bina formu', 'Building shape', 'dik', '', 'Dikdörtgen.'),
  RP('deprem', 'Deprem modül aralığı', 'Seismic module spacing', 'uc', '', '3 aksta bir.'),
  RP('vardiyaProfil', 'Vardiya profili', 'Shift profile', 'cift', '', 'Çift vardiya, Pazar ve ek saat.'),
  RP('tonaj', 'Toplam çelik tonajı', 'Total steel tonnage', 5500, 'ton'),
  RP('koridor', 'Koridor sayısı', 'Aisles', 6, 'adet', 'Koridor başına yaklaşık 917 t.'),
  RP('palet', 'Palet pozisyonu', 'Pallet positions', 55000, 'adet', 'Ton başına 10 palet.'),
  RP('L', 'Bina dış boyu', 'Building length', 200, 'm'),
  RP('W', 'Bina dış eni', 'Building width', 60, 'm'),
  RP('H', 'Saçak yüksekliği', 'Eaves height', 40, 'm'),
  RP('aks', 'Aks sayısı', 'Grid lines', 40, 'adet', '200 m boyda 5 m aks aralığı.'),
  RP('ayak', 'Raf ayağı sayısı', 'Uprights', 3000, 'adet'),
  RP('ankrajAyak', 'Ayak başına ankraj', 'Anchors per upright', 2, 'adet'),
  RP('ss', 'Ss spektral ivme', 'Ss spectral acceleration', 0.8, 'g', 'Orta–yüksek deprem bölgesi.'),
  RP('hacim', 'Sevkiyat hacmi', 'Shipping volume', 8000, 'm³', 'Uzun profiller için.'),
  RP('projeSure', 'Toplam proje süresi', 'Total project duration', 18, 'ay', 'Tasarım, imalat, montaj ve devreye alma.'),

  // Satır girdileri
  RX('ST-01', 'fire', 'Kesim firesi', 'Cutting scrap', 3, '%'),
  RX('ST-03', 'pay', 'Yüzey işlemi uygulanan pay', 'Share receiving surface treatment', 100, '%', 'Pregalvaniz; tüm tonaj.'),
  RX('ST-04', 'oran', 'Ton başına bağlantı (cıvata seti)', 'Bolt sets per tonne', 70, 'adet/ton'),
  RX('ST-05.2', 'adet', 'Deprem bağlantısı (ayak başına)', 'Seismic connections (per upright)', 1 / 3, 'adet/ayak', 'Yaklaşık her üç ayağa bir.', 'ayak'),
  RX('ST-05.3', 'adet', 'Ray konsolu (koridor başına)', 'Rail brackets (per aisle)', 100, 'adet/koridor', 'Üst rayda yaklaşık 2,4 m aralık.', 'koridor'),
  RX('LG-01', 'kap', 'Araç kapasitesi', 'Vehicle capacity', 24, 'ton'),
  RX('LG-01', 'hacim', 'Araç hacmi', 'Vehicle volume', 90, 'm³'),
  RX('LG-01', 'km', 'Mesafe', 'Distance', 600, 'km'),
  RX('LG-05', 'n', 'Ekipman sevkiyatı', 'Equipment shipments', 12, 'sefer', 'Crane, konveyör ve panolar.'),
  RX('MO-06', 'kisi', 'Montaj şefi ve formen', 'Erection manager and foremen', 5, 'kişi', '1 şef + 4 formen.'),
  RX('VE-04', 'gun', 'Mobil vinç günü', 'Mobile crane days', 30, 'gün'),
  RX('VE-05', 'adet', 'Manlift adedi', 'Aerial work platforms', 4, 'adet'),
  RX('RC-04', 'm', 'Oluk metrajı (bina boyu başına)', 'Gutter length (per building length)', 2.6, 'm/m', 'İki uzun cephe ve iniş boruları.', 'L'),
  RX('RC-06', 'adet', 'Kapı adedi', 'Doors', 6, 'adet'),
  RX('RC-07', 'adet', 'Duman tahliye kapağı', 'Smoke vents', 12, 'adet'),
  RX('RC-08', 'adet', 'Rampa adedi', 'Loading docks', 4, 'adet'),
  RX('MK-03', 'm', 'Busbar (koridor başına)', 'Busbar (per aisle)', 120, 'm/koridor', '', 'koridor'),
  RX('MK-04', 'm', 'Konveyör (koridor başına)', 'Conveyor (per aisle)', 50, 'm/koridor', '', 'koridor'),
  RX('MK-05', 'adet', 'Transfer aracı / asansör', 'Transfer cars / lifts', 2, 'adet'),
  RX('MK-06', 'adet', 'P&D istasyonu (koridor başına)', 'P&D stations (per aisle)', 2, 'adet/koridor', 'Giriş ve çıkış.', 'koridor'),
  RX('MK-07', 'adet', 'Kontur kontrol istasyonu', 'Profile check stations', 2, 'adet'),
  RX('EL-01', 'adet', 'OG pano ve trafo', 'MV panel and transformer', 1, 'adet'),
  RX('EL-02', 'adet', 'AG pano', 'LV panels', 8, 'adet'),
  RX('EL-03', 'm', 'Kablo tavası (koridor başına)', 'Cable tray (per aisle)', 420, 'm/koridor', '', 'koridor'),
  RX('EL-04', 'm', 'Saha kablolaması (koridor başına)', 'Field cabling (per aisle)', 2000, 'm/koridor', '', 'koridor'),
  RX('EL-07', 'adet', 'UPS / jeneratör', 'UPS / generator', 1, 'adet'),
  RX('MH-05', 'kisi', 'Süpervizör', 'Supervisors', 1, 'kişi'),
  RX('SG-03', 'n', 'Servis aracı', 'Shuttle vehicles', 3, 'adet'),
  RX('TS-01', 'yil', 'Garanti süresi', 'Warranty period', 2, 'yıl'),
  RX('TS-01', 'n', 'Yıllık kontrol', 'Inspections per year', 2, 'adet'),
  RX('TS-03', 'yil', 'Bakım sözleşmesi süresi', 'Maintenance contract', 2, 'yıl'),

  // Çelik malzeme
  RF('ST-01', 'Referans fiyatlar', 'Rulo / sac hammadde (S350GD)', 'Coil / sheet (S350GD)', 700, 'EUR/ton', 'EUR', null, 'Avrupa sıcak haddelenmiş rulo üzerine kalite primi.'),
  RF('ST-02', 'Referans fiyatlar', 'Rulo form, kesme, delme, kaynak', 'Roll forming, cutting, punching, welding', 450, 'EUR/ton', 'EUR', null),
  RF('ST-03', 'Referans fiyatlar', 'Pregalvaniz primi', 'Pre-galvanising premium', 110, 'EUR/ton', 'EUR', null),
  RF('ST-04', 'Referans fiyatlar', 'Cıvata seti (8.8, galvaniz)', 'Bolt set (8.8, galvanised)', 0.45, 'EUR/adet', 'EUR', null),
  RF('ST-05.1', 'Referans fiyatlar', 'Ayak plakası', 'Base plate', 18, 'EUR/adet', 'EUR', null),
  RF('ST-05.2', 'Referans fiyatlar', 'Deprem bağlantısı', 'Seismic connection', 25, 'EUR/adet', 'EUR', null),
  RF('ST-05.3', 'Referans fiyatlar', 'Ray konsolu', 'Rail bracket', 30, 'EUR/adet', 'EUR', null),
  RF('ST-06', 'Referans fiyatlar', 'Yedek malzeme oranı', 'Spare material rate', 1.5, '%', null, null),
  RF('ST-07', 'Referans fiyatlar', 'Raf aksesuarları', 'Rack accessories', 25000, 'EUR/paket', 'EUR', null),
  // Lojistik
  RF('LG-01', 'Referans fiyatlar', 'Tır seferi (yurt içi)', 'Truck trip (domestic)', 30000, 'TL/sefer', 'TL', '19.2'),
  RF('LG-02', 'Referans fiyatlar', 'Yükleme / boşaltma', 'Loading / unloading', 2500, 'TL/sefer', 'TL', 'GENEL'),
  RF('LG-03', 'Referans fiyatlar', 'Nakliye sigortası oranı', 'Transport insurance rate', 0.15, '%', null, null),
  RF('LG-04', 'Referans fiyatlar', 'Gümrük ve ithalat masrafları', 'Customs and import costs', 40000, 'EUR/paket', 'EUR', null),
  RF('LG-05', 'Referans fiyatlar', 'Ekipman nakliyesi (Avrupa → TR)', 'Equipment haulage (Europe → TR)', 3500, 'EUR/sefer', 'EUR', null),
  RF('LG-06', 'Referans fiyatlar', 'Şantiye içi stok ve taşıma', 'On-site storage and handling', 250, 'TL/ton', 'TL', 'GENEL'),
  RF('LG-07', 'Referans fiyatlar', 'Mobilizasyon / demobilizasyon', 'Mobilisation / demobilisation', 400000, 'TL/paket', 'TL', 'GENEL'),
  // Saha altyapı
  RF('SA-01', 'Referans fiyatlar', 'Aplikasyon', 'Setting-out', 3000, 'TL/aks', 'TL', 'GENEL'),
  RF('SA-02', 'Referans fiyatlar', 'Zemin düzlük ölçümü', 'Floor flatness survey', 15, 'TL/m²', 'TL', 'GENEL'),
  RF('SA-04', 'Referans fiyatlar', 'Kimyasal ankraj ve tij', 'Chemical anchor and stud', 6, 'EUR/delik', 'EUR', null),
  RF('SA-05.1', 'Referans fiyatlar', 'Grout malzemesi', 'Grout material', 4, 'EUR/ayak', 'EUR', null),
  RF('SA-05.2', 'Referans fiyatlar', 'Grout işçiliği', 'Grouting labour', 250, 'TL/ayak', 'TL', 'KARMA', 'Referans projede grout MO-04 ekibinde; kalem kapalı.'),
  RF('SA-06', 'Referans fiyatlar', 'Zemin etüdü ve plaka yükleme', 'Soil survey and plate load test', 350000, 'TL/paket', 'TL', 'GENEL'),
  RF('SA-07', 'Referans fiyatlar', 'Radye / zemin betonu', 'Raft / floor slab', 3500, 'TL/m²', 'TL', '23.63'),
  // İşçilik ve ekipman
  RF('MO-06', 'Referans fiyatlar', 'Montaj şefi / formen', 'Erection manager / foreman', 110000, 'TL/kişi-ay', 'TL', 'KARMA'),
  RF('VE-04', 'Referans fiyatlar', 'Mobil vinç (50 t, operatörlü)', 'Mobile crane (50 t, with operator)', 30000, 'TL/gün', 'TL', 'GENEL'),
  RF('VE-05', 'Referans fiyatlar', 'Manlift kirası', 'Aerial platform rental', 45000, 'TL/adet-ay', 'TL', 'GENEL'),
  // Rack-clad kabuk
  RF('RC-01', 'Referans fiyatlar', 'Çatı sandviç paneli', 'Roof sandwich panel', 38, 'EUR/m²', 'EUR', null),
  RF('RC-02', 'Referans fiyatlar', 'Cephe sandviç paneli', 'Wall sandwich panel', 42, 'EUR/m²', 'EUR', null),
  RF('RC-03', 'Referans fiyatlar', 'İlave yalıtım', 'Additional insulation', 8, 'EUR/m²', 'EUR', null),
  RF('RC-04', 'Referans fiyatlar', 'Oluk ve yağmur iniş', 'Gutter and downpipe', 900, 'TL/m', 'TL', 'GENEL'),
  RF('RC-05', 'Referans fiyatlar', 'LED aydınlatma', 'LED lighting', 600, 'TL/m²', 'TL', 'GENEL'),
  RF('RC-06', 'Referans fiyatlar', 'Seksiyonel / yangın kapısı', 'Sectional / fire door', 9000, 'EUR/adet', 'EUR', null),
  RF('RC-07', 'Referans fiyatlar', 'Duman tahliye kapağı', 'Smoke vent', 2500, 'EUR/adet', 'EUR', null),
  RF('RC-08', 'Referans fiyatlar', 'Rampa ve dock ekipmanı', 'Dock leveller and shelter', 6500, 'EUR/adet', 'EUR', null),
  RF('RC-09', 'Referans fiyatlar', 'İklimlendirme', 'Climate control', 6, 'EUR/m³', 'EUR', null),
  // Mekanik ve otomasyon
  RF('MK-01', 'Referans fiyatlar', 'Stacker crane (40 m, tek palet)', 'Stacker crane (40 m, single pallet)', 380000, 'EUR/adet', 'EUR', null),
  RF('MK-02', 'Referans fiyatlar', 'Crane rayı ve bağlantıları', 'Crane rail and fixings', 45, 'EUR/m', 'EUR', null),
  RF('MK-03', 'Referans fiyatlar', 'Busbar', 'Busbar', 55, 'EUR/m', 'EUR', null),
  RF('MK-04', 'Referans fiyatlar', 'Palet konveyörü', 'Pallet conveyor', 1800, 'EUR/m', 'EUR', null),
  RF('MK-05', 'Referans fiyatlar', 'Transfer aracı / asansör', 'Transfer car / lift', 60000, 'EUR/adet', 'EUR', null),
  RF('MK-06', 'Referans fiyatlar', 'P&D istasyonu', 'P&D station', 12000, 'EUR/adet', 'EUR', null),
  RF('MK-07', 'Referans fiyatlar', 'Palet kontur kontrolü', 'Pallet profile check', 25000, 'EUR/adet', 'EUR', null),
  RF('MK-08', 'Referans fiyatlar', 'Bakım alanı, çit, merdiven', 'Maintenance area, fencing, ladders', 15000, 'EUR/koridor', 'EUR', null),
  // Elektrik
  RF('EL-01', 'Referans fiyatlar', 'OG pano ve trafo', 'MV panel and transformer', 120000, 'EUR/adet', 'EUR', null),
  RF('EL-02', 'Referans fiyatlar', 'AG pano', 'LV panel', 18000, 'EUR/adet', 'EUR', null),
  RF('EL-03', 'Referans fiyatlar', 'Kablo tavası', 'Cable tray', 650, 'TL/m', 'TL', 'GENEL'),
  RF('EL-04', 'Referans fiyatlar', 'Saha kablolaması', 'Field cabling', 280, 'TL/m', 'TL', 'GENEL'),
  RF('EL-05', 'Referans fiyatlar', 'Topraklama', 'Earthing', 450000, 'TL/paket', 'TL', 'GENEL'),
  RF('EL-06', 'Referans fiyatlar', 'Paratoner', 'Lightning protection', 350000, 'TL/paket', 'TL', 'GENEL'),
  RF('EL-07', 'Referans fiyatlar', 'UPS ve jeneratör', 'UPS and generator', 60000, 'EUR/adet', 'EUR', null),
  // Yazılım
  RF('YZ-01', 'Referans fiyatlar', 'WMS lisansı', 'WMS licence', 150000, 'EUR/paket', 'EUR', null),
  RF('YZ-02', 'Referans fiyatlar', 'WCS lisansı', 'WCS licence', 120000, 'EUR/paket', 'EUR', null),
  RF('YZ-03', 'Referans fiyatlar', 'PLC ve koridor kontrolü', 'PLC and aisle control', 25000, 'EUR/koridor', 'EUR', null),
  RF('YZ-04', 'Referans fiyatlar', 'ERP entegrasyonu', 'ERP integration', 60000, 'EUR/paket', 'EUR', null),
  RF('YZ-05', 'Referans fiyatlar', 'Sunucu, ağ, el terminali', 'Servers, network, handhelds', 45000, 'EUR/paket', 'EUR', null),
  // Yangın
  RF('YG-01', 'Referans fiyatlar', 'Yangın algılama', 'Fire detection', 6, 'EUR/m²', 'EUR', null),
  RF('YG-02', 'Referans fiyatlar', 'Raf içi sprinkler', 'In-rack sprinklers', 45, 'EUR/m²', 'EUR', null),
  RF('YG-03', 'Referans fiyatlar', 'Tavan ESFR', 'Ceiling ESFR', 22, 'EUR/m²', 'EUR', null),
  RF('YG-04', 'Referans fiyatlar', 'Oksijen azaltma', 'Oxygen reduction', 4, 'EUR/m³', 'EUR', null),
  RF('YG-05', 'Referans fiyatlar', 'Yangın suyu deposu ve pompa', 'Fire water tank and pumps', 8500000, 'TL/paket', 'TL', 'GENEL'),
  // Test ve devreye alma
  RF('TD-01', 'Referans fiyatlar', 'FAT', 'FAT', 30000, 'EUR/paket', 'EUR', null),
  RF('TD-02', 'Referans fiyatlar', 'SAT ve devreye alma', 'SAT and commissioning', 18000, 'EUR/koridor', 'EUR', null),
  RF('TD-03', 'Referans fiyatlar', 'Eğitim', 'Training', 12000, 'EUR/paket', 'EUR', null),
  RF('TD-04', 'Referans fiyatlar', 'Dokümantasyon', 'Documentation', 15000, 'EUR/paket', 'EUR', null),
  RF('TD-05', 'Referans fiyatlar', 'As-built çizimler', 'As-built drawings', 250000, 'TL/paket', 'TL', 'GENEL'),
  RF('TD-06', 'Referans fiyatlar', 'Validasyon (IQ/OQ/PQ)', 'Validation (IQ/OQ/PQ)', 40000, 'EUR/paket', 'EUR', null),
  RF('TD-07', 'Referans fiyatlar', 'Tolerans ölçümü ve yük testi', 'Tolerance survey and load test', 300000, 'TL/paket', 'TL', 'GENEL'),
  // Mühendislik
  RF('MH-01', 'Referans fiyatlar', 'Statik hesap', 'Structural design', 60000, 'EUR/paket', 'EUR', null),
  RF('MH-02', 'Referans fiyatlar', 'İmalat çizimleri', 'Shop drawings', 12, 'EUR/ton', 'EUR', null),
  RF('MH-03', 'Referans fiyatlar', 'Onay süreçleri', 'Approvals', 150000, 'TL/paket', 'TL', 'GENEL'),
  RF('MH-04', 'Referans fiyatlar', 'Proje yönetimi', 'Project management', 12000, 'EUR/ay', 'EUR', null),
  RF('MH-05', 'Referans fiyatlar', 'Süpervizör', 'Supervisor', 9000, 'EUR/kişi-ay', 'EUR', null),
  RF('MH-06', 'Referans fiyatlar', 'Ruhsat, yapı denetim, harçlar', 'Permit, building inspection, fees', 1200000, 'TL/paket', 'TL', 'GENEL'),
  // Şantiye
  RF('SG-03', 'Referans fiyatlar', 'Personel servisi', 'Staff shuttle', 75000, 'TL/araç-ay', 'TL', 'GENEL'),
  RF('SG-05.2', 'Referans fiyatlar', 'İşyeri hekimi', 'Occupational physician', 30000, 'TL/ay', 'TL', 'KARMA'),
  RF('SG-06', 'Referans fiyatlar', 'Şantiye ofisi ve konteynerler', 'Site office and containers', 90000, 'TL/ay', 'TL', 'GENEL'),
  RF('SG-07', 'Referans fiyatlar', 'Şantiye elektrik ve su', 'Site power and water', 120000, 'TL/ay', 'TL', 'GENEL'),
  RF('SG-08', 'Referans fiyatlar', 'Güvenlik', 'Security', 140000, 'TL/ay', 'TL', 'KARMA'),
  RF('SG-09', 'Referans fiyatlar', 'Haberleşme', 'Communications', 8000, 'TL/ay', 'TL', 'TUFE'),
  RF('SG-11', 'Referans fiyatlar', 'Atık bertarafı', 'Waste disposal', 25000, 'TL/ay', 'TL', 'GENEL'),
  // Finansal
  RF('FN-01', 'Referans fiyatlar', 'Teminat mektubu', 'Bank guarantees', 0.8, '%', null, null),
  RF('FN-02', 'Referans fiyatlar', 'CAR / EAR sigortası', 'CAR / EAR insurance', 0.25, '%', null, null),
  RF('FN-03', 'Referans fiyatlar', 'Finansman maliyeti', 'Financing cost', 1.5, '%', null, null),
  RF('FN-04', 'Referans fiyatlar', 'Kur riski', 'FX risk', 1, '%', null, null),
  RF('FN-05', 'Referans fiyatlar', 'Garanti karşılığı', 'Warranty provision', 1, '%', null, null),
  RF('FN-06', 'Referans fiyatlar', 'Beklenmeyen giderler', 'Contingency', 3, '%', null, null),
  RF('FN-08', 'Referans fiyatlar', 'Eskalasyon payı', 'Escalation allowance', 2, '%', null, null),
  // Teslim sonrası (kapalı modül)
  RF('TS-01', 'Referans fiyatlar', 'Periyodik kontrol', 'Periodic inspection', 15000, 'TL/kontrol', 'TL', 'GENEL'),
  RF('TS-02', 'Referans fiyatlar', 'Yedek parça paketi', 'Spare parts package', 50000, 'EUR/paket', 'EUR', null),
  RF('TS-03', 'Referans fiyatlar', 'Bakım sözleşmesi', 'Maintenance contract', 40000, 'EUR/yıl', 'EUR', null),
];

KABULLER.push(...REFERANS_EK);

export const KABUL_MAP = Object.fromEntries(KABULLER.map((r) => [r[0], { id: r[0], grup: r[1], ad: r[2], en: r[3], deger: r[4], birim: r[5], pb: r[6], ay: r[7], endeks: r[8], durum: r[9], kaynak: r[10], aciklama: r[11], baz: r[12] || null }]));

export const ENDEKS_AD = {
  KARMA: ['%50 TÜFE + %50 asgari ücret', '50% CPI + 50% minimum wage'],
  TUFE: ['TÜFE', 'CPI'], ASGARI: ['Brüt asgari ücret', 'Gross minimum wage'], GENEL: ['Yİ-ÜFE genel', 'PPI general'],
  '24.1': ['Yİ-ÜFE 24.1 ana demir-çelik', 'PPI 24.1 basic iron and steel'], '28': ['Yİ-ÜFE 28 makine ve ekipman', 'PPI 28 machinery and equipment'],
  '23.63': ['Yİ-ÜFE 23.63 hazır beton', 'PPI 23.63 ready-mix concrete'], '28.22': ['Yİ-ÜFE 28.22 kaldırma ve taşıma ekipmanı', 'PPI 28.22 lifting and handling equipment'], '19.2': ['Yİ-ÜFE 19.2 rafine petrol ürünleri', 'PPI 19.2 refined petroleum'],
};

// Kalibrasyon seti özeti (kalibrasyon referansı, U dosyası, KDV hariç TL)
export const REFERANS = {
  ad: 'Palet ASRS, çelik montajı', donem: '18 ay', tonaj: 5500, tonajNot: '5.000 t + 500 t artış',
  toplamTL: 116722583.72, esdegerAG: 22616.5, fiiliAG: 17302, pikKisi: 77, toplamKisi: 230, vinc: '16 t + 14 t + 18 t kule vinç (20 kira ayı)',
  gruplar: [
    ['Personel, işçilik ve barınma', 98043871.48], ['Vinç maliyetleri', 8382500], ['KKD, koğuş ve belgeler', 1559650], ['Ekipman ve makine', 2995000], ['Vergi ve tahakkuk', 5741562.24],
  ],
  esdegerKirilim: [['Çelik normal mesai', 14914], ['Çelik Pazar (×1,5)', 3582], ['Çelik ilave saat', 1331], ['Vinç operatörü normal (×1,5)', 1311], ['Vinç operatörü mesai (×2)', 568.5], ['İSG uzmanları', 416], ['Haritacı', 312], ['Forklift operatörü', 182]],
  aksama: { toplam: 140, taseron: 31, harici: 109, nedenler: [['Hava', 56], ['Malzeme / imalat', 34], ['Vinç kurulum', 14], ['Bayram / tatil', 12], ['Vinç arıza', 7], ['Taşeron bıraktı', 9], ['Diğer harici', 7], ['Operatör evrakı', 1]] },
  duraklamaKesinti: { gun: 31, esdegerAG: -1403.5, tl: -4318461.54 },
};
