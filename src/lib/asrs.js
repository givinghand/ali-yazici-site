// ASRS Anahtar Teslim Hesap Motoru — AKY v9 Excel modelinin birebir JavaScript karşılığı.
// Sayfalar: "Veri Girişi" (girdi), "Arka Hesap Kitap" (katsayılar/listeler), "BOQ" (cetvel), "Özet".
// Excel'deki "EKSİK VERİ" / "EKSİK FİYAT" metin değerleri burada da aynı metinlerle taşınır.

export const EKSIK = 'EKSİK VERİ';
export const EKSIK_F = 'EKSİK FİYAT';
const num = (v) => typeof v === 'number' && Number.isFinite(v);
const N = (v) => (num(v) ? v : 0);
// Excel ROUND: sıfırdan uzağa yuvarlama
const xround = (v, d = 0) => { const p = 10 ** d; const s = Math.sign(v); return (s * Math.round(Math.abs(v) * p + 1e-9)) / p; };
const roundup = (v) => (v >= 0 ? Math.ceil(v - 1e-12) : -Math.ceil(-v - 1e-12));
// Excel'de metin içeren aritmetik #DEĞER! verir; burada NaN olarak taşınır
const ar = (v) => (num(v) ? v : NaN);

// ---------------------------------------------------------------- Listeler (Arka Hesap Kitap L–S sütunları)
export const LISTS = {
  depoTipi: [['Palet ASRS (Standart)', 1], ['Mini-Load (Yoğun Parça)', 1.18], ['Tepsi / Kutu ASRS', 1.12], ['Mekikli / Shuttle Depo', 0.92], ['Konvansiyonel Yüksek Raf', 0.75]],
  koridor: [2, 3, 4, 5, 6, 8, 10, 12, 16],
  form: [['Dikdörtgen (Minhasız)', 1], ['Köşe Minhalı', 1.03], ['Çoklu Minha / L-Tipi', 1.06], ['Dikdörtgen — Mega Ölçek', 0.98]],
  deprem: [['Her Aksta (+%35)', 1.35], ['2 Aksta Bir (+%18)', 1.18], ['3 Aksta Bir (Standart)', 1], ['5 Aksta Bir (-%22)', 0.78], ['Deprem Modülü Yok (-%45)', 0.55]],
  // vardiya: [ad, çarpan formülü (P: parametreler), gece bayrağı]
  vardiya: [['Sadece Gündüz (Pazar Hariç)', () => 1, 0], ['Gündüz + Pazar Mesaisi (×1,5)', (P) => 1 + P.H7 * 0.5, 0], ['Çift Vardiya + Pazar + Ek Saat', (P) => 1 + P.H7 * 0.5 + P.H8, 1]],
  tufe: [['Canlı Endeks (Oto)', null], ['Baz (×1,00)', 1], ['+%15 Artış', 1.15], ['+%25 Artış', 1.25], ['+%35 Artış', 1.35], ['+%50 Artış', 1.5]],
  yiufe: [['Canlı Yİ-ÜFE (Oto)', null], ['Baz (×1,00)', 1], ['+%15 Artış', 1.15], ['+%25 Artış', 1.25], ['+%35 Artış', 1.35], ['+%50 Artış', 1.5]],
  kur: [['Canlı TCMB (Oto)', null], ['50,00 ₺ / €', 50], ['55,00 ₺ / €', 55], ['60,00 ₺ / €', 60], ['65,00 ₺ / €', 65], ['70,00 ₺ / €', 70]],
  celikSinif: [['S235JR (Standart Baz)', 1, 1350], ['S275JR (Orta Mukavemet)', 1.04, 1350], ['S355JR / MC (Yüksek Mukavemet)', 1.09, 1350], ['S420MC / S460 (Özel Çelik)', 1.16, 1350]],
  kaplama: [['Siyah / İşlemsiz (Baz)', 0, 'Kaplama yok'], ['Endüstriyel Boyalı / Epoksi', 180, 'Kumlama+astar+son kat'], ['Pregalvaniz (Sendzimir)', 140, 'Ön galvanizli'], ['Sıcak Daldırma Galvaniz (HDG)', 340, 'Daldırma galvaniz']],
  civata: [['8.8 Elektro Galvaniz', 65, 'Standart ASRS'], ['8.8 Sıcak Daldırma Galvaniz', 95, 'Korozyon dayanımlı'], ['10.9 Yüksek Mukavemet (HV)', 135, 'Yüksek tork/deprem'], ['Paslanmaz A2 / A4 (Inox)', 260, 'Hijyenik / soğuk hava']],
  tik: ['✓', '—'],
  konvTip: [['Palet Konveyörü (Ağır)', 1], ['Kutu / Koli (Hafif)', 0.65], ['Hibrit (Palet + Kutu)', 1.2]],
  transfer: [['Düşük — Az Asansör', 0.8], ['Standart Transfer', 1], ['Yoğun — Çoklu Sorter', 1.35]],
  crane: [['Tek Derinlikli (Single)', 1], ['Çift Derinlikli (Double)', 1.18], ['Yüksek Hızlı / Çift Mast', 1.32]],
  yazilim: [['Temel PLC + WCS', 0.7], ['Standart WCS + ERP', 1], ['Full WMS + WCS + İkiz', 1.45]],
  zemin: [['Standart Beton', 1], ['Yoğun Donatılı Beton', 1.25], ['Özel Kimyasal Ankraj', 1.4]],
  grout: [['Standart Ayak Groutu', 1], ['Yüksek Mukavemet + Deprem', 1.3], ['Grout Hariç (İşveren)', 0]],
  yangin: [['Sadece Tavan ESFR', 0.65], ['Tavan + Raf İçi (In-Rack)', 1], ['Yangın Hariç (İşveren)', 0]],
  iskra: [['Uzaktan / Kısmi Destek', 0.6], ['Standart Proje Yönetimi', 1], ['Tam Zamanlı Süpervizör', 1.4]],
  yogunluk: [['Düşük (×0,80)', 0.8], ['Standart (×1,00)', 1], ['Yoğun (×1,25)', 1.25]],
  kaynak: ['Tedarikçi Teklifi', 'Gerçekleşen (Önceki Proje)', 'Doğrulanmamış Tahmin', 'Girilmedi'],
  kar: [0, 5, 10, 15, 20, 25, 30, 35].map((k) => [`%${k} Kâr`, k / 100]),
  // Tevkifatlı seçeneklerde değer, yüklenicinin tahsil ettiği KDV oranıdır: %20 × (1 − tevkifat payı)
  kdv: [['%20 (Standart)', 0.2], ['%20 · 2/10 tevkifat (tahsil %16)', 0.16], ['%20 · 3/10 tevkifat (tahsil %14)', 0.14], ['%20 · 4/10 tevkifat, yapım işleri (tahsil %12)', 0.12], ['%20 · 5/10 tevkifat (tahsil %10)', 0.1], ['%20 · 7/10 tevkifat (tahsil %6)', 0.06], ['%20 · 9/10 tevkifat (tahsil %2)', 0.02], ['%10', 0.1], ['%10 · 4/10 tevkifat (tahsil %6)', 0.06], ['%1', 0.01], ['%0 (İstisna/İhracat)', 0]],
};

