// AS/RS hesap motoru: varsayımlar ve kabuller kütüphanesi.
// Kaynak: iki derleme.
//   U = saha maliyet icmali ve günlük puantaj derlemesi (kalibrasyon seti).
//   M = fiziksel oranlı TL/EUR fiyatlandırma modeli.
// Her kayıt: id, grup, ad (TR/EN), değer, birim, para birimi, fiyat ayı, güncelleme endeksi, durum, kaynak hücresi, açıklama.
// Durum: DOĞRULANMIŞ = fatura veya puantaj; KAYNAKLI = piyasa araştırması, teklif, yasal oran; KABUL = mühendislik kabulü.
// Endeks: fiyat ayından son yayımlanan aya kadar otomatik güncelleme. KARMA = %50 TÜFE + %50 brüt asgari ücret (M modelindeki formül).
//   TUFE = TCMB/TÜİK TÜFE; ASGARI = brüt asgari ücret; GENEL = Yİ-ÜFE genel; 24.1 = ana demir-çelik; 28 = makine ve ekipman;
//   28.22 = kaldırma ve taşıma ekipmanları; 19.2 = rafine petrol ürünleri. Endeksi olmayan kayıt (null) güncellenmez.

import { E } from '../lib/cumle.ts';

const U = (h) => `Saha maliyet icmali · ${h}`;
const M = (h) => `Fiyatlandırma modeli · ${h}`;
const D = 'DOĞRULANMIŞ', K = 'KAYNAKLI', KB = 'KABUL';
const BD = 'Bağımsız teknik denetim, Ara 2026 (parametrik kural ve fiyat kartı)';
const PT = 'Piyasa araştırması ve benzer proje teklifleri, Ara 2026 (referans proje tahmini)';