// ---------------------------------------------------------------- Arka Hesap Kitap G–K: fiziksel katsayılar ve tarifeler
// [anahtar, parametre, değer, birim, açıklama, kaynak durumu]
const ORJ = 'Orijinal model değeri — kaynak belirtilmemiş, doğrulanmalı';
export const PARAMS = [
  ['H5', 'Çelik Montaj Verimliliği', 3.15, 'AG/ton', 'Fiziksel kişi-gün / ton', ORJ],
  ['H6', 'Koridor Yoğunluğu Bazı', 900, 'ton/kor', 'Ölçek ağırlığı bazı', ORJ],
  ['H7', 'Pazar Fiili Payı', 0.138, '%', '×1,5 eşdeğer yevmiye', ORJ],
  ['H8', 'İlave Fazla Mesai Payı', 0.077, '%', 'Saatlik fazla mesai', ORJ],
  ['H9', 'Pik Kişi / 1.000 AG', 4.45, 'kişi', 'Pik saha mevcudu', ORJ],
  ['H10', 'Turnover Çarpanı', 3, '×', 'Toplam kişi ÷ pik kişi', ORJ],
  ['H11', 'Tork Cihazı / Pik Kişi', 1.05, 'ad/kişi', 'Yedekli tork cihazı', ORJ],
  ['H12', 'Koridor / Vinç Oranı', 2, 'kor/vinç', 'Her 2 koridora 1 vinç', ORJ],
  ['H13', 'Kule Vinç Op. AG / Vinç / Ay', 36, 'AG', 'Çift vardiya operatör AG', ORJ],
  ['H14', 'Kule Vinç Op. Ek Mesai Payı', 0.43, '%', 'Operatör fazla mesai', ORJ],
  ['H15', 'Standart Aylık Kapasite', 1440, 'AG/ay', 'Tahmini süre hesabı', ORJ],
  ['H16', 'Çelikçi Net Yevmiye [TL]', 80000 / 26, '₺/gün', 'TL × TÜFE', ORJ],
  ['H17', 'SGK + Yemek + Muhtasar [TL]', 26428 / 26 + 518 + 7970.56 / 26, '₺/gün', 'TL × TÜFE', ORJ],
  ['H18', 'Konaklama Günlük [TL]', 350, '₺/gün', 'TL × Yİ-ÜFE', ORJ],
  ['H19', 'KKD + Sağlık + MYK [TL]', 4900, '₺/kişi', 'TL × Yİ-ÜFE', ORJ],
  ['H20', 'IRATA + Kemer [EUR]', 50, '€/kişi', 'EUR × Kur', ORJ],
  ['H21', 'Tork Cihazı [EUR]', 1375, '€/ad', 'EUR × Kur', ORJ],
  ['H22', 'Kule Vinç Aylık Kira [EUR]', 4500, '€/vinç-ay', 'EUR × Kur', ORJ],
  ['H23', 'Kule Vinç Kurulum/Söküm [EUR]', 18000, '€/vinç', 'EUR × Kur', ORJ],
  ['H24', 'Mobil Vinç Aylık (Op.Dahil) [EUR]', 15500, '€/vinç-ay', 'EUR × Kur', ORJ],
  ['H25', 'Kule Vinç Op. Net Yevmiye [TL]', 120000 / 26, '₺/gün', 'TL × TÜFE', ORJ],
  ['H26', 'Destek (İSG/Harita/Fork) Ort. [TL]', 82000 / 26, '₺/gün', 'TL × TÜFE', ORJ],
  ['H27', 'Forklift Kira & Yakıt [EUR]', 1500, '€/ay', 'EUR × Kur', ORJ],
  ['H28', 'Genel Saha El Aletleri [EUR]', 1.8, '€/ton', 'Fiziksel tonaj bazlı', ORJ],
  ['H30', 'Karot Malzeme Birim [EUR]', 18, '€/ad', 'Kimyasal ankraj+tij', ORJ],
  ['H31', 'Karot İşçilik Birim [TL]', 950, '₺/ad', 'Delme+montaj (TL×TÜFE)', ORJ],
  ['H33', 'Grout Malzeme Birim [EUR]', 30, '€/ayak', 'Yüksek mukavemet harç', ORJ],
  ['H34', 'Grout İşçilik Birim [TL]', 850, '₺/ayak', 'Kalıp+döküm (TL×TÜFE)', ORJ],
  ['H36', 'Ray Malz.+İşçilik Birim [EUR]', 110, '€/mt', 'Ray+busbar+montaj', ORJ],
  ['H37', 'Stacker Crane Baz [EUR]', 380000, '€/crane', 'Tek derinlikli palet baz', ORJ],
  ['H38', 'Konveyör Baz Birim [EUR/mt]', 1650, '€/mt', 'Palet konveyörü baz €/mt', ORJ],
  ['H39', 'Yazılım Baz (WMS/WCS/PLC) [EUR]', 120000, '€/proje', 'Ana lisans+mimari', ORJ],
  ['H40', 'Yazılım Koridor Başı [EUR]', 22000, '€/kor', 'Crane entegrasyon', ORJ],
  ['H41', 'İskra Danışmanlık Baz [EUR/ay]', 14000, '€/ay', 'Standart PY aylık', ORJ],
  ['H42', 'Elektrik & Pano / Koridor [EUR]', 48000, '€/kor', 'OG/AG pano+kablolama', ORJ],
  ['H43', 'Yangın & Sprinkler Baz [EUR/m²]', 65, '€/m²', 'Tavan+Raf içi baz', ORJ],
  ['H44', 'Lojistik & Nakliye [EUR]', 55, '€/ton', 'Sevkiyat+gümrük', ORJ],
  ['H45', 'Test, Devreye Alma & Eğitim [EUR]', 18000, '€/kor', 'FAT/SAT+eğitim', ORJ],
  ['H46', 'Genel Gider, Sigorta & Risk', 0.05, '%', 'CAR/EAR+beklenmeyen', ORJ],
  ['H47', 'Konaklama Kurulum / Pik Kişi [TL]', 4000, '₺/kişi', 'TL × Yİ-ÜFE', 'Orijinal model formülünden ayrıştırıldı (E32:E36) — doğrulanmalı'],
];
export const defaultParams = () => Object.fromEntries(PARAMS.map((p) => [p[0], p[2]]));

// Çelik montaj 5 alt ekip (Arka Hesap Kitap A32:B36)
export const EKIPLER = [
  ['1. Sıkım Tezgahta Modül Montajı (Tork ✓)', 0.28],
  ['2. Atılan Modüllerin Arasını Ören (Deprem, Yüks. ✓)', 0.3],
  ['3. Cıvata Tamamlama & Sıkım (Tork ✓, Yüks. ✓)', 0.2],
  ['4. Ayak Harita Kontrolü & Ön Hazırlık', 0.1],
  ['5. Modül Montajı Ayak Toplama Tezgahı', 0.12],
];

// BOQ kalemleri: poz, ad, birim, kategori
export const KALEMLER = [
  ['1.01', 'Çelik Malzeme (İmalat + Kaplama + Cıvata)', 'ton', 1],
  ['1.02', 'Çelik Montaj İşçiliği (Ekip + Vinç + Sarf)', 'kişi-gün', 1],
  ['2.01', 'Stacker Crane (Koridor Başı)', 'adet', 2],
  ['2.02', 'Konveyör Sistemleri', 'mt', 2],
  ['2.03', 'Zemin Rayı & Busbar (Malzeme + Montaj)', 'mt', 2],
  ['2.04', 'Elektrik, Pano & Saha Kablolama', 'koridor', 2],
  ['3.01', 'Karot Malzeme (Kimyasal Ankraj)', 'adet', 3],
  ['3.02', 'Karot İşçilik (Delme + Montaj)', 'adet', 3],
  ['3.03', 'Grout Malzeme', 'ayak', 3],
  ['3.04', 'Grout İşçilik', 'ayak', 3],
  ['3.05', 'Yangın Algılama & Sprinkler (ESFR / In-Rack)', 'm²', 3],
  ['3.06', 'Rack-Clad Zarf (Çatı + Cephe)', 'm²', 3],
  ['4.01', 'Yazılım (WMS / WCS / PLC)', 'koridor', 4],
  ['4.02', 'Mühendislik & Statik Proje', 'paket', 4],
  ['4.03', 'İskra Danışmanlık (PY & Süpervizörlük)', 'ay', 4],
  ['4.04', 'Lojistik, Nakliye, FAT/SAT & Devreye Alma', 'ton', 4],
  ['4.05', 'Genel Gider, Sigorta & Risk', 'paket', 4],
];
export const KATEGORILER = ['1. Çelik yapı', '2. Otomasyon & konveyör', '3. İnşaat, zarf & yangın', '4. Yazılım, mühendislik, yönetim & risk'];