// [id, grup, ad, en, değer, birim, pb, ay, endeks, durum, kaynak, açıklama]
export const KABULLER = [
  // ---------------------------------------------------------------- Çelik montaj verimi ve ekip yapısı (fiziksel, enflasyondan bağımsız)
  ['F.agTon', 'Çelik montaj verimi', 'Çelik montaj verimi', 'Steel erection productivity', 3.15, 'kişi-gün/ton', null, '2026-12', null, D, M("Parametreler (Fiziksel)!B5"), 'Kalibrasyon seti puantajı: 17.302 fiili çelikçi kişi-günü ÷ 5.500 ton (5.000 t + 500 t artış) = 3,15 kişi-gün/t.'],
  ['F.pay.MO-01', 'Çelik montaj verimi', 'Ekip payı: sıkım tezgahında modül montajı', 'Crew share: module assembly on the jig', 0.28, 'pay', null, '2026-12', null, KB, M("Fiyatlandırma!C21"), 'Toplam çelik montaj kişi-gününün bu ekibe düşen payı.'],
  ['F.pay.MO-02', 'Çelik montaj verimi', 'Ekip payı: modüller arası ara örme', 'Crew share: infill between modules', 0.30, 'pay', null, '2026-12', null, KB, M("Fiyatlandırma!C22"), 'Deprem modül aralığı çarpanı yalnızca bu ekibe uygulanır.'],
  ['F.pay.MO-03', 'Çelik montaj verimi', 'Ekip payı: cıvata tamamlama ve sıkım', 'Crew share: bolt completion and torquing', 0.20, 'pay', null, '2026-12', null, KB, M("Fiyatlandırma!C23"), ''],
  ['F.pay.MO-04', 'Çelik montaj verimi', 'Ekip payı: harita kontrolü ve grout dökümü', 'Crew share: survey check and grouting', 0.10, 'pay', null, '2026-12', null, KB, M("Fiyatlandırma!C24"), ''],
  ['F.pay.MO-05', 'Çelik montaj verimi', 'Ekip payı: ayak toplama tezgahı', 'Crew share: upright assembly jig', 0.12, 'pay', null, '2026-12', null, KB, M("Fiyatlandırma!C25"), '5 ekibin payları toplamı 1,00.'],
  ['F.korTon', 'Çelik montaj verimi', 'Ölçek bazı: koridor başına tonaj', 'Scale base: tonnes per aisle', 900, 'ton/koridor', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B6"), 'Ölçek çarpanı = %70 + %30 × (koridor × 900 ÷ tonaj); oran 0,5–2 aralığında sınırlanır.'],
  ['F.craneKor', 'Çelik montaj verimi', 'Koridor başına istif makinesi', 'Stacker cranes per aisle', 1, 'adet/koridor', null, '2026-12', null, KB, 'Araç varsayımı', 'Tek derinlikli birim yük AS/RS\'te bu senaryoda her koridor için bir istif makinesi varsayıldı. Makine adedi girilmezse koridor sayısı kullanılır; transfer arabalı ya da çift derinlikli sistemlerde adedi girin.'],
  ['F.olcekAlt', 'Çelik montaj verimi', 'Ölçek oranı alt sınırı', 'Scale ratio lower bound', 0.5, '×', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Koridor başına tonaj çok yüksekse (koridor × 900 ÷ tonaj < 0,5) oran 0,5 alınır; verim en fazla %15 iyileşir.'],
  ['F.olcekUst', 'Çelik montaj verimi', 'Ölçek oranı üst sınırı', 'Scale ratio upper bound', 2, '×', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Koridor başına tonaj çok düşükse oran 2 alınır; kişi-gün en fazla %30 artar.'],
  ['F.tonAgirlik', 'Çelik montaj verimi', 'Ölçekte tonaj ağırlığı', 'Tonnage weight in scaling', 0.70, 'pay', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B17"), '%70 tonaj, %30 koridor ağırlığı.'],
  ['F.pikOran', 'Çelik montaj verimi', 'Pik / ortalama saha mevcudu', 'Peak / average site headcount', 1.39, '×', null, '2026-12', null, D, U('puantaj'), 'Kalibrasyon seti: pik ayında günlük ortalama 77 kişi ÷ ortalama 55,5 kişi (17.302 kişi-gün ÷ 12 ay ÷ 26 gün) = 1,39. Pik = kişi-gün ÷ (süre × 26) × 1,39; süre kısalırsa pik artar.'],
  ['F.devir', 'Çelik montaj verimi', 'Personel devir çarpanı', 'Staff turnover factor', 3, '×', null, '2026-12', null, D, M("Parametreler (Fiziksel)!B11"), 'Kalibrasyon seti: 12 aylık çelik montajda projeye girip çıkan 230 kişi ÷ pik 77 kişi = 2,99. Süreyle ölçeklenir: 1 + (3 − 1) × süre ÷ 12, en fazla 4.'],
  ['F.devirUst', 'Çelik montaj verimi', 'Personel devir çarpanı üst sınırı', 'Staff turnover factor cap', 4, '×', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Uzun projelerde devir çarpanı bu değerle sınırlanır.'],
  ['U.korTonUst', 'Tutarlılık', 'Koridor başına tonaj: üst uyarı sınırı', 'Tonnes per aisle: upper warning bound', 1500, 'ton/koridor', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Bunun üstünde vinç sayısı az, çelik montaj süresi uzun çıkar.'],
  ['U.pikVinc', 'Tutarlılık', 'Kule vinç başına en fazla pik kişi', 'Max peak headcount per tower crane', 45, 'kişi/vinç', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Kalibrasyon setinde 77 kişi ÷ 3 vinç ≈ 26 kişi/vinç. 45 üstü sahada kanca darboğazı ve güvenli çalışma alanı sorunu demektir.'],
  ['U.palTon', 'Tutarlılık', 'Ton başına palet pozisyonu aralığı', 'Pallet positions per tonne range', '4–20', 'palet/ton', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Kalibrasyon seti 10 palet/ton. Aralık dışı değerlerde tonaj ya da palet sayısını kontrol edin.'],
  ['F.kapasite', 'Çelik montaj verimi', 'Kule vinç başına aylık çelik montaj kapasitesi (çift vardiya)', 'Monthly erection capacity per tower crane (double shift)', 720, 'kişi-gün/vinç-ay', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B16"), 'Modeldeki 1.440 kişi-gün/ay ÷ 2 kule vinç (raylı vinç aks boyunca ilerler). Çelik montaj süresi = kişi-gün ÷ (vinç × 720 × vardiya profili payı), en az 3 ay. Yalnız gündüz: ÷ (1 + gece payı) ÷ (1 + Pazar payı); gündüz + Pazar: ÷ (1 + gece payı). Vinç kancası darboğazdır.'],
  ['F.minSure', 'Çelik montaj verimi', 'En kısa çelik montaj süresi', 'Minimum steel erection duration', 3, 'ay', null, '2026-12', null, KB, M("Fiyatlandırma!J12"), ''],
  ['F.pazarPay', 'Çelik montaj verimi', 'Pazar fiili çalışma payı', 'Sunday working share', 0.138, 'pay', null, '2026-12', null, D, M("Parametreler (Fiziksel)!B8"), 'Kalibrasyon seti puantajı: 2.388 Pazar kişi-günü ÷ 17.302 = 0,138. Pazar ×1,5 yevmiye.'],
  ['F.ekSaat', 'Çelik montaj verimi', 'İlave saatlik mesai payı', 'Additional overtime share', 0.077, 'pay', null, '2026-12', null, D, M("Parametreler (Fiziksel)!B9"), 'Kalibrasyon seti puantajı: 1.331 eşdeğer gün ÷ 17.302 = 0,077 (gece vardiyalı dönemde, günlerin yarısında 1 saat × 1,5).'],
  ['F.isGunu', 'Çelik montaj verimi', 'Aylık iş günü', 'Working days per month', 26, 'gün/ay', null, '2026-12', null, KB, U('I13:I28'), 'Aylık ücretler 26 iş gününe bölünerek yevmiyeye çevrildi.'],
  ['F.gecePay', 'Çelik montaj verimi', 'Gece vardiyalı ay payı', 'Share of months with night shift', 0.333, 'pay', null, '2026-12', null, KB, U('H22'), 'Kalibrasyon seti: 12 aylık çelik montajın 4 ayında gece vardiyası (A sınıfı ilave uzman 4 ay).'],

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

  // ---------------------------------------------------------------- İşçilik ücretleri (TL)
  ['L.yevmiye', 'İşçilik', 'Çelikçi net yevmiyesi', 'Steel erector net day rate', 80000 / 26, 'TL/kişi-gün', 'TL', '2026-07', 'KARMA', K, U('I14'), 'Piyasa araştırması ve saha taraması: 2026 ortalama net 80.000 TL/ay ÷ 26 iş günü. Yıl ortalaması olduğu için fiyat ayı Temmuz 2026.'],
  ['L.yevmiye2025', 'İşçilik', 'Çelikçi net yevmiyesi, 2025', 'Steel erector net day rate, 2025', (22104.67 * 2.85) / 26, 'TL/kişi-gün', 'TL', '2025-07', 'KARMA', K, U('I13'), '2025 net asgari ücret 22.104,67 TL × 2,85 ÷ 26. Referans; kaleme bağlı değil.'],
  ['L.sgk', 'İşçilik', 'SGK ve işsizlik primi', 'Social security and unemployment premium', 26428 / 26, 'TL/kişi-gün', 'TL', '2026-07', 'KARMA', K, U('I26'), '50.000 TL net maaşın 12 aylık ortalama brütü 68.201 TL × %38,75 = 26.428 TL/ay ÷ 26.'],
  ['L.gv', 'İşçilik', 'Gelir vergisi ve muhtasar yükü', 'Income tax and withholding', 7970.56 / 26, 'TL/kişi-gün', 'TL', '2026-07', 'KARMA', K, U('I60'), '50.000 TL net maaşın 12 aylık ortalama gelir ve damga vergisi 7.970,56 TL/ay ÷ 26.'],
  ['L.yemek', 'İşçilik', 'Personel yemeği', 'Staff meals', 518, 'TL/kişi-gün', 'TL', '2026-07', 'TUFE', K, U('I28'), 'Piyasa teklifi, Temmuz–Aralık 2026. İlk 12 ay 460 TL idi.'],
  ['L.yemek2025', 'İşçilik', 'Personel yemeği, Tem 2025 – Haz 2026', 'Staff meals, Jul 2025 – Jun 2026', 460, 'TL/kişi-gün', 'TL', '2025-07', 'TUFE', K, U('I27'), 'Referans; kaleme bağlı değil.'],
  ['L.konak', 'İşçilik', 'Koğuş ve konaklama', 'Dormitory and lodging', 350, 'TL/kişi-gün', 'TL', '2026-01', 'GENEL', K, U('I29'), 'İcmalde kapsam dışı (—) bırakılmış; çelikçi, vinç ve forklift operatörlerinin fiili günleriyle çarpılır.'],
  ['L.op', 'İşçilik', 'Kule vinç operatörü yevmiyesi', 'Tower crane operator day rate', 120000 / 26, 'TL/kişi-gün', 'TL', '2026-07', 'KARMA', K, U('I18'), 'Piyasa rayici 120.000 TL/ay ÷ 26.'],
  ['L.isgC', 'İşçilik', 'C sınıfı İSG uzmanı (gündüz)', 'Class C HSE specialist (day)', 80000, 'TL/ay', 'TL', '2026-07', 'KARMA', K, U('I21'), 'Tam zamanlı; piyasa ücreti.'],
  ['L.isgA', 'İşçilik', 'A sınıfı İSG uzmanı (gece vardiyası)', 'Class A HSE specialist (night shift)', 90000, 'TL/ay', 'TL', '2026-07', 'KARMA', K, U('I22'), 'Gece vardiyası olan aylarda.'],
  ['L.harita', 'İşçilik', 'Haritacı / ölçüm mühendisi', 'Surveyor / survey engineer', 80000, 'TL/ay', 'TL', '2026-07', 'KARMA', K, U('I23'), 'Tam zamanlı, piyasa ücreti.'],
  ['L.forkOp', 'İşçilik', 'Forklift operatörü', 'Forklift operator', 75000, 'TL/ay', 'TL', '2026-07', 'KARMA', K, U('I24'), 'Piyasa rayici.'],
  ['L.temizlik', 'İşçilik', 'Şantiye temizlik işçiliği', 'Site cleaning labour', 3200, 'TL/kişi-gün', 'TL', '2026-01', 'KARMA', KB, M("Parametreler (Fiziksel)!F45"), 'Ön kabul; teklif ve saha verisiyle teyit edilmeli.'],
  ['L.elDestek', 'İşçilik', 'Elektrik ve istif makinesi ön hazırlık işçiliği', 'Electrical / crane preparation labour', 4800, 'TL/kişi-gün', 'TL', '2026-01', 'KARMA', KB, M("Parametreler (Fiziksel)!F46"), 'Ön kabul; teklif ve saha verisiyle teyit edilmeli.'],
  ['F.temizlikAG', 'İşçilik', 'Temizlik verimi', 'Cleaning productivity', 6.5, 'kişi-gün / 1.000 m² / ay', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B20"), ''],
  ['F.elKor', 'İşçilik', 'Elektrik ve istif makinesi ön hazırlık', 'Electrical / crane preparation', 25, 'kişi-gün/makine', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B21"), ''],

  // ---------------------------------------------------------------- Vinç (faturalar ve teklifler)
  ['V.vincEsik', 'Vinç', '2. kule vinç için tonaj eşiği', 'Tonnage threshold for a second tower crane', 3000, 't', null, '2026-12', null, KB, 'Saha uygulaması: vinç raylı ya da yer değiştirerek aks boyunca ilerler', 'Tonaj eşiğin altındaysa 1, üstündeyse 2 kule vinç. Koridor sayısı ve bina boyu vinç sayısını değiştirmez.'],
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
  ['V.opAG', 'Vinç', 'Kule vinç operatörü kişi-günü (çift vardiya)', 'Tower crane operator person-days (double shift)', 36, 'kişi-gün/vinç/ay', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B14"), 'Yalnız gündüz çalışmada %55 alınır.'],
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
  ['E.forkliftOran', 'Ekipman', 'Çelik montaj ayı başına forklift-ay', 'Forklift-months per erection month', 0.6, 'forklift-ay/ay', null, '2026-12', null, KB, M("Destek & İlave Ekipler!D10"), 'En az 2 forklift-ay. Kalibrasyon seti: 7 ay ÷ 12 ay = 0,58.'],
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
  ['G.rayPay', 'İlave disiplinler', 'Ray metrajında boyca toplam düşüm', 'Total length deduction for rail length', 2, 'm', null, '2026-12', null, KB, 'Kullanıcı kararı, 25 Ara 2026', 'Ray = koridor × (bina boyu − bu değer): baştan ve sondan 1’er m. Yalnız alt ray sayılır; üst kılavuz çelik imalatına ve tonaja dahildir.'],
  ['F.busKat', 'İlave disiplinler', 'Koridor hareket boyu metresi başına busbar', 'Busbar per metre of aisle travel', 1, 'm/m', null, '2026-12', null, KB, BD, ''],
  ['F.konsolAra', 'İlave disiplinler', 'Üst ray konsol aralığı', 'Top rail bracket spacing', 2.4, 'm', null, '2026-12', null, KB, BD, 'Ray konsolu = hareket boyu ÷ aralık.'],
  ['F.rayMontaj', 'İlave disiplinler', 'Raycı montajı', 'Rail installation', 65, 'EUR/m', 'EUR', '2026-01', null, KB, M("Parametreler (Fiziksel)!F43"), 'Ön kabul; teklif ve saha verisiyle teyit edilmeli.'],
  ['F.karotHat', 'İlave disiplinler', 'Raf hattı başına karot / ankraj', 'Core holes / anchors per rack line', 120, 'delik/hat', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B19"), 'Raf hattı = koridor × 2. Ayak sayısı varsa ayak × ankraj kullanılır.'],
  ['F.ankrajAyak', 'İlave disiplinler', 'Ayak başına ankraj', 'Anchors per upright', 4, 'adet', null, '2026-12', null, KB, 'Kullanıcı kararı, 25 Ara 2026', 'Ankraj deliği = ayak × bu değer; projede girilirse o kullanılır.'],
  ['F.karot', 'İlave disiplinler', 'Karot ve kimyasal ankraj işçiliği', 'Core drilling and chemical anchor labour', 1800, 'TL/delik', 'TL', '2026-01', 'GENEL', KB, M("Parametreler (Fiziksel)!F44"), 'Ön kabul; teklif ve saha verisiyle teyit edilmeli.'],

  // ---------------------------------------------------------------- Yerleşim çözücüsü: kapasite ve yükseklikten koridor, boy, en, kat ve tonaj
  // Aile: palet (palet AS/RS ve rack-clad), konv (konvansiyonel yüksek raf), shuttle, kutu (mini-load ve tepsi).
  ['G.katOto', 'Yerleşim', 'Kat sayısı girilmezse: palet rafında kat başına yükseklik', 'If levels are not entered: height per level in pallet racking', 2, 'm', null, '2026-12', null, KB, 'Kullanıcı kuralı, 23 Ara 2026', 'Kat = ⌊saçak yüksekliği ÷ 2⌋.'],
  ['G.altUst', 'Yerleşim', 'Raf altı ve üstü boşluk', 'Clearance below and above the racking', 1.5, 'm', null, '2026-12', null, KB, BD, 'Kat sayısı = ⌊(H − boşluk) ÷ kat aralığı⌋.'],
  ['G.dolu', 'Yerleşim', 'Kullanılabilir konum payı', 'Usable position share', 0.96, 'pay', null, '2026-12', null, KB, BD, 'Yangın boşluğu, kolon ve servis gözleri düşülür.'],
  ['G.onBolge', 'Yerleşim', 'Ön bölge (P&D, konveyör, bakım)', 'Front zone (P&D, conveyors, maintenance)', 10, 'm', null, '2026-12', null, KB, BD, 'Bilgi: raf binanın içinde ise P&D ve konveyör için ayrılan boy. Ray ve palet hesabında kullanılmaz.'],
  ['G.yan', 'Yerleşim', 'Yan duvar payı (2 yan toplamı)', 'Side wall allowance (both sides)', 3.6, 'm', null, '2026-12', null, KB, 'Kalibrasyon seti: 165 × 45 m, 6 koridor çift derinlikli Euro palet', 'Bina eni = koridor × koridor eni + 2 × koridor × derinlik × konum derinliği + (koridor − 1) × sırt sırta boşluk + yan pay. Referans projede 6 × 1,65 + 30 + 5 × 0,3 + 3,6 = 45 m. Ana hesap budur; girilen bina eni yalnız kontrol içindir.'],
  ['G.sirt', 'Yerleşim', 'Sırt sırta raf sıraları arası boşluk', 'Gap between back-to-back rack rows', 0.3, 'm', null, '2026-12', null, KB, 'FEM 10.2.08 (flue boşluğu)', 'Ortadaki her sırt sırta çiftte bir kez sayılır.'],
  ['G.enTol', 'Yerleşim', 'Girilen bina eni ile hesaplanan en arasında uyarı eşiği', 'Warning threshold between entered and calculated width', 0.1, 'pay', null, '2026-12', null, KB, BD, 'Fark bu payı aşarsa uyarı verilir; hesapta raf + koridor eni kullanılır.'],
  ['G.kor.eur', 'Yerleşim', 'Koridor eni: palet AS/RS, Euro palet (800 × 1200)', 'Aisle width: pallet AS/RS, Euro pallet (800 × 1200)', 1.65, 'm', null, '2026-12', null, KB, 'Kullanıcı kabulü, 25 Ara 2026: 1.500–1.800 mm', 'İstif makinesi mastı + palet eni + emniyet payı; aralığın ortası.'],
  ['G.kor.std', 'Yerleşim', 'Koridor eni: palet AS/RS, standart palet (1000 × 1200)', 'Aisle width: pallet AS/RS, standard pallet (1000 × 1200)', 1.85, 'm', null, '2026-12', null, KB, 'Kullanıcı kabulü, 25 Ara 2026: 1.700–2.000 mm', 'Daha geniş palet ve ağır yük şasisi; aralığın ortası. Palet tipi seçilmezse 2 değerin ortası alınır.'],
  ['G.gozK.eur', 'Yerleşim', 'Gözde palet: Euro palet', 'Pallets per bay: Euro pallet', 3, 'adet', null, '2026-12', null, KB, 'FEM 10.2.02', 'Göz sayısı girilirse kapasite = göz × gözdeki palet.'],
  ['G.gozK.std', 'Yerleşim', 'Gözde palet: standart palet', 'Pallets per bay: standard pallet', 2, 'adet', null, '2026-12', null, KB, 'FEM 10.2.02', ''],
  ['G.cep.std', 'Yerleşim', 'Raf boyunca palet aralığı: standart palet (1000 × 1200)', 'Pallet pitch along the rack: standard pallet (1000 × 1200)', 1.2, 'm/palet', null, '2026-12', null, KB, 'FEM 10.2.02 / FEM 9.831 açıklıkları', 'Gözde 2 palet: 2 × 1.000 mm + 3 × 100 mm açıklık + dikme.'],
  ['G.cep.eur', 'Yerleşim', 'Raf boyunca palet aralığı: Euro palet (800 × 1200)', 'Pallet pitch along the rack: Euro pallet (800 × 1200)', 0.95, 'm/palet', null, '2026-12', null, KB, 'FEM 10.2.02 / FEM 9.831 açıklıkları', 'Gözde 3 palet: 3 × 800 mm + 4 × 100 mm açıklık + dikme.'],
  ['G.boyPay', 'Yerleşim', 'Palet aralığı hesabında boyca toplam pay', 'Total length allowance in the pallet-range estimate', 1, 'm', null, '2026-12', null, KB, 'Kullanıcı kararı, 23 Ara 2026', 'Raf başta ve sonda bina duvarına kadar uzanır; yalnız toplam 1 m düşülür.'],
  ['G.Lmin', 'Yerleşim', 'En kısa bina boyu', 'Minimum building length', 25, 'm', null, '2026-12', null, KB, BD, ''],
  ['G.Lmax', 'Yerleşim', 'En uzun bina boyu', 'Maximum building length', 220, 'm', null, '2026-12', null, KB, BD, 'İstif makinesi hareket boyu ve çevrim süresi sınırı.'],
  ['G.Wmax', 'Yerleşim', 'En geniş bina eni', 'Maximum building width', 150, 'm', null, '2026-12', null, KB, BD, ''],
  ['G.Amax', 'Yerleşim', 'En fazla koridor', 'Maximum aisles', 24, 'adet', null, '2026-12', null, KB, BD, ''],
  ['G.Amax.konv', 'Yerleşim', 'En fazla koridor: konvansiyonel', 'Maximum aisles: conventional', 60, 'adet', null, '2026-12', null, KB, BD, 'Forkliftli depoda makine hareket boyu sınırı yok.'],
  ['G.Lmax.konv', 'Yerleşim', 'En uzun bina boyu: konvansiyonel', 'Maximum building length: conventional', 150, 'm', null, '2026-12', null, KB, BD, 'Forklift yürüme mesafesi sınırı.'],
  ['G.Wmax.konv', 'Yerleşim', 'En geniş bina eni: konvansiyonel', 'Maximum building width: conventional', 250, 'm', null, '2026-12', null, KB, BD, ''],
  ['G.hareketOran', 'Yerleşim', 'Pik saatte hareket / konum', 'Peak-hour moves per position', 150 / 55000, 'hareket/saat/konum', null, '2026-12', null, KB, 'Kalibrasyon seti: 55.000 konumda 150 hareket/saat', 'Pik hareket girilmezse kapasite × oran; küçük depoya büyük deponun hareketi yüklenmez.'],
  ['G.amacM2', 'Yerleşim', 'Seçim ölçütü: taban m² maliyeti', 'Selection criterion: cost per m² of footprint', 400, '€/m²', null, '2026-12', null, KB, BD, 'Çözücü koridor × makine maliyeti + alan × bu değer toplamı en küçük olan düzeni seçer.'],
  ['G.amacCift', 'Yerleşim', 'Seçim ölçütü: çift derinlikli ek maliyeti', 'Selection criterion: double-deep extra cost', 22000, '€/koridor', null, '2026-12', null, KB, BD, 'Teleskopik çatal farkı.'],
  ['G.onSure', 'Yerleşim', 'Çelik montaj öncesi tasarım ve imalat süresi', 'Design and fabrication time before erection', 6, 'ay', null, '2026-12', null, KB, 'Kalibrasyon seti: 18 ay proje − 12 ay çelik montaj', 'Toplam proje süresi = çelik montaj süresi + bu değer. Süre bölümünde bunun 1/4’ü montaj sonrası devreye almaya ayrılır (T.son).'],
  // ---------------------------------------------------------------- Süre ve hava: proje süresinin kırılımı ve zamansal sapma (src/lib/asrs-sure.js)
  ['T.son', 'Süre ve hava', 'Çelik montaj dışı sürenin montajdan sonraya kalan payı', 'Share of non-erection time that falls after erection', 0.25, 'pay', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Proje süresi − çelik montaj süresi: %75’i öncesinde (tasarım, ilk imalat, mobilizasyon), %25’i sonrasında (son koridorlar, devreye alma).'],
  ['T.tasarim', 'Süre ve hava', 'Tasarım ve onay: montaj öncesi sürenin payı', 'Design and approval: share of the pre-erection time', 0.5, 'pay', null, '2026-12', null, KB, 'Mühendislik kabulü', ''],
  ['T.imalatBas', 'Süre ve hava', 'İmalatın başlangıcı: montaj öncesi sürenin payı', 'Fabrication start: share of the pre-erection time', 0.35, 'pay', null, '2026-12', null, KB, 'Mühendislik kabulü', 'İmalat, tasarım bitmeden onaylı paketlerle başlar.'],
  ['T.imalatSon', 'Süre ve hava', 'İmalatın bitişi: çelik montaj süresinin payı', 'Fabrication end: share of the erection duration', 0.7, 'pay', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Sevkiyat montajla birlikte parti parti sürer.'],
  ['T.mob', 'Süre ve hava', 'Mobilizasyon ve kule vinç kurulumu', 'Mobilisation and tower crane set-up', 0.5, 'ay', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Çelik montajdan hemen önce; bu sürede montaj ilerlemez.'],
  ['T.srmAy', 'Süre ve hava', 'Koridor başına ray ve istif makinesi (ya da mekik) montajı', 'Rail and stacker crane (or shuttle) installation per aisle', 0.75, 'ay/adet', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Koridorlar sırayla teslim alınır; toplam, çelik montaj süresinin T.srmUst payını aşmaz.'],
  ['T.srmUst', 'Süre ve hava', 'Makine montajının üst sınırı: çelik montaj süresinin payı', 'Machine installation cap: share of the erection duration', 0.6, 'pay', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Koridor sayısı fazlaysa ekipler paralel çalışır.'],
  ['T.imalat', 'Süre ve hava', 'Kayıp: hatalı ya da geciken üretim ve malzeme', 'Loss: faulty or late fabrication and material', 11, '% iş günü', null, '2026-12', null, KB, 'Kalibrasyon seti aksama kaydı (140 gün)', '34 gün ÷ 312 iş günü (12 ay × 26).'],
  ['T.saha', 'Süre ve hava', 'Kayıp: mobilizasyon, vinç kurulumu ve söküm', 'Loss: mobilisation, crane set-up and dismantling', 4.5, '% iş günü', null, '2026-12', null, KB, 'Kalibrasyon seti aksama kaydı (140 gün)', '14 gün ÷ 312 iş günü.'],
  ['T.ariza', 'Süre ve hava', 'Kayıp: vinç arızası ve bakımı', 'Loss: crane breakdown and maintenance', 2, '% iş günü', null, '2026-12', null, KB, 'Kalibrasyon seti aksama kaydı (140 gün)', '7 gün ÷ 312 iş günü.'],
  ['T.tatil', 'Süre ve hava', 'Kayıp: bayram ve resmî tatil', 'Loss: public and religious holidays', 4, '% iş günü', null, '2026-12', null, KB, 'Kalibrasyon seti aksama kaydı (140 gün)', '12 gün ÷ 312 iş günü.'],
  ['T.taseron', 'Süre ve hava', 'Kayıp: taşeron, ekip ve evrak', 'Loss: subcontractor, crew and paperwork', 5.5, '% iş günü', null, '2026-12', null, KB, 'Kalibrasyon seti aksama kaydı (140 gün)', '9 + 7 + 1 = 17 gün ÷ 312 iş günü.'],
  ['T.telafi', 'Süre ve hava', 'Pazar mesaisi ve ek ekiple kapatılan kayıp', 'Losses recovered by Sunday work and extra crews', 50, '%', null, '2026-12', null, KB, 'Kalibrasyon seti puantajı', 'Kalibrasyon setinde Pazar ve ek saat mesaisi toplam çalışmanın %21,5’i, yaklaşık 67 iş günü; 140 günlük aksamanın yaklaşık yarısı.'],
  ['T.yagTam', 'Süre ve hava', 'Yağış: tam gün kayıp sınırı', 'Rain: full-day loss limit', 10, 'mm/gün', null, '2026-12', null, KB, 'Mühendislik kabulü', ''],
  ['T.yagYarim', 'Süre ve hava', 'Yağış: yarım gün kayıp sınırı', 'Rain: half-day loss limit', 2, 'mm/gün', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Islak çelikte cıvata sıkımı ve kaldırma yavaşlar.'],
  ['T.ruzTam', 'Süre ve hava', 'Rüzgâr: tam gün kayıp sınırı (günün en yüksek ortalaması)', 'Wind: full-day loss limit (highest mean of the day)', 14, 'm/s', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Yerden 10 m’de ölçülür; hamlesi yaklaşık 20 m/s (72 km/sa), kule vincin çalışmayı durdurduğu düzey.'],
  ['T.ruzYarim', 'Süre ve hava', 'Rüzgâr: yarım gün kayıp sınırı (günün en yüksek ortalaması)', 'Wind: half-day loss limit (highest mean of the day)', 10, 'm/s', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Geniş modüllerin kaldırılması durur.'],
  ['T.sicTam', 'Süre ve hava', 'Soğuk: gün boyu donda tam gün kayıp (en yüksek sıcaklık)', 'Cold: full-day loss when it stays frozen (daily maximum)', 0, '°C', null, '2026-12', null, KB, 'Mühendislik kabulü', ''],
  ['T.sicYarim', 'Süre ve hava', 'Soğuk: yarım gün kayıp (en düşük sıcaklık)', 'Cold: half-day loss (daily minimum)', -5, '°C', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Sabah buzlanması; işe öğleye doğru başlanır.'],
  ['G.aksAra', 'Yerleşim', 'Aks aralığı', 'Grid spacing', 5, 'm', null, '2026-12', null, KB, 'Kalibrasyon seti: 200 m boyda 40 aks', 'Aks sayısı = ⌈L ÷ aralık⌉.'],
  ['G.hacimTon', 'Yerleşim', 'Ton başına sevkiyat hacmi', 'Shipping volume per tonne', 8000 / 5500, 'm³/t', null, '2026-12', null, KB, 'Kalibrasyon seti: 8.000 m³ ÷ 5.500 t', 'Uzun profiller araç hacmini doldurur.'],
  ...[
    // aile, kat aralığı m, göz boyu m, gözde konum, koridor eni m, konum derinliği m, koridor başına makine maliyeti €, varsayılan yük kg, en yüksek H m
    ['palet', 'palet AS/RS', 'pallet AS/RS', 1.85, 2.85, 3, 1.7, 1.25, 400000, 1000, 45],
    ['konv', 'konvansiyonel', 'conventional', 2.0, 2.8, 2, 1.9, 1.25, 60000, 1000, 14],
    ['shuttle', 'shuttle', 'shuttle', 1.9, 1.4, 1, 1.6, 1.25, 150000, 1000, 35],
    ['kutu', 'mini-load ve tepsi', 'mini-load and tray', 0.45, 1.4, 2, 1.0, 0.7, 200000, 50, 25],
  ].flatMap(([a, tr, e, kat, goz, gozK, kor, derin, amac, yuk, hmax]) => [
    [`G.kat.${a}`, 'Yerleşim', `Kat aralığı: ${tr}`, `Level pitch: ${e}`, kat, 'm', null, '2026-12', null, KB, BD, ''],
    [`G.goz.${a}`, 'Yerleşim', `Göz boyu: ${tr}`, `Bay length: ${e}`, goz, 'm', null, '2026-12', null, KB, BD, ''],
    [`G.gozK.${a}`, 'Yerleşim', `Gözde yan yana konum: ${tr}`, `Positions side by side per bay: ${e}`, gozK, 'adet', null, '2026-12', null, KB, BD, ''],
    [`G.kor.${a}`, 'Yerleşim', `Koridor eni: ${tr}`, `Aisle width: ${e}`, kor, 'm', null, '2026-12', null, KB, BD, ''],
    [`G.derin.${a}`, 'Yerleşim', `Konum derinliği: ${tr}`, `Position depth: ${e}`, derin, 'm', null, '2026-12', null, KB, BD, 'Modül eni = koridor + 2 × derinlik × konum derinliği.'],
    [`G.amac.${a}`, 'Yerleşim', `Seçim ölçütü, koridor başına makine: ${tr}`, `Selection criterion, machinery per aisle: ${e}`, amac, '€/koridor', null, '2026-12', null, KB, BD, ''],
    [`G.yuk.${a}`, 'Yerleşim', `Varsayılan birim yük: ${tr}`, `Default unit load: ${e}`, yuk, 'kg', null, '2026-12', null, KB, BD, 'Birim yük girilmezse.'],
    [`G.Hmax.${a}`, 'Yerleşim', `Olağan en yüksek saçak: ${tr}`, `Usual maximum eaves height: ${e}`, hmax, 'm', null, '2026-12', null, KB, BD, 'Üstünde uyarı verilir.'],
  ]),

  // ---------------------------------------------------------------- Çelik ağırlığı (tonaj girilmezse)
  ['C.celik.rackclad', 'Çelik ağırlığı', 'Konum başına çelik: rack-clad (30 m, 1.000 kg)', 'Steel per position: rack-clad (30 m, 1,000 kg)', 5500 / 61560, 't/konum', null, '2026-12', null, D, 'Kalibrasyon seti: 5.500 t ÷ 61.560 göz konumu (165 × 45 m, 15 kat, Euro palet)', 'Raf ve bina taşıyıcısı birlikte.'],
  ['C.celik.palet', 'Çelik ağırlığı', 'Konum başına çelik: bina içi palet rafı (30 m, 1.000 kg)', 'Steel per position: in-building pallet racking (30 m, 1,000 kg)', (5500 / 61560) * 35 / 46, 't/konum', null, '2026-12', null, KB, BD, 'Rack-clad değerinin 35/46 katı (kabuk taşıyıcısı yok).'],
  ['C.celik.konv', 'Çelik ağırlığı', 'Konum başına çelik: konvansiyonel raf (30 m eşdeğeri)', 'Steel per position: conventional racking (30 m equivalent)', (5500 / 61560) * 35 / 46, 't/konum', null, '2026-12', null, KB, BD, ''],
  ['C.celik.shuttle', 'Çelik ağırlığı', 'Konum başına çelik: shuttle rafı (30 m eşdeğeri)', 'Steel per position: shuttle racking (30 m equivalent)', (5500 / 61560) * 1.1, 't/konum', null, '2026-12', null, KB, BD, 'Kanal rayları nedeniyle palet rafından ağır.'],
  ['C.celik.kutu', 'Çelik ağırlığı', 'Konum başına çelik: mini-load / tepsi (30 m, 1.000 kg eşdeğeri)', 'Steel per position: mini-load / tray (30 m, 1,000 kg equivalent)', 0.04, 't/konum', null, '2026-12', null, KB, BD, '50 kg kutuda yük üsteliyle yaklaşık 14 kg/konum.'],
  ['C.celikHUs', 'Çelik ağırlığı', 'Çelik ağırlığının yükseklik üsteli', 'Height exponent of steel weight', 0.45, '', null, '2026-12', null, KB, BD, 'Konum başına çelik × (H ÷ C.hRef)^üstel.'],
  ['C.celikYukUs', 'Çelik ağırlığı', 'Çelik ağırlığının yük üsteli', 'Load exponent of steel weight', 0.35, '', null, '2026-12', null, KB, BD, '× (yük ÷ 1.000 kg)^üstel.'],
  ['C.ssCelik', 'Çelik ağırlığı', 'Deprem rezervi: Ss başına çelik payı', 'Seismic reserve: steel share per Ss', 0.10, '1/g', null, '2026-12', null, KB, BD, 'Tasarım iddiası değil, belirsizlik rezervi: × (1 + pay × (Ss − 0,8)); 0,92–1,15 aralığında.'],
  ['C.ssRef', 'Çelik ağırlığı', 'Kalibrasyonun Ss değeri', 'Ss of the calibration', 0.8, 'g', null, '2026-12', null, KB, 'Kalibrasyon seti', ''],
  ['C.depIsPay', 'Çelik ağırlığı', 'Ara örme işçiliğinde deprem payı', 'Seismic share of infill labour', 0.45, 'pay', null, '2026-12', null, KB, PT, 'MO-02 = taban × ((1 − pay) + pay × deprem eforu). Deprem yoksa ara örme %55’e iner (eski "modül yok" kabulüyle aynı).'],
  ['C.depUs', 'Çelik ağırlığı', 'Deprem kolon aralığı üsteli', 'Seismic column spacing exponent', Math.log(3) / 2, '×', null, '2026-12', null, KB, 'Kullanıcı kararı, 25 Ara 2026', 'Deprem eforu ∝ e^(−üstel × (aralık − 2)): her kolonda 1,73, 2 kolonda bir 1 (referans proje), 3 kolonda bir 0,58, 5 kolonda bir 0,19. Aralık açıldıkça ağırlıklı düşer.'],
  ['C.depAdim', 'Çelik ağırlığı', 'Deprem kirişi ve çaprazı için yükseklik adımı', 'Height step for seismic beams and braces', 5, 'm', null, '2026-12', null, KB, 'Kullanıcı kararı, 25 Ara 2026', 'n = ⌈H ÷ adım⌉; modül başına 2n çapraz, n kiriş.'],
  ['C.depAgir', 'Çelik ağırlığı', 'Çapraz ve kirişin kolon bağlantısına göre işçilik ağırlığı', 'Labour weight of braces and beams versus a column tie', 3, '×', null, '2026-12', null, KB, 'Kullanıcı kararı, 25 Ara 2026', 'Eşdeğer bağlantı = 1 kolon bağlantısı + ağırlık × (çapraz + kiriş).'],
  ['C.depURef', 'Çelik ağırlığı', 'Referans: modül başına eşdeğer bağlantı', 'Reference: equivalent connections per module', 55, 'adet/modül', null, '2026-12', null, KB, PT, 'Kalibrasyon seti (30 m, kiriş ve çapraz var): 1 + 3 × (12 + 6) = 55.'],
  ['C.depHatRef', 'Çelik ağırlığı', 'Referans: raf sırası başına deprem hattı', 'Reference: seismic lines per rack row', 7 / 12, 'hat/sıra', null, '2026-12', null, KB, PT, '6 koridor: 12 raf sırası, 7 deprem hattı (2 kenar + 5 ortak).'],
  ['C.dep.bes', 'Çelik ağırlığı', 'Deprem modülü: 5 kolonda bir için en düşük Ss', 'Seismic module: lowest Ss for every 5th column', 0.25, 'g', null, '2026-12', null, KB, BD, 'Modül aralığı seçilmezse Ss\'den: < 0,25 yok · 0,25: 5 kolonda bir · 0,5: 3 kolonda bir · 1,0: 2 kolonda bir · 1,5: her aks.'],
  ['C.dep.uc', 'Çelik ağırlığı', 'Deprem modülü: 3 kolonda bir için en düşük Ss', 'Seismic module: lowest Ss for every 3rd column', 0.5, 'g', null, '2026-12', null, KB, BD, ''],
  ['C.dep.iki', 'Çelik ağırlığı', 'Deprem modülü: 2 kolonda bir için en düşük Ss', 'Seismic module: lowest Ss for every 2nd column', 1.0, 'g', null, '2026-12', null, KB, BD, ''],
  ['C.dep.her', 'Çelik ağırlığı', 'Deprem modülü: her kolon için en düşük Ss', 'Seismic module: lowest Ss for every column', 1.5, 'g', null, '2026-12', null, KB, BD, ''],

  // ---------------------------------------------------------------- Yükseklik etkisi (kalibrasyon 40 m'de; oranlar 40 m'ye göre normalize)
  ['C.hBaz', 'Yükseklik', 'Yükseklik etkisinin başladığı saçak', 'Eaves height where the height effect starts', 16, 'm', null, '2026-12', null, KB, BD, ''],
  ['C.hRef', 'Yükseklik', 'Kalibrasyon saçak yüksekliği', 'Calibration eaves height', 30, 'm', null, '2026-12', null, KB, 'Kalibrasyon seti', 'Çelik montaj verimi ve vinç fiyatları bu yükseklikte ölçüldü.'],
  ['C.moH', 'Yükseklik', 'Çelik montaj eforu: metre başına artış', 'Steel erection effort: increase per metre', 0.008, '1/m', null, '2026-12', null, KB, BD, 'Kişi-gün × (1 + 0,008 × max(H − 16, 0)) ÷ 40 m değeri.'],
  ['C.veH', 'Yükseklik', 'Kule vinç: metre başına fiyat artışı', 'Tower crane: price increase per metre', 0.012, '1/m', null, '2026-12', null, KB, BD, 'Kira, kurulum ve söküm × (1 + 0,012 × max(H − 16, 0)) ÷ 40 m değeri.'],
  ['C.sprAra', 'Yükseklik', 'Raf içi sprinkler hatları arası', 'Spacing of in-rack sprinkler lines', 10, 'm', null, '2026-12', null, KB, 'Kullanıcı kararı', 'Sprinkler hattı = ⌈raf üst kotu ÷ 10 m⌉, en az 2; raf üst kotu = kat sayısı × kat aralığı.'],
  ['C.sprMin', 'Yükseklik', 'En az raf içi sprinkler hattı', 'Minimum in-rack sprinkler lines', 2, 'hat', null, '2026-12', null, KB, 'Kullanıcı kararı', ''],

  // ---------------------------------------------------------------- Ölçek ve koşul kuralları: referans projede 1,00 verir, başka projede miktarı ve fiyatı taşır
  ['S.dumanAlan', 'Ölçek kuralları', 'Duman tahliye kapağı başına çatı alanı', 'Roof area per smoke vent', 695, 'm²/adet', null, '2026-12', null, KB, PT, 'Kapak sayısı = ⌈L × W ÷ alan⌉. Kesin sayı duman tahliye hesabından.'],
  ['S.kapiCevre', 'Ölçek kuralları', 'Kapı başına cephe çevresi', 'Wall perimeter per door', 80, 'm/adet', null, '2026-12', null, KB, PT, 'Kaçış ve servis kapıları çevreyle artar; en az 2.'],
  ['S.rampaHar', 'Ölçek kuralları', 'Rampa başına pik saat hareketi', 'Peak moves per dock', 37.5, 'hareket/saat', null, '2026-12', null, KB, PT, 'Rampa sayısı = ⌈pik hareket ÷ değer⌉.'],
  ['S.konturHar', 'Ölçek kuralları', 'Kontur istasyonu başına pik hareket', 'Peak moves per profile check', 75, 'hareket/saat', null, '2026-12', null, KB, PT, 'Her giriş hattında bir kontur kontrolü.'],
  ['S.pdKor', 'Ölçek kuralları', 'Koridor başına P&D istasyonu', 'P&D stations per aisle', 2, 'adet/koridor', null, '2026-12', null, KB, PT, 'Giriş ve çıkış.'],
  ['S.pdHar', 'Ölçek kuralları', 'P&D istasyonu başına pik hareket', 'Peak moves per P&D station', 30, 'hareket/saat', null, '2026-12', null, KB, PT, 'İstasyon sayısı = max(koridor × 2, ⌈pik hareket ÷ değer⌉).'],
  ['S.konvHarKor', 'Ölçek kuralları', 'Konveyörün tasarlandığı koridor başı hareket', 'Moves per aisle the conveyor is sized for', 25, 'hareket/saat', null, '2026-12', null, KB, PT, 'Konveyör = koridor × metraj × √(pik hareket ÷ (koridor × değer)), 1,0–1,6 arasında (yüksek harekette tampon ve döngü hatları).'],
  ['S.konvYukUs', 'Ölçek kuralları', 'Konveyör ve P&D fiyatının yük üssü', 'Load exponent of conveyor and P&D price', 0.3, '', null, '2026-12', null, KB, PT, 'Ağır yükte daha güçlü tahrik ve şasi: (yük ÷ 1.000 kg)^üs.'],
  ['S.trafoMakine', 'Ölçek kuralları', 'Trafo başına istif makinesi', 'Stacker cranes per transformer', 8, 'adet', null, '2026-12', null, KB, PT, 'Trafo sayısı = ⌈makine ÷ değer⌉.'],
  ['S.sprDonuk', 'Ölçek kuralları', 'Dondurucu depoda sprinkler çarpanı', 'Sprinkler factor in freezer stores', 1.35, '×', null, '2026-12', null, KB, PT, 'Islak sistem donar; kuru borulu ya da ön tepkili sistem.'],
  ['S.celikDonuk', 'Ölçek kuralları', 'Dondurucu depoda çelik kalite çarpanı', 'Steel grade factor in freezer stores', 1.03, '×', null, '2026-12', null, KB, PT, 'Düşük sıcaklık tokluğu (J2 alt sınıfı).'],
  ['S.formKose', 'Ölçek kuralları', 'Köşe minhalı binada çevre çarpanı', 'Perimeter factor, corner cut-out', 1.04, '×', null, '2026-12', null, KB, PT, 'Cephe ve oluk metrajı dikdörtgen çevreye göre.'],
  ['S.formCoklu', 'Ölçek kuralları', 'Çoklu minhalı / L tipi binada çevre çarpanı', 'Perimeter factor, multiple cut-outs / L-shape', 1.12, '×', null, '2026-12', null, KB, PT, ''],
  ['S.sureRef', 'Ölçek kuralları', 'Finansal kalemlerin referans proje süresi', 'Reference project duration for financial items', 18, 'ay', null, '2026-12', null, KB, PT, 'Teminat komisyonu, finansman ve eskalasyon proje süresiyle orantılı.'],

  // ---------------------------------------------------------------- İstif makinesi fiyatı ve çevrim süresi (FEM 9.851)
  ['C.srmEgim', 'İstif makinesi', 'Kaldırma yüksekliği metresi başına fiyat', 'Price per metre of lift height', 6800, 'EUR/m', 'EUR', '2026-12', null, KB, BD, 'Fiyat = taban + eğim × max(0, kaldırma − 10 m); kaldırma ≈ H − 2 m.'],
  ['C.srmCift', 'İstif makinesi', 'Çift derinlikli teleskopik çatal farkı', 'Double-deep telescopic fork premium', 22000, 'EUR/adet', 'EUR', '2026-12', null, KB, BD, ''],
  ['C.srmYukUs', 'İstif makinesi', 'Makine fiyatının yük üsteli', 'Load exponent of machine price', 0.25, '', null, '2026-12', null, KB, BD, '× (yük ÷ 1.000 kg)^üstel.'],
  ['C.srmSoguk', 'İstif makinesi', 'Soğuk depo makine çarpanı', 'Chilled-store machine factor', 1.06, '×', null, '2026-12', null, KB, BD, ''],
  ['C.srmDonuk', 'İstif makinesi', 'Dondurucu depo makine çarpanı', 'Freezer machine factor', 1.18, '×', null, '2026-12', null, KB, BD, ''],
  ['C.iklimDonuk', 'İstif makinesi', 'Dondurucu iklimlendirme çarpanı', 'Freezer refrigeration factor', 2, '×', null, '2026-12', null, KB, BD, 'RC-09 birim fiyatına; yalıtım kalınlığı ve kompresör gücü.'],
  ['C.vx', 'İstif makinesi', 'Yürüme hızı', 'Travel speed', 2.4, 'm/s', null, '2026-12', null, KB, BD, ''],
  ['C.ax', 'İstif makinesi', 'Yürüme ivmesi', 'Travel acceleration', 0.5, 'm/s²', null, '2026-12', null, KB, BD, ''],
  ['C.vy', 'İstif makinesi', 'Kaldırma hızı', 'Lift speed', 0.85, 'm/s', null, '2026-12', null, KB, BD, ''],
  ['C.ay', 'İstif makinesi', 'Kaldırma ivmesi', 'Lift acceleration', 0.4, 'm/s²', null, '2026-12', null, KB, BD, ''],
  ['C.tf', 'İstif makinesi', 'Çatal alma / bırakma süresi', 'Fork pick / drop time', 8, 's', null, '2026-12', null, KB, BD, 'Çift derinlikli rafta +C.tfCift.'],
  ['C.tfCift', 'İstif makinesi', 'Çift derinlikli çatal ek süresi', 'Double-deep fork extra time', 3, 's', null, '2026-12', null, KB, BD, ''],
  ['C.kullanim', 'İstif makinesi', 'Makine kullanım oranı', 'Machine utilisation', 0.83, 'pay', null, '2026-12', null, KB, BD, 'Saatlik hareket = 2 × 3.600 ÷ çift çevrim süresi × oran.'],
  ['C.qShuttle', 'İstif makinesi', 'Shuttle aracı saatlik hareketi', 'Shuttle vehicle moves per hour', 20, 'hareket/saat', null, '2026-12', null, KB, BD, 'Araç = max(koridor, ⌈pik hareket ÷ değer⌉).'],
  ['C.qLift', 'İstif makinesi', 'Shuttle asansörü saatlik hareketi', 'Shuttle lift moves per hour', 60, 'hareket/saat', null, '2026-12', null, KB, BD, 'Asansör = max(koridor, ⌈pik hareket ÷ değer⌉).'],

  // ---------------------------------------------------------------- Teklif kontrolleri
  ['U.karUst', 'Tutarlılık', 'Kâr oranı üst sınırı', 'Markup upper bound', 50, '%', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Üstü yazım hatası sayılır, hesaba katılmaz.'],
  ['U.kdvUst', 'Tutarlılık', 'KDV oranı üst sınırı', 'VAT upper bound', 30, '%', null, '2026-12', null, KB, 'Mühendislik kabulü', ''],
  ['U.kurGun', 'Tutarlılık', 'Kurun eskimiş sayıldığı gün', 'Days after which the rate is stale', 30, 'gün', null, '2026-12', null, KB, 'Mühendislik kabulü', ''],
  ['U.capraz', 'Tutarlılık', 'Paket çapraz kontrolü sapma sınırı', 'Package cross-check deviation bound', 1, 'pay', null, '2026-12', null, KB, BD, 'Elektrik, yazılım, test ve mühendislik grupları denetimin parametrik formülünden bu kadar saparsa uyarı.'],

  // ---------------------------------------------------------------- Belirsizlik bandı (düşük ve yüksek / baz). Varsayım fiyatlı kalemlere uygulanır;
  // kaynaklı fiyatta ±%10–15, doğrulanmış fiyatta ±%5 kullanılır. Oranlar denetimin düşük / baz / yüksek fiyat kartlarından.
  ...[
    ['ST', 'Çelik malzeme', 0.76, 1.31, '1.100 / 1.450 / 1.900 €/t'], ['LG', 'Nakliye ve lojistik', 0.8, 1.3, ''], ['SA', 'Saha altyapısı', 0.62, 1.81, 'radye 130 / 210 / 380 €/m²'],
    ['MO', 'Çelik montaj işçiliği', 0.69, 1.54, '45 / 65 / 100 €/kişi-gün'], ['VE', 'Vinç ve ekipman', 0.6, 2, '60 / 100 / 200 €/t'], ['RC', 'Bina kabuğu', 0.6, 1.6, 'çatı 45 / 75 / 120 €/m²'],
    ['MK', 'Mekanik ve otomasyon', 0.7, 1.45, 'konveyör 1.500 / 2.300 / 3.500 €/m'], ['EL', 'Elektrik', 0.8, 1.4, ''], ['YZ', 'Yazılım', 0.8, 1.5, ''], ['YG', 'Yangın', 0.57, 2, '40 / 70 / 140 €/m²'],
    ['TD', 'Test ve devreye alma', 0.8, 1.4, ''], ['MH', 'Mühendislik', 0.8, 1.4, ''], ['SG', 'Şantiye giderleri', 0.57, 1.67, '12 / 21 / 35 €/kişi-gün'], ['TS', 'Teslim sonrası', 0.8, 1.5, ''],
  ].flatMap(([g, ad, alt, ust, kart]) => [
    [`B.${g}.alt`, 'Belirsizlik bandı', `${ad}: düşük / baz`, `${g}: low / base`, alt, '×', null, '2026-12', null, KB, BD, kart ? `Kart: ${kart}.` : 'Kart yok; genel aralık.'],
    [`B.${g}.ust`, 'Belirsizlik bandı', `${ad}: yüksek / baz`, `${g}: high / base`, ust, '×', null, '2026-12', null, KB, BD, ''],
  ]),
  ['B.D', 'Belirsizlik bandı', 'Doğrulanmış fiyat sapması', 'Verified price deviation', 0.05, '±', null, '2026-12', null, KB, BD, 'Fatura, puantaj ya da sözleşmeli teklif.'],
  ['B.K', 'Belirsizlik bandı', 'Kaynaklı fiyat sapması', 'Sourced price deviation', 0.12, '±', null, '2026-12', null, KB, BD, 'Piyasa araştırması, katalog, yasal oran.'],

  // ---------------------------------------------------------------- Finansal
  ['N.damga', 'Finansal', 'Sözleşme damga vergisi', 'Contract stamp duty', 0.948, '%', null, '2026-12', null, K, '488 sayılı Damga Vergisi Kanunu, (1) sayılı tablo; ' + M("Parametreler (Fiziksel)!F24"), 'Binde 9,48.'],
  ['N.durus', 'Finansal', 'Taşeron kaynaklı duruş kesintisi', 'Subcontractor-caused stoppage deduction', -3.7, '%', null, '2026-12', null, KB, M("Parametreler (Fiziksel)!B22"), 'Kalibrasyon seti: taşeron kaynaklı 31 duruş günü = −1.403,5 eşdeğer gün. Opsiyonel.'],
  ['N.rezerv', 'Finansal', 'Yönetim rezervi', 'Management reserve', 5, '%', null, '2026-12', null, KB, 'Mühendislik kabulü', 'Maliyet temel çizgisinin yüzdesi. Adı konmamış riskler içindir; maliyete ve teklife girmez, yalnız proje bütçesinde gösterilir.'],
];


// ---------------------------------------------------------------- Referans proje: eksik kalan fiyat, oran ve girdiler
// Referans proje tam bir örnek olsun diye kütüphanede fiyatı olmayan her kaleme piyasa tahmini eklendi (Aralık 2026).
// Hepsi KABUL durumundadır: kendi teklif veya faturanızla değiştirin. EUR fiyatlar endekslenmez; TL fiyatlar TÜİK endeksiyle güncellenir.
const RF = (kod, grup, ad, en, deger, birim, pb, endeks, aciklama = '') => [`R.${kod}`, grup, ad, en, deger, birim, pb, '2026-12', endeks, KB, PT, aciklama];
// baz verilirse değer o proje faktörüyle çarpılır (ör. koridor başına 120 m busbar), böylece proje büyüdükçe girdi de büyür
const RX = (kod, key, ad, en, deger, birim, aciklama = '', baz = null) => [`X.${kod}.${key}`, 'Referans girdiler', ad, en, deger, birim, null, '2026-12', null, KB, PT, aciklama, baz];
const RP = (key, ad, en, deger, birim, aciklama = '') => [`P.${key}`, 'Referans proje', ad, en, deger, birim, null, '2026-12', null, KB, 'Referans proje tanımı', aciklama];
export const REFERANS_EK = [
  // Referans projenin kendisi (proje faktörleri boşken kullanılır)
  RP('depoTipi', 'Depo tipi', 'Warehouse type', 'rackclad', '', 'Palet AS/RS, rack-clad (raf binayı taşır, 18 m, 8 kat, Euro palet).'),
  RP('form', 'Bina formu', 'Building shape', 'dik', '', 'Dikdörtgen.'),
  RP('vardiyaProfil', 'Vardiya profili', 'Shift profile', 'cift', '', 'Çift vardiya, Pazar ve ek saat.'),
  RP('palet', 'Kapasite', 'Capacity', 12000, 'adet', 'Palet konumu. İsteğe bağlı: girilmezse yerleşimden aralık olarak hesaplanır.'),
  RP('H', 'Saçak yüksekliği', 'Eaves height', 18, 'm', 'Ana parametre: her projede kullanıcı girer. İstif makinesi fiyatı, cephe, montaj ve vinç eforu buna bağlıdır.'),
  RP('ankrajAyak', 'Ayak başına ankraj', 'Anchors per upright', 4, 'adet'),
  RP('ss', 'Ss spektral ivme', 'Ss spectral acceleration', 0.8, 'g', 'Orta–yüksek deprem bölgesi. Deprem modül aralığı, deprem bağlantısı ve çelik payı bundan türetilir.'),
  RP('sicaklik', 'Depo sıcaklığı', 'Storage temperature', 'ortam', '', 'Ortam sıcaklığı.'),

  // Satır girdileri
  RX('ST-01', 'fire', 'Kesim firesi', 'Cutting scrap', 3, '%'),
  RX('ST-03', 'pay', 'Yüzey işlemi uygulanan pay', 'Share receiving surface treatment', 100, '%', 'Pregalvaniz; tüm tonaj.'),
  RX('ST-04', 'oran', 'Ton başına bağlantı (cıvata seti)', 'Bolt sets per tonne', 70, 'adet/ton'),
  RX('LG-01', 'kap', 'Araç kapasitesi', 'Vehicle capacity', 24, 'ton'),
  RX('LG-01', 'hacim', 'Araç hacmi', 'Vehicle volume', 90, 'm³'),
  RX('LG-05', 'n', 'Ekipman sevkiyatı (makine başına)', 'Equipment shipments (per machine)', 2, 'sefer/makine', 'İstif makinesi, konveyör ve panolar; makine sayısıyla büyür.', 'd.makine'),
  RX('MO-06', 'kisi', 'Çelik montaj şefi ve formen', 'Erection manager and foremen', 5, 'kişi', '1 şef + 4 formen.'),
  RX('VE-04', 'gun', 'Mobil vinç günü (makine başına)', 'Mobile crane days (per machine)', 5, 'gün/makine', 'İstif makinesi ve ağır parça montajı.', 'd.makine'),
  RX('VE-05', 'adet', 'Manlift adedi', 'Aerial work platforms', 4, 'adet'),
  RX('RC-04', 'm', 'Oluk metrajı (bina boyu başına)', 'Gutter length (per building length)', 2.6, 'm/m', '2 uzun cephe ve iniş boruları.', 'L'),
  RX('RC-06', 'adet', 'Kapı adedi', 'Doors', 1, '×', 'Cephe çevresinden: S.kapiCevre.', 'd.kapiN'),
  RX('RC-07', 'adet', 'Duman tahliye kapağı', 'Smoke vents', 1, '×', 'Çatı alanından: S.dumanAlan.', 'd.dumanN'),
  RX('RC-08', 'adet', 'Rampa adedi', 'Loading docks', 1, '×', 'Pik hareketten: S.rampaHar.', 'd.rampaN'),
  RX('MK-04', 'm', 'Konveyör (koridor başına)', 'Conveyor (per aisle)', 50, 'm/koridor', 'Pik harekete göre düzeltilir: S.konvHarKor.', 'd.konvKor'),
  RX('MK-06', 'adet', 'P&D istasyonu', 'P&D stations', 1, '×', 'max(koridor × S.pdKor, ⌈pik hareket ÷ S.pdHar⌉).', 'd.pdN'),
  RX('MK-07', 'adet', 'Kontur kontrol istasyonu', 'Profile check stations', 1, '×', 'Pik hareketten: S.konturHar.', 'd.konturN'),
  RX('EL-01', 'adet', 'OG pano ve trafo', 'MV panel and transformer', 1, '×', 'Makine sayısından: S.trafoMakine.', 'd.trafoN'),
  RX('EL-02', 'adet', 'AG pano (makine başına)', 'LV panels (per machine)', 8 / 6, 'adet/makine', 'Makine başına bir pano + ortak dağıtım.', 'd.makine'),
  RX('EL-03', 'm', 'Kablo tavası (koridor boyu metresi başına)', 'Cable tray (per metre of aisle)', 2520 / 1128, 'm/m', 'Raf hattı boyunca 2 tava + koridor başı; koridor boyuyla büyür.', 'd.korUzun'),
  RX('EL-04', 'm', 'Saha kablolaması (koridor boyu metresi başına)', 'Field cabling (per metre of aisle)', 12000 / 1128, 'm/m', 'Güç ve kontrol kabloları; koridor boyuyla büyür.', 'd.korUzun'),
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
  RF('ST-05.2', 'Referans fiyatlar', 'Deprem bağlantısı (eşdeğer)', 'Seismic connection (equivalent)', 1.56, 'EUR/adet', 'EUR', null),
  RF('ST-05.3', 'Referans fiyatlar', 'Ray konsolu', 'Rail bracket', 30, 'EUR/adet', 'EUR', null),
  RF('ST-06', 'Referans fiyatlar', 'Yedek malzeme oranı', 'Spare material rate', 1.5, '%', null, null),
  RF('ST-07', 'Referans fiyatlar', 'Raf aksesuarları', 'Rack accessories', 25000 / 6, 'EUR/koridor', 'EUR', null),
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
  // İşçilik ve ekipman
  RF('MO-06', 'Referans fiyatlar', 'Çelik montaj şefi / formen', 'Erection manager / foreman', 110000, 'TL/kişi-ay', 'TL', 'KARMA'),
  RF('VE-04', 'Referans fiyatlar', 'Mobil vinç (50 t, operatörlü)', 'Mobile crane (50 t, with operator)', 30000, 'TL/gün', 'TL', 'GENEL'),
  RF('VE-05', 'Referans fiyatlar', 'Manlift kirası', 'Aerial platform rental', 45000, 'TL/adet-ay', 'TL', 'GENEL'),
  // Rack-clad kabuk
  RF('SA-07', 'Referans fiyatlar', 'Rack-clad radye temel (beton ve donatı)', 'Rack-clad raft foundation (concrete and reinforcement)', 210 * 55, 'TL/m²', 'TL', '23.63', 'Raf binayı taşıdığı için ağır radye. Kart: 130 / 210 / 380 €/m² (55 ₺/€).'),
  RF('RC-01', 'Referans fiyatlar', 'Çatı sandviç paneli (montajlı)', 'Roof sandwich panel (installed)', 75, 'EUR/m²', 'EUR', null, 'Kart: 45 / 75 / 120 €/m².'),
  RF('RC-02', 'Referans fiyatlar', 'Cephe sandviç paneli (montajlı)', 'Wall sandwich panel (installed)', 80, 'EUR/m²', 'EUR', null, 'Kart: 50 / 80 / 130 €/m².'),
  RF('RC-03', 'Referans fiyatlar', 'İlave yalıtım', 'Additional insulation', 8, 'EUR/m²', 'EUR', null),
  RF('RC-04', 'Referans fiyatlar', 'Oluk ve yağmur iniş', 'Gutter and downpipe', 900, 'TL/m', 'TL', 'GENEL'),
  RF('RC-05', 'Referans fiyatlar', 'LED aydınlatma', 'LED lighting', 600, 'TL/m²', 'TL', 'GENEL'),
  RF('RC-06', 'Referans fiyatlar', 'Seksiyonel / yangın kapısı', 'Sectional / fire door', 9000, 'EUR/adet', 'EUR', null),
  RF('RC-07', 'Referans fiyatlar', 'Duman tahliye kapağı', 'Smoke vent', 2500, 'EUR/adet', 'EUR', null),
  RF('RC-08', 'Referans fiyatlar', 'Rampa ve dock ekipmanı', 'Dock leveller and shelter', 6500, 'EUR/adet', 'EUR', null),
  RF('RC-09', 'Referans fiyatlar', 'İklimlendirme / soğutma', 'Climate control / refrigeration', 12, 'EUR/m³', 'EUR', null, 'Soğuk depo için. Dondurucuda C.iklimDonuk ile çarpılır. Kart: 6 / 12 / 28 €/m³.'),
  // Mekanik ve otomasyon
  RF('MK-01', 'Referans fiyatlar', 'İstif makinesi, 10 m kaldırma yüksekliğinde taban fiyat', 'Stacker crane, base price at 10 m lift height', 180000, 'EUR/adet', 'EUR', null, 'Yüksekliğe, yüke, raf derinliğine ve sıcaklığa göre C.srm* kabulleriyle büyür: 40 m saçakta yaklaşık 370.000 €. Kart: 150.000 / 180.000 / 240.000 €.'),
  RF('MK-02', 'Referans fiyatlar', 'İstif makinesi alt ray + üst kılavuz (ortalama)', 'Crane bottom rail + top guide (average)', 95, 'EUR/m', 'EUR', null, 'Alt ray 115 €/m ile üst kılavuz 75 €/m ortalaması; metraj 2 ray × koridor hareket boyu.'),
  RF('MK-03', 'Referans fiyatlar', 'Busbar', 'Busbar', 65, 'EUR/m', 'EUR', null, 'Kart: 40 / 65 / 120 €/m.'),
  RF('MK-04', 'Referans fiyatlar', 'Palet konveyörü', 'Pallet conveyor', 2300, 'EUR/m', 'EUR', null, 'Kart: 1.500 / 2.300 / 3.500 €/m.'),
  RF('MK-05', 'Referans fiyatlar', 'Transfer aracı', 'Transfer car', 90000, 'EUR/adet', 'EUR', null, 'Yalnız koridor değiştiren makinede. Kart: 40.000 / 90.000 / 160.000 €.'),
  RF('MK-05.lift', 'Referans fiyatlar', 'Shuttle asansörü (lift)', 'Shuttle lift', 110000, 'EUR/adet', 'EUR', null, 'Shuttle depoda koridor başına. Kart: 70.000 / 110.000 / 200.000 €.'),
  RF('MK-09.shuttle', 'Referans fiyatlar', 'Palet shuttle aracı', 'Pallet shuttle vehicle', 35000, 'EUR/adet', 'EUR', null, 'Kart: 20.000 / 35.000 / 60.000 €.'),
  RF('MK-09.kutu', 'Referans fiyatlar', 'Mini-load / tepsi istif makinesi (yaklaşık 20 m)', 'Mini-load / tray crane (about 20 m)', 140000, 'EUR/adet', 'EUR', null, 'Piyasa tahmini; kesin bedel için tedarikçi teklifi girin.'),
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
  RF('YG-01', 'Referans fiyatlar', 'Yangın algılama', 'Fire detection', 8, 'EUR/m²', 'EUR', null, 'Kart: 4 / 8 / 16 €/m².'),
  RF('YG-02', 'Referans fiyatlar', 'Raf içi sprinkler (bir sprinkler hattı)', 'In-rack sprinklers (one sprinkler line)', 15, 'EUR/m²·hat', 'EUR', null, 'Hat sayısı ⌈raf üst kotu ÷ 10 m⌉, en az 2; 30 m saçakta 3 hat × 15 = 45 €/m².'),
  RF('YG-03', 'Referans fiyatlar', 'Tavan ESFR', 'Ceiling ESFR', 22, 'EUR/m²', 'EUR', null),
  RF('YG-04', 'Referans fiyatlar', 'Oksijen azaltma', 'Oxygen reduction', 4, 'EUR/m³', 'EUR', null),
  RF('YG-05', 'Referans fiyatlar', 'Yangın suyu deposu ve pompa', 'Fire water tank and pumps', 8500000, 'TL/paket', 'TL', 'GENEL'),
  // Test ve devreye alma
  RF('TD-01', 'Referans fiyatlar', 'FAT', 'FAT', 30000, 'EUR/paket', 'EUR', null),
  RF('TD-02', 'Referans fiyatlar', 'SAT ve devreye alma', 'SAT and commissioning', 18000, 'EUR/makine', 'EUR', null),
  RF('TD-03', 'Referans fiyatlar', 'Eğitim', 'Training', 12000, 'EUR/paket', 'EUR', null),
  RF('TD-04', 'Referans fiyatlar', 'Dokümantasyon', 'Documentation', 15000, 'EUR/paket', 'EUR', null),
  RF('TD-05', 'Referans fiyatlar', 'As-built çizimler', 'As-built drawings', 250000, 'TL/paket', 'TL', 'GENEL'),
  RF('TD-06', 'Referans fiyatlar', 'Validasyon (IQ/OQ/PQ)', 'Validation (IQ/OQ/PQ)', 40000, 'EUR/paket', 'EUR', null),
  RF('TD-07', 'Referans fiyatlar', 'Tolerans ölçümü ve yük testi', 'Tolerance survey and load test', 50000, 'TL/koridor', 'TL', 'GENEL'),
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
  RF('FN-06', 'Referans fiyatlar', 'Diğer beklenmeyen giderler', 'Other contingencies', 0.5, '%', null, null, 'FN-10…13 ile birlikte toplam %3 beklenmeyen gider payı.'),
  RF('FN-10', 'Referans fiyatlar', 'Tasarım değişikliği ve metraj artışı', 'Design changes and quantity growth', 1, '%', null, null, 'Toplam %3 beklenmeyen gider payının içinden.'),
  RF('FN-11', 'Referans fiyatlar', 'Hatalı imalat ve yeniden işleme', 'Fabrication defects and rework', 0.5, '%', null, null, 'Toplam %3 beklenmeyen gider payının içinden.'),
  RF('FN-12', 'Referans fiyatlar', 'Hava, vinç ve bekleme kaynaklı gecikme', 'Delay from weather, cranes and waiting', 0.5, '%', null, null, 'Toplam %3 beklenmeyen gider payının içinden.'),
  RF('FN-13', 'Referans fiyatlar', 'Tedarik ve sevkiyat gecikmesi', 'Supply and delivery delay', 0.5, '%', null, null, 'Toplam %3 beklenmeyen gider payının içinden.'),
  RF('FN-14', 'Referans fiyatlar', 'Akreditif ve banka masrafları', 'Letter of credit and bank charges', 0.2, '%', null, null, 'Varsayılan kapalı.'),
  RF('MH-07', 'Referans fiyatlar', 'Merkez ofis genel gider payı', 'Head office overhead share', 4, '%', null, null, 'Varsayılan kapalı; kâr oranı genel gideri içeriyorsa açılmaz.'),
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
  ad: 'Palet AS/RS, çelik montajı', donem: '18 ay', tonaj: 5500, tonajNot: '5.000 t + 500 t artış',
  toplamTL: 116722583.72, esdegerAG: 22616.5, fiiliAG: 17302, pikKisi: 77, toplamKisi: 230, vinc: '16 t + 14 t + 18 t kule vinç (20 kira ayı)',
  gruplar: [
    ['Personel, işçilik ve barınma', 98043871.48], ['Vinç maliyetleri', 8382500], ['KKD, koğuş ve belgeler', 1559650], ['Ekipman ve makine', 2995000], ['Vergi ve tahakkuk', 5741562.24],
  ],
  esdegerKirilim: [['Çelik normal mesai', 14914], ['Çelik Pazar (×1,5)', 3582], ['Çelik ilave saat', 1331], ['Vinç operatörü normal (×1,5)', 1311], ['Vinç operatörü mesai (×2)', 568.5], ['İSG uzmanları', 416], ['Haritacı', 312], ['Forklift operatörü', 182]],
  aksama: { toplam: 140, taseron: 31, harici: 109, nedenler: [['Hava', 56], ['Malzeme / imalat', 34], ['Vinç kurulum', 14], ['Bayram / tatil', 12], ['Vinç arıza', 7], ['Taşeron bıraktı', 9], ['Diğer harici', 7], ['Operatör evrakı', 1]] },
  duraklamaKesinti: { gun: 31, esdegerAG: -1403.5, tl: -4318461.54 },
};

// Kaynak metninin İngilizcesi: Türkçe kaynak adı → çeviri anahtarı
const KAYNAK_EN = {
  'Araç varsayımı': 'Tool assumption', 'Mühendislik kabulü': 'Engineering assumption',
  'Saha uygulaması: vinç raylı ya da yer değiştirerek aks boyunca ilerler': 'Site practice: the crane advances along the grid lines on rails or by relocation',
  'Kullanıcı kuralı, 23 Ara 2026': 'Project rule, 23 Dec 2026', 'Kullanıcı kararı, 23 Ara 2026': 'Project decision, 23 Dec 2026', 'Kullanıcı kararı': 'Project decision', 'Kullanıcı kararı, 25 Ara 2026': 'Project decision, 25 Dec 2026', 'Kalibrasyon seti: 165 × 45 m, 6 koridor çift derinlikli Euro palet': 'Calibration set: 165 × 45 m, 6 aisles, double-deep, Euro pallets', 'FEM 10.2.08 (flue boşluğu)': 'FEM 10.2.08 (flue space)', 'Kullanıcı kabulü, 25 Ara 2026: 1.500–1.800 mm': 'Project assumption, 25 Dec 2026: 1,500–1,800 mm', 'Kullanıcı kabulü, 25 Ara 2026: 1.700–2.000 mm': 'Project assumption, 25 Dec 2026: 1,700–2,000 mm',
  'FEM 10.2.02 / FEM 9.831 açıklıkları': 'FEM 10.2.02 / FEM 9.831 clearances',
  'Kalibrasyon seti: 55.000 konumda 150 hareket/saat': 'Calibration set: 150 moves/h for 55,000 positions',
  'Kalibrasyon seti: 18 ay proje − 12 ay çelik montaj': 'Calibration set: 18-month project − 12 months of steel erection',
  'Kalibrasyon seti aksama kaydı (140 gün)': 'Calibration set lost-day record (140 days)', 'Kalibrasyon seti puantajı': 'Calibration set timesheet',
  'Kalibrasyon seti: 200 m boyda 40 aks': 'Calibration set: 40 grid lines over 200 m', 'Kalibrasyon seti: 8.000 m³ ÷ 5.500 t': 'Calibration set: 8,000 m³ ÷ 5,500 t',
  'Kalibrasyon seti: 5.500 t ÷ 61.560 göz konumu (165 × 45 m, 15 kat, Euro palet)': 'Calibration set: 5,500 t ÷ 61,560 rack positions (165 × 45 m, 15 levels, Euro pallets)',
  'Referans proje': 'Reference project', 'Kalibrasyon seti': 'Calibration set', 'Referans proje tanımı': 'Reference project definition',
  '488 sayılı Damga Vergisi Kanunu, (1) sayılı tablo; Fiyatlandırma modeli · Parametreler (Fiziksel)!F24': 'Turkish Stamp Duty Law no. 488, table 1; Pricing model · Parameters!F24',
  [BD]: 'Independent technical review, Dec 2026 (parametric rule and price card)',
  [PT]: 'Market survey and comparable project quotes, Dec 2026 (reference project estimate)',
};
const hucreEn = (h) => h.replace('Parametreler (Fiziksel)', 'Parameters').replace('Fiyatlandırma!', 'Pricing!').replace('Destek & İlave Ekipler', 'Support crews').replace('puantaj', 'timesheet');
export const kaynakEn = (k) => {
  const [ad, h] = String(k).split(' · ');
  return KAYNAK_EN[k] ?? (ad === 'Saha maliyet icmali' ? E`Site cost summary · ${hucreEn(h)}` : ad === 'Fiyatlandırma modeli' ? E`Pricing model · ${hucreEn(h)}` : k);
};