// Excel dosyasındaki varsayılan girdiler ("Veri Girişi" sayfası)
export const defaultInputs = () => ({
  depoTipi: 'Palet ASRS (Standart)', koridor: 4, form: 'Dikdörtgen (Minhasız)',
  tufe: 'Canlı Endeks (Oto)', yiufe: 'Canlı Yİ-ÜFE (Oto)', kur: 'Canlı TCMB (Oto)', vardiya: 'Çift Vardiya + Pazar + Ek Saat',
  tonaj: 3000, celikSinif: 'S355JR / MC (Yüksek Mukavemet)', kaplama: 'Pregalvaniz (Sendzimir)', civata: '8.8 Elektro Galvaniz',
  deprem: '3 Aksta Bir (Standart)', kuleVinc: '✓', mobilVinc: '—',
  konvMt: 350, konvTip: 'Palet Konveyörü (Ağır)', transfer: 'Standart Transfer', crane: 'Tek Derinlikli (Single)', yazilim: 'Standart WCS + ERP',
  zemin: 'Standart Beton', grout: 'Standart Ayak Groutu', yangin: 'Tavan + Raf İçi (In-Rack)', iskra: 'Standart Proje Yönetimi', konaklama: '—',
  L: null, W: null, H: null, ray: null, palet: null, ayak: null, ankraj: null, zarf: null, muh: null,
  kalem: KALEMLER.map((k) => ({ aktif: '✓', yog: 'Standart (×1,00)', kaynak: k[0] === '3.06' || k[0] === '4.02' ? 'Girilmedi' : 'Doğrulanmamış Tahmin' })),
  kar: 0, kdv: '%20 (Standart)',
});

// Endeksler (Arka Hesap Kitap A5:D10). Canlı veriler market nesnesinden gelir.
export const defaultIndex = () => ({ tufeBaz: 100, tufeGuncel: 100, yiufeBaz: 100, yiufeGuncel: 100, asgariBaz: 100, asgariGuncel: 100, eurCanli: null, eurSon: null });
// Katsayı tablosundaki TL tarifelerin fiyat ayı. Endeks oranları bu aydan son yayımlanan aya kadar otomatik uygulanır.
export const MODEL_BAZ_AY = '2026-11';

const look = (list, key, col = 1) => { const r = list.find((x) => x[0] === key); if (!r) throw new Error(`Listede yok: ${key}`); return r[col]; };

export function compute(I, P = defaultParams(), X = defaultIndex()) {
  const A = {}; // Arka Hesap Kitap ara değerleri
  // Endeksler
  A.D5 = X.tufeGuncel / X.tufeBaz;
  A.D6 = X.yiufeGuncel / X.yiufeBaz;
  A.D7 = X.asgariGuncel / X.asgariBaz;
  A.D8 = 0.5 * A.D5 + 0.5 * A.D7;
  A.C9 = num(X.eurSon) ? X.eurSon : EKSIK; // canlı kur alınamazsa son yayımlanan TCMB bülteni
  A.C10 = num(X.eurCanli) ? X.eurCanli : A.C9;
  A.D9 = A.C10;
  A.kurCanli = num(X.eurCanli);

  A.V5 = look(LISTS.depoTipi, I.depoTipi);
  A.W5 = I.tonaj * P.H5;
  A.V6 = `${I.koridor * 2} Raf`;
  A.W6 = look(LISTS.celikSinif, I.celikSinif);
  A.V7 = N(I.L) > 0 && N(I.W) > 0 ? I.L * I.W : EKSIK;
  A.W7 = look(LISTS.kaplama, I.kaplama);
  const tufeV = look(LISTS.tufe, I.tufe);
  A.V8 = tufeV === null ? A.D8 : tufeV;
  A.W8 = look(LISTS.civata, I.civata);
  const yiufeV = look(LISTS.yiufe, I.yiufe);
  A.V9 = yiufeV === null ? A.D6 : yiufeV;
  A.W9 = look(LISTS.deprem, I.deprem);
  const kurV = look(LISTS.kur, I.kur);
  A.V10 = kurV === null ? A.D9 : kurV;
  A.W10 = Math.max(1, roundup(I.koridor / P.H12));
  const vr = LISTS.vardiya.find((x) => x[0] === I.vardiya);
  A.V11 = vr[1](P);
  const gece = vr[2] === 1;
  A.W11 = look(LISTS.celikSinif, 'S235JR (Standart Baz)', 2) * A.W6 + A.W7 + A.W8;
  A.V15 = look(LISTS.konvTip, I.konvTip);
  A.V16 = look(LISTS.transfer, I.transfer);
  A.V14 = P.H38 * A.V15 * A.V16;
  A.W14 = look(LISTS.zemin, I.zemin);
  A.W15 = look(LISTS.grout, I.grout);
  A.W16 = P.H43 * look(LISTS.yangin, I.yangin);
  A.V17 = P.H37 * look(LISTS.crane, I.crane) * A.V5;
  A.W17 = P.H41 * look(LISTS.iskra, I.iskra);
  A.V18 = look(LISTS.yazilim, I.yazilim);
  A.B42 = look(LISTS.form, I.form);
  A.B43 = A.V5 * A.B42 * (0.7 + 0.3 * ((I.koridor * P.H6) / Math.max(I.tonaj, 1)));

  // Çelik montaj ekipleri
  const V8 = ar(A.V8), V9 = ar(A.V9), V10 = ar(A.V10);
  const konak = I.konaklama === '✓';
  A.ekip = EKIPLER.map(([ad, pay], i) => {
    let C = I.tonaj * P.H5 * A.B43 * pay;
    if (i === 1) C *= A.W9;
    const D = Math.max(1, xround((C / 1000) * P.H9));
    let E = (C * A.V11 * P.H16 + C * P.H17) * V8 + xround(D * P.H10) * P.H19 * V9 + (konak ? (C * P.H18 + D * P.H47) * V9 : 0);
    if (i === 0) E += Math.max(1, xround(D * P.H11)) * P.H21 * V10;
    if (i === 1) E += xround(D * P.H10) * P.H20 * V10;
    if (i === 2) E += Math.max(1, xround(D * P.H11)) * P.H21 * V10 + xround(D * P.H10) * P.H20 * V10;
    return { ad, pay, C, D, E };
  });
  A.C40 = A.ekip.reduce((s, e) => s + e.C, 0);
  A.D40 = A.ekip.reduce((s, e) => s + e.D, 0);
  A.W18 = Math.max(3, xround(A.C40 / P.H15));
  const opAG = I.kuleVinc === '✓' ? xround(A.W10 * A.W18 * P.H13 * (gece ? 1 : 0.55)) : 0;
  const destekAG = xround(A.W18 * 26 * (2 + (gece ? 0.35 : 0) + 0.6));
  const E37 = (I.kuleVinc === '✓' ? opAG * ((1 + (gece ? P.H14 : 0)) * P.H25 + P.H17) * V8 : 0)
    + destekAG * (P.H26 + P.H17) * V8 + Math.max(2, xround(A.W18 * 0.6)) * P.H27 * V10;
  A.ekip.push({ ad: 'Destek Kadroları (Vinç Op., İSG, Harita, Forklift)', pay: 1, C: opAG + destekAG, D: A.W18, E: E37 });
  const E38 = ((I.kuleVinc === '✓' ? A.W10 * A.W18 * P.H22 + A.W10 * P.H23 : 0) + (I.mobilVinc === '✓' ? A.W10 * A.W18 * P.H24 : 0)) * V10;
  A.ekip.push({ ad: 'Fiziksel Vinç Maliyeti (Kule / Mobil EUR→TL)', pay: A.W10, C: A.W10 * A.W18, D: A.V10, E: E38 });
  const E39 = I.tonaj * P.H28 * V10;
  A.ekip.push({ ad: 'Genel Saha El Aletleri (Tonaj × €/t)', pay: P.H28, C: I.tonaj, D: A.V10, E: E39 });
  A.E40 = A.ekip.reduce((s, e) => s + e.E, 0);

  // ------------------------------------------------ BOQ
  const kar = N(I.kar);
  const m = (i) => look(LISTS.yogunluk, I.kalem[i].yog);
  const safe = (fn) => { const v = fn(); return num(v) ? v : (typeof v === 'string' ? v : NaN); };
  const ayakAnk = N(I.ayak) > 0 && N(I.ankraj) > 0 ? I.ayak * I.ankraj : EKSIK;
  const ayakE = N(I.ayak) > 0 ? I.ayak : EKSIK;
  const zarfF = N(I.zarf) > 0 ? I.zarf : EKSIK_F;
  const muhF = N(I.muh) > 0 ? I.muh : EKSIK_F;
  const mulIfNum = (base, i) => (num(base) ? base * m(i) : base);
  const rows = [];
  const E = [
    I.tonaj, A.C40, I.koridor, I.konvMt, N(I.ray) > 0 ? I.ray : EKSIK, I.koridor,
    ayakAnk, ayakAnk, ayakE, ayakE, A.V7,
    N(I.L) > 0 && N(I.W) > 0 && N(I.H) > 0 ? I.L * I.W + 2 * (I.L + I.W) * I.H : EKSIK,
    I.koridor, 1, A.W18, I.tonaj, 1,
  ];
  const G = [
    () => A.W11 * m(0),
    () => (N(E[1]) > 0 ? ((A.E40 / V10) * m(1)) / E[1] : 0),
    () => mulIfNum(A.V17, 2),
    () => mulIfNum(A.V14, 3),
    () => mulIfNum(P.H36, 4),
    () => mulIfNum(P.H42, 5),
    () => mulIfNum(P.H30 * A.W14, 6),
    () => mulIfNum(((P.H31 * A.W14 * V8) / V10), 7),
    () => mulIfNum(P.H33 * A.W15, 8),
    () => mulIfNum(((P.H34 * A.W15 * V8) / V10), 9),
    () => mulIfNum(A.W16, 10),
    () => mulIfNum(zarfF, 11),
    () => mulIfNum(((P.H39 / Math.max(I.koridor, 1)) + P.H40) * A.V18, 12),
    () => mulIfNum(muhF, 13),
    () => mulIfNum(A.W17, 14),
    // Excel formülündeki işlem önceliği korunmuştur: yoğunluk çarpanı yalnızca FAT/SAT terimine uygulanır
    () => P.H44 + ((I.koridor * P.H45) / Math.max(I.tonaj, 1)) * m(15),
    null, // 4.05 aşağıda
  ];
  const Hval = (i, g) => (I.kalem[i].aktif === '✓' && num(E[i]) && num(g) ? E[i] * g : 0);
  for (let i = 0; i < 16; i++) {
    const g = safe(G[i]);
    rows.push({ g, h: Hval(i, g) });
  }
  const g405 = rows.reduce((s, r) => s + r.h, 0) * P.H46 * m(16);
  rows.push({ g: g405, h: Hval(16, g405) });

  const boq = KALEMLER.map(([poz, ad, birim, kat], i) => {
    const { g, h } = rows[i];
    const k = I.kalem[i];
    const durum = k.aktif !== '✓' ? 'Kapsam Dışı' : (!num(E[i]) || !num(g) || N(E[i]) === 0 || N(g) === 0 ? EKSIK : k.kaynak);
    return {
      poz, ad: poz === '4.05' ? `Genel Gider, Sigorta & Risk (%${Math.round(P.H46 * 100)})` : ad, birim, kat,
      miktar: E[i], bf: g, tutar: h, teklifBf: num(g) ? g * (1 + kar) : g, teklif: h * (1 + kar),
      teklifTL: num(V10) ? h * (1 + kar) * V10 : 0, durum,
    };
  });
  const kat = [1, 2, 3, 4].map((c) => {
    const r = boq.filter((b) => b.kat === c);
    return { tutar: r.reduce((s, b) => s + b.tutar, 0), teklif: r.reduce((s, b) => s + b.teklif, 0), teklifTL: r.reduce((s, b) => s + b.teklifTL, 0) };
  });
  const G31 = kat.reduce((s, k) => s + k.tutar, 0);
  kat.forEach((k) => (k.pay = G31 > 0 ? k.tutar / G31 : 0));
  const kdvO = look(LISTS.kdv, I.kdv);
  const G32 = G31 * kar, G33 = G31 + G32, G34 = G33 * kdvO, G35 = G33 + G34;
  const tl = (v) => (num(V10) ? v * V10 : 0);
  const eksik = boq.filter((b) => b.durum === EKSIK).length;
  const dogrulanmis = G31 > 0 ? boq.filter((b) => b.durum === 'Tedarikçi Teklifi' || b.durum === 'Gerçekleşen (Önceki Proje)').reduce((s, b) => s + b.tutar, 0) / G31 : 0;
  const kontrol = eksik > 0 ? 'eksik' : Math.abs(kat.reduce((s, k) => s + k.teklif, 0) - G33) > 1 ? 'uyumsuz' : 'tam';

  return {
    A, boq, kat,
    toplam: { maliyet: G31, kar: G32, teklif: G33, kdv: G34, teklifKdv: G35, maliyetTL: tl(G31), karTL: tl(G32), teklifTL: tl(G33), kdvTL: tl(G34), teklifKdvTL: tl(G35), kdvOran: kdvO },
    gosterge: {
      tonaj: I.tonaj, adamGun: A.C40, sureAy: A.W18, koridor: I.koridor,
      birimM2: num(A.V7) ? G31 / A.V7 : EKSIK, tabanM2: A.V7,
      paletBasi: N(I.palet) > 0 ? G31 / I.palet : EKSIK, palet: I.palet,
      dogrulanmis, eksik, kontrol, kur: A.V10, kurKaynak: A.kurCanli ? 'TCMB canlı' : 'TCMB son bülten',
    },
  };
}
