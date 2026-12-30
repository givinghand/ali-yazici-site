// Sürüm kabul testleri. Fiyat ve endeks paketi 21.12.2026 değerlerinde sabittir (tests/veri); canlı veri değişince sonuçlar değişmez.
// Çalıştırma: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { hesapla, bosDurum, REFERANS_PROJE, endeksSeti, kapsamFarki, KALEMLER, yerlesim, ZORUNLU, KAPSAM_DISI, RISK_KOD, butceKat, finansal, yillikTufe } from '../src/lib/asrs-motor.js';
import { sureAnaliz, fazlar, havaAylari, gunKaybi } from '../src/lib/asrs-sure.js';
import { kabaYapi, KDV_SECENEK } from '../src/lib/kaba-yapi.js';
import { agirlikliPn, fiyatFarki, anEsas, dusukPn } from '../src/lib/fiyat-farki.js';
import { denetimBedeli, birimMaliyet, oranBul } from '../src/lib/yapi-denetim.js';
import { sayiOku } from '../src/lib/sayi.js';

const V = JSON.parse(readFileSync(new URL('./veri/fiyat-paketi-2026-12-21.json', import.meta.url)));
const X = endeksSeti(V.endeks, V.piyasa);
const yakin = (a, b, tol = 0.005) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b}`);
// Kural testleri büyük ölçekli sabit bir senaryoda çalışır (kalibrasyon ölçeği); sitede gösterilen referans proje A01 ve A10'da sınanır
const ANA = Object.freeze({ ...REFERANS_PROJE, palet: 55000, H: 30, koridor: 6, kat: 15, L: 165, W: 45, tonaj: 5500, ayak: 2448 });
const durum = (o = {}) => { const S = bosDurum(); Object.assign(S.proje, ANA, o); S.kur = { eurTl: 54.9999, usdTl: 51.4406, tarih: '2026-12-21', kaynak: 'TCMB' }; return S; };
const tutar = (S) => hesapla(S, X).toplam.maliyet.eur;
const satir = (S, k) => hesapla(S, X).satirlar.find((x) => x.kod === k);

const REF = 16799501.59;
test('A01 referans proje: 109 aktif satır (kapsam dışı işler kapalı), uyarısız', () => {
  const R = hesapla(durum(REFERANS_PROJE), X);
  assert.equal(R.kapsam.verili, 109); assert.equal(R.kapsam.toplam, 109);
  for (const k of KAPSAM_DISI) assert.equal(KALEMLER.find((r) => r.k === k).g, 'KD', k);
  for (const k of KAPSAM_DISI) assert.equal(R.satirlar.find((x) => x.kod === k).aktif, false); assert.deepEqual(R.anaEksik, []);
  yakin(R.toplam.maliyet.eur, 5331018.95);
  const Y = R.yerlesim; assert.deepEqual([Y.A, Y.d, Y.kat, Y.L, Y.W, Y.tonajBek, Y.ayakBek], [4, 2, 8, 100, 31.1, 927, 840]);
  assert.ok(Y.kapasite >= 12000 && !Y.sigmadi); assert.equal(R.uyarilar.length, 0);
  yakin(R.satirlar.reduce((a, x) => a + (x.tutar || 0), 0), R.toplam.maliyet.eur);
});
test('A10 referans proje tanımı: 100 × 31 × 18 m, 4 koridor ve 4 makine, 950 t, Euro palet 12.000, deprem 2 kolonda bir, kiriş ve çapraz var', () => {
  assert.deepEqual({ ...REFERANS_PROJE }, { depoTipi: 'rackclad', derinlik: 'cift', paletTip: 'eur', palet: 12000, H: 18, koridor: 4, kat: 8, L: 100, W: 31, tonaj: 950, ayak: 1000, deprem: 'iki', depKiris: true, depCapraz: true });
  const R = hesapla(durum(REFERANS_PROJE), X);
  assert.equal(R.turetilen.crane, 4); assert.equal(R.turetilen.depHat, 5);
  assert.equal(R.uyarilar.length, 0); assert.ok(!('palet' in R.turetilenProje) && !('deprem' in R.turetilenProje));
  assert.ok(R.paletAralik === null || R.paletAralik === undefined); assert.ok(R.yerlesim.aralik.eur >= 12000); // Euro palette 12.000 sığar
});
test('A00 ana parametrelerden biri eksikse hesap yapılmaz', () => {
  for (const k of ZORUNLU) {
    const S = durum(); S.proje[k] = typeof ANA[k] === 'string' ? '' : null; const R = hesapla(S, X);
    assert.deepEqual(R.anaEksik, [k]); assert.equal(R.toplam.maliyet.eur, 0); assert.equal(R.hesaplanmadi, true);
    assert.ok(R.kilit.neden.includes('ana')); assert.ok(R.satirlar.every((x) => !isFinite(x.tutar) || x.tutar === null));
  }
  const B = hesapla(bosDurum(), X); assert.equal(B.anaEksik.length, ZORUNLU.length); assert.equal(B.toplam.maliyet.eur, 0);
});test('A02 koridor 6 → 8 → 6 ve elle 7 makine', () => {
  const S = durum(); S.proje.koridor = 8; yakin(tutar(S), 18409888.14, 1); assert.equal(hesapla(S, X).turetilen.crane, 8);
  assert.ok(hesapla(S, X).uyarilar.some((u) => u.kod === 'en')); // aynı ende 8 koridor sığmaz
  Object.assign(S.proje, { L: 133.5, W: 55.6 }); yakin(tutar(S), 18321394.05, 1); assert.equal(hesapla(S, X).uyarilar.length, 0);
  const S6 = durum(); assert.equal(hesapla(S6, X).turetilen.crane, 6); yakin(tutar(S6), REF);
  S6.proje.crane = 7; yakin(tutar(S6), 17191282.94, 1); assert.ok(hesapla(S6, X).uyarilar.some((u) => u.kod === 'crane'));
});test('A03 kapsam yok ile eksik veri ayrı', () => {
  const S = durum(); for (const r of KALEMLER) S.satir[r.k].on = false;
  const R = hesapla(S, X); assert.equal(R.kapsam.toplam, 0); assert.equal(R.kapsam.eksik.length, 0);
  const S2 = durum(); S2.kur.tarih = ''; const R2 = hesapla(S2, X);
  assert.equal(R2.kapsam.verili, 50); assert.equal(R2.kapsam.toplam, 109); yakin(R2.toplam.maliyet.eur, 13194323.78, 1);
  assert.equal(R2.kilit.kesin, false); assert.ok(R2.kilit.neden.includes('kur'));
  assert.equal(R.hesaplanmadi, true); assert.equal(R.kilit.kesin, false);
});
test('Matrah: açıklama ile hesap aynı kod listesinden', () => {
  const S = durum(), R = hesapla(S, X), t = Object.fromEntries(R.satirlar.map((x) => [x.kod, x]));
  for (const k of ['ST-06', 'LG-03', 'FN-01', 'FN-08']) yakin(t[k].miktar, t[k].r.taban.reduce((a, c) => a + (t[c].aktif ? t[c].tutar || 0 : 0), 0));
  yakin(t['ST-06'].miktar, 7320474.4, 1); yakin(t['LG-03'].miktar, 7320474.4, 1); yakin(t['FN-01'].miktar, 15094131.81, 0.01);
  // ST-07 birim fiyatı 100 € artarsa (6 koridor) ST-06 9 € artar; ST-06 ve LG-03, FN matrahına girmez
  const S2 = durum(); Object.assign(S2.satir['ST-07'], { bf: t['ST-07'].bf + 100, pb: 'EUR', kay: 'test', tar: '2026-12-21' });
  yakin(satir(S2, 'ST-06').tutar - t['ST-06'].tutar, 9, 1e-6);
  yakin(satir(S2, 'FN-01').miktar - t['FN-01'].miktar, 600, 1e-6);
});
test('FN-09 kesintisi işaretten bağımsız bir kez düşülür', () => {
  const kes = (bf) => { const S = durum(); Object.assign(S.satir['FN-09'], { on: true, bf, kay: 'test', tar: '2026-12-21' }); return satir(S, 'FN-09').tutar; };
  assert.ok(kes(1) < 0); assert.equal(kes(1), kes(-1));
  const S = durum(); S.satir['FN-09'].on = true; assert.ok(satir(S, 'FN-09').tutar < 0);
});
test('Depo tipi: kapsam farkı, elle girilen korunur, geri dönüş', () => {
  const S = durum(); const f = kapsamFarki(S, 'konvansiyonel', '');
  for (const k of ['MK-01', 'MK-02', 'MK-03', 'RC-06', 'RC-08']) assert.ok(f.kapat.includes(k), k);
  S.satir['MK-01'].bf = 400000; const f2 = kapsamFarki(S, 'konvansiyonel', '');
  assert.ok(f2.elle.includes('MK-01') && !f2.kapat.includes('MK-01'));
  const S3 = durum(), f3 = kapsamFarki(S3, 'shuttle', ''); f3.kapat.forEach((k) => (S3.satir[k].on = false)); f3.ac.forEach((k) => (S3.satir[k].on = true)); S3.proje.depoTipi = 'shuttle';
  const R3 = hesapla(S3, X); assert.deepEqual(R3.kapsam.eksik, []); assert.ok(R3.satirlar.find((x) => x.kod === 'MK-09').tutar > 0); assert.equal(R3.satirlar.find((x) => x.kod === 'MK-01').aktif, false);
  const g = kapsamFarki(S3, 'rackclad', 'shuttle'); g.kapat.forEach((k) => (S3.satir[k].on = false)); g.ac.forEach((k) => (S3.satir[k].on = true)); S3.proje.depoTipi = 'rackclad'; yakin(tutar(S3), REF);
  S.proje.depoTipi = 'konvansiyonel'; assert.ok(hesapla(S, X).uyarilar.some((u) => u.kod === 'kapsam'));
});

// ------------------------------------------------ Bağımsız denetim kabul testleri (D01–D12)
const sat = (R, k) => R.satirlar.find((x) => x.kod === k);
const tip = (S, t) => { const f = kapsamFarki(S, t, ''); f.kapat.forEach((k) => (S.satir[k].on = false)); f.ac.forEach((k) => (S.satir[k].on = true)); S.proje.depoTipi = t; return S; };
test('D01 kapasite yerleşime sığmazsa uyarı; tonaj aynı, zemin yükü ve hareket büyür', () => {
  const a = hesapla(durum(), X), S = durum(); S.proje.palet = 66000; const b = hesapla(S, X);
  assert.ok(b.uyarilar.some((u) => u.kod === 'yerlesim'));
  assert.equal(sat(b, 'ST-01').miktar, sat(a, 'ST-01').miktar);
  assert.ok(sat(b, 'MK-06').miktar >= sat(a, 'MK-06').miktar && sat(b, 'MK-04').tutar >= sat(a, 'MK-04').tutar);
});
test('D13 ölçek kuralları: referans adetleri korunur, küçük ve büyük projede adetler orantılı', () => {
  const a = hesapla(durum(), X);
  assert.deepEqual(['RC-06', 'RC-07', 'RC-08', 'MK-06', 'MK-07', 'EL-01', 'LG-05', 'VE-04', 'TD-02'].map((k) => sat(a, k).miktar), [6, 11, 4, 12, 2, 1, 12, 30, 6]);
  const k = hesapla(durum({ koridor: 2, palet: 12000, L: 120, W: 16, tonaj: 1300, ayak: 600, kat: 14, H: 30 }), X);
  assert.ok(sat(k, 'RC-07').miktar < 11 && sat(k, 'LG-05').miktar === 4 && sat(k, 'VE-04').miktar === 10 && sat(k, 'RC-08').miktar < 4);
  const b = hesapla(durum({ koridor: 14, palet: 150000, L: 240, W: 95, tonaj: 14000, ayak: 7000 }), X);
  assert.ok(sat(b, 'RC-07').miktar > 30 && sat(b, 'EL-01').miktar === 2 && sat(b, 'TD-02').miktar === 14);
});
test('D14 koşullar: yük, dondurucu, makine sayısı, hareket ve proje süresi ilgili kalemleri taşır', () => {
  const ac = (S) => { for (const k of KAPSAM_DISI) S.satir[k].on = true; return S; };
  const a = hesapla(ac(durum()), X), t = (o, k) => sat(hesapla(ac(durum(o)), X), k).tutar;
  assert.ok(t({ yuk: 1500 }, 'MK-01') > sat(a, 'MK-01').tutar && t({ yuk: 1500 }, 'MK-04') > sat(a, 'MK-04').tutar);
  for (const k of ['YG-02', 'YG-03', 'ST-01', 'MK-01']) assert.ok(t({ sicaklik: 'donuk' }, k) > sat(a, k).tutar, k);
  for (const k of ['TD-02', 'EL-02', 'EL-08', 'LG-05', 'VE-04', 'MK-01']) assert.ok(t({ crane: 8 }, k) > sat(a, k).tutar, k);
  for (const k of ['MK-04', 'MK-06', 'MK-07', 'RC-08']) assert.ok(t({ hareket: 400 }, k) > sat(a, k).tutar, k);
  for (const k of ['FN-01', 'FN-03', 'FN-08']) yakin(sat(hesapla(durum({ projeSure: 27 }), X), k).cf, 1.5, 1e-9);
  const ck = (o) => { const S = durum(o); S.satir['RC-02'].on = true; return sat(hesapla(S, X), 'RC-02').tutar; };
  assert.ok(ck({ form: 'coklu' }) > ck({}));
});
test('D15 kule vinç yalnız tonaj eşiğine bağlı: koridor ve bina boyu değiştirmez', () => {
  const v = (o) => hesapla(durum(o), X).turetilen.vinc;
  assert.equal(v({}), 2); assert.equal(v({ L: 300 }), 2); assert.equal(v({ koridor: 14 }), 2); assert.equal(v({ tonaj: 14000 }), 2);
  assert.equal(v({ tonaj: 3000 }), 1); assert.equal(v({ tonaj: 3001 }), 2);
  assert.equal(hesapla(durum(), X).turetilen.sure, 12); // kalibrasyon: 5.500 t, 2 vinç, 12 ay
});test('D02 yükseklik +10 m: makine fiyatı, montaj eforu ve sprinkler katı; kat sığmazsa uyarı', () => {
  const S1 = durum(); const S2 = durum({ H: 40, kat: 18 });
  const a = hesapla(S1, X), b = hesapla(S2, X);
  assert.ok(sat(b, 'MK-01').tutar / sat(b, 'MK-01').miktar > sat(a, 'MK-01').tutar / sat(a, 'MK-01').miktar);
  const sp = (kat) => { const S = durum(); S.proje.kat = kat; const R = hesapla(S, X); return sat(R, 'YG-02').miktar / R.gosterge.tabanM2; };
  assert.equal(sp(5), 2); assert.equal(sp(10), 2); assert.equal(sp(15), 3); assert.equal(sp(23), 5); // raf üst kotu = kat × 1,85 m; her 10 m bir hat, en az 2
  assert.ok(sat(b, 'MO-01').miktar > sat(a, 'MO-01').miktar);
  yakin(sat(b, 'MK-01').bf * sat(b, 'MK-01').cf, 392400, 0.01); // 180.000 + 6.800 × 28 + çift derinlikli 22.000
  const S3 = durum(); S3.proje.H = 25; assert.ok(hesapla(S3, X).uyarilar.some((u) => u.kod === 'kat')); // 15 kat × 1,85 m + 1,5 m > 25 m
});test('D03 bina boyu +20 m (koridor sabit): ray, busbar ve konsol hareket boyuyla büyür', () => {
  const S1 = durum(); Object.assign(S1.proje, { koridor: 6, L: 200, W: 45 }); const S2 = durum(); Object.assign(S2.proje, { koridor: 6, L: 220, W: 45 });
  const a = hesapla(S1, X), b = hesapla(S2, X);
  yakin(sat(a, 'MK-02').miktar, 6 * 198); yakin(sat(b, 'MK-02').miktar, 6 * 218); // yalnız alt ray, boyca toplam 2 m düşüm
  yakin(sat(b, 'MK-03').miktar - sat(a, 'MK-03').miktar, 120); assert.ok(sat(b, 'ST-05.3').miktar > sat(a, 'ST-05.3').miktar);
});
test('D04 robot ailesi: shuttle istif makinesini kapatır, araç ve asansör açar; mini-load kendi makinesini fiyatlar', () => {
  const R = hesapla(tip(durum(), 'shuttle'), X);
  assert.equal(sat(R, 'MK-01').aktif, false); assert.ok(sat(R, 'MK-09').miktar >= R.yerlesim.A && sat(R, 'MK-09').tutar > 0);
  assert.ok(sat(R, 'MK-05').miktar >= R.yerlesim.A); assert.equal(sat(R, 'MK-05').bf, 110000);
  const M = hesapla(tip(durum(), 'miniload'), X); assert.equal(sat(M, 'MK-09').miktar, M.yerlesim.A); assert.equal(sat(M, 'MK-09').bf, 140000); assert.ok(M.kilit.kesin);
});
test('D05 eksi miktar, fiyat ve girdi geçersiz; toplam eksiye düşmez', () => {
  const S = durum(); S.satir['MK-01'].bf = -100; S.satir['ST-01'].mq = -5; S.satir['MK-04'].x.m = -10; S.proje.ss = -1;
  const R = hesapla(S, X);
  assert.ok(R.satirlar.every((x) => x.kod === 'FN-09' || !(x.tutar < 0)));
  assert.ok(R.uyarilar.some((u) => u.kod === 'negatif') && R.uyarilar.some((u) => u.kod === 'girdi'));
  assert.ok(sat(R, 'MK-01').bf > 0); yakin(tutar(S), REF, 1);
  const S2 = durum(); S2.proje.palet = -1; const R2 = hesapla(S2, X); assert.deepEqual(R2.anaEksik, []); assert.equal(R2.turetilenProje.palet, 59443); // geçersiz kapasite girilmemiş sayılır
});test('D06 kur değişimi EUR kalemlerini değiştirmez; TL kalemi kurla ters orantılı', () => {
  const a = hesapla(durum(), X), S = durum(); S.kur.eurTl = 60; const b = hesapla(S, X);
  yakin(sat(b, 'MK-01').tutar, sat(a, 'MK-01').tutar); yakin(sat(b, 'SA-03').tutar * 60, sat(a, 'SA-03').tutar * 54.9999, 1e-3);
});
test('D07 koridor değişince makine, ray ve kontrol değerleri değişir; uyarı ve alt sınır', () => {
  const S = durum(); S.proje.koridor = 10; const R = hesapla(S, X);
  assert.equal(R.turetilen.crane, 10); assert.ok(R.uyarilar.some((u) => u.kod === 'en'));
  assert.ok(sat(R, 'MK-02').miktar > sat(hesapla(durum(), X), 'MK-02').miktar);
  const S2 = durum(); S2.proje.koridor = 2; const R2 = hesapla(S2, X);
  assert.ok(R2.uyarilar.some((u) => u.kod === 'hareket') && R2.uyarilar.some((u) => u.kod === 'yerlesim'));
});test('D08 kâr: maliyet üzerine oran ve satış içindeki marj ayrı; üst sınır', () => {
  const S = durum(); S.kar = 12; const R = hesapla(S, X); yakin(R.marj, 12 / 112, 1e-12);
  S.kar = 400; const R2 = hesapla(S, X); assert.equal(R2.toplam.kar, null); assert.ok(R2.uyarilar.some((u) => u.kod === 'kar'));
});
test('D09 tonaj ve ayak kontrolü: olağandan çok sapan girdi uyarılır, yerine geçilmez', () => {
  const S = durum(); S.proje.tonaj = 11000; S.proje.ayak = 6000; const R = hesapla(S, X);
  assert.ok(R.uyarilar.some((u) => u.kod === 'tonajKontrol') && R.uyarilar.some((u) => u.kod === 'ayakKontrol'));
  yakin(sat(R, 'ST-01').miktar / sat(hesapla(durum(), X), 'ST-01').miktar, 2, 1e-9);
  // kare ve dikdörtgen: aynı alan ve koridor yapısında kapasite boyla orantılı
  const k = (L, W, A) => hesapla(durum({ L, W, koridor: A, palet: 1000 }), X).yerlesim;
  const a = k(120, 120, 16), b = k(240, 60, 8);
  assert.ok(a.Wgerek <= 120 && b.Wgerek <= 60 && Math.abs(a.kapasite / b.kapasite - 1) < 0.15);
});test('D10 bant ve kırılım: düşük ≤ baz ≤ yüksek, kırılım toplamı = toplam', () => {
  const R = hesapla(durum(), X);
  assert.ok(R.bant.dusuk < R.toplam.maliyet.eur && R.toplam.maliyet.eur < R.bant.yuksek); assert.equal(R.bant.sinif, 5);
  assert.deepEqual(R.bant.etken.map((x) => x.g), ['ST', 'MK']); // bandı en çok çelik ve istif makinesi fiyatı genişletir
  const Q = durum(); for (const x of R.satirlar) if (['ST', 'MK'].includes(x.grup) && x.aktif && !x.r.oran && x.durum === 'KABUL') Object.assign(Q.satir[x.kod], { bf: x.bf, pb: x.pb, kay: 'Tedarikçi teklifi', tar: '2026-12-21' });
  const RQ = hesapla(Q, X); assert.equal(RQ.bant.sinif, 3); assert.ok(RQ.bant.alt >= -15 && RQ.bant.ust <= 20); // iki teklifle ±%15–20
  yakin(R.kirilim.reduce((a, x) => a + (x.tutar || 0), 0), R.toplam.maliyet.eur, 1e-6);
  const srm = R.kirilim.find((x) => x.id === 'srm'); yakin(srm.miktar * srm.birimFiyat, srm.tutar, 1e-6);
});
test('D11 kesin teklif kilidi: kritik paket fiyatsızsa sonuç kısmi', () => {
  const S = durum(); S.kutuphane = false; const R = hesapla(S, X); assert.equal(R.kilit.kesin, false); assert.equal(R.yerlesim, null);
  const S2 = durum(); S2.satir['MK-01'].bf = null; Object.assign(S2.satir['MK-01'], { bf: null }); S2.kutuphane = true; const R2 = hesapla(S2, X); assert.ok(R2.kilit.kesin);
});
test('D12 10.000 rastgele senaryo: toplam, satır, bant ve kırılım değişmezleri', () => {
  let seed = 7; const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  const TIP = ['palet', 'rackclad', 'miniload', 'tepsi', 'shuttle', 'konvansiyonel'];
  for (let i = 0; i < 10000; i++) {
    const t = TIP[Math.floor(rnd() * 6)], kutu = t === 'miniload' || t === 'tepsi';
    const S = tip(durum(), t), A = 1 + Math.floor(rnd() * 20), H = Math.round(8 + rnd() * 40), L = 30 + Math.round(rnd() * 220);
    Object.assign(S.proje, { palet: Math.round((kutu ? 2000 : 1000) + rnd() * (kutu ? 200000 : 150000)), H, koridor: A, kat: 1 + Math.floor(rnd() * 25), L, W: 15 + Math.round(rnd() * 150), derinlik: rnd() < 0.5 ? 'tek' : 'cift', tonaj: Math.round(100 + rnd() * 12000), ayak: Math.round(100 + rnd() * 8000) });
    if (rnd() < 0.3) S.proje.hareket = Math.round(20 + rnd() * 600);
    if (rnd() < 0.2) S.proje.ss = Math.round(rnd() * 200) / 100;
    const R = hesapla(S, X), T = R.toplam.maliyet.eur;
    assert.ok(Number.isFinite(T) && T > 0, `#${i} toplam`);
    assert.ok(R.satirlar.every((x) => x.kod === 'FN-09' || !(x.tutar < 0) && !(x.miktar < 0)), `#${i} eksi`);
    assert.ok(Math.abs(R.kirilim.reduce((a, x) => a + (x.tutar || 0), 0) - T) < 1e-6 * T, `#${i} kırılım`);
    assert.ok(Math.abs(R.butce.kat.reduce((a, x) => a + x.tutar, 0) - T) < 1e-6 * T, `#${i} bütçe`);
    assert.ok(R.bant.dusuk <= T && T <= R.bant.yuksek, `#${i} bant`);
    if (R.yerlesim.d && S.proje.palet > (R.yerlesim.aralik ? R.yerlesim.aralik.eur : R.yerlesim.kapasite)) assert.ok(R.uyarilar.some((u) => u.kod === 'yerlesim'), `#${i} kapasite uyarısı`);
  }
});

const KONUT = { alan: 4200, kat: 9, rb: 0.42, rd: 105, rk: 2.6, gg: 15, bk: 5, kdv: 20, tevkifat: 0, fiyat: { pb: 4250, pp: 450, pd: 27500, pi: 6500, pk: 780 } };
test('K01 brüt sabit, tevkifat ve net tahsilat ayrı', () => {
  const a = kabaYapi(KONUT), b = kabaYapi({ ...KONUT, tevkifat: 4 });
  yakin(a.haric, 27900350.10); yakin(a.kdvTutar, 5580070.02); yakin(a.brut, 33480420.12); assert.equal(a.kesinti, 0);
  yakin(b.brut, 33480420.12); yakin(b.kesinti, 2232028.01); yakin(b.net, 31248392.11); assert.equal(a.m2, b.m2);
  assert.ok(KDV_SECENEK.some(([o, t]) => o === 20 && t === 4));
});
test('K02 kat sayısı pozitif tam sayı değilse kat başına yok', () => {
  for (const kat of [0, 2.5, -1, NaN]) assert.equal(kabaYapi({ ...KONUT, kat }).katBasi, null);
  assert.equal(kabaYapi({ ...KONUT, kat: 6 }).brut, kabaYapi(KONUT).brut);
  assert.ok(kabaYapi({ ...KONUT, kat: 6 }).katBasi > 0);
});
test('Y01 III.A ve III.B, 1.500 m², %20', () => {
  const src = readFileSync(new URL('../src/data/yapi-maliyet.ts', import.meta.url), 'utf8');
  const tl = (id) => Number(src.match(new RegExp(`id: '${id.replace('.', '\\.')}', tl: (\\d+)`))[1]);
  assert.equal(Math.round(tl('III.A') * 1500 * 1.2), 35640000); assert.equal(Math.round(tl('III.B') * 1500 * 1.2), 37890000);
});

const s = (k) => (k === 'TUFE' ? Object.fromEntries(V.piyasa.tufe.seri.map((r) => [r[0], r[1]])) : V.endeks.kodlar[k].seri);
const W = [['a', 0.3, 'TUFE'], ['b1', 0.2, '23'], ['b2', 0.2, '24'], ['b3', 0.1, '19'], ['b4', 0.05, '16'], ['b5', 0.05, 'GENEL'], ['c', 0.1, '28']];
const satirlar = (w = {}) => W.map(([id, k, kod]) => ({ id, w: w[id] ?? k, io: s(kod)['2025-11'], inn: s(kod)['2026-11'] }));
test('F01 ağırlıklı 3.102.698,82 · genel 2.519.722,47', () => {
  const R = agirlikliPn(satirlar()); assert.ok(R.ok); yakin(fiyatFarki(1e7, R.pn), 3102698.82);
  yakin(fiyatFarki(1e7, s('GENEL')['2026-11'] / s('GENEL')['2025-11']), 2519722.47);
});
test('F02 toplam 1,10 ve eksi katsayı hesabı durdurur', () => {
  const a = agirlikliPn(satirlar({ a: 0.4 })); assert.ok(!a.ok && Number.isNaN(a.pn) && !a.toplamOk);
  const b = agirlikliPn(satirlar({ a: -0.1, b1: 0.6 })); assert.ok(!b.ok && b.toplamOk && b.hata.a === 'negatif' && Number.isNaN(b.pn));
});
test('Sayı yazımı', () => {
  assert.equal(sayiOku('1,000,000.50', true), 1000000.5); assert.equal(sayiOku('1000000.50', true), 1000000.5);
  assert.equal(sayiOku('1.000.000,50', false), 1000000.5); assert.equal(sayiOku('10.000.000', false), 1e7);
  assert.equal(sayiOku('0,42', false), 0.42); assert.equal(sayiOku('0.420', false), 0.42); assert.equal(sayiOku('0.25', true), 0.25);
  assert.equal(sayiOku('', true), null); assert.ok(Number.isNaN(sayiOku('1.0.0,5x', false))); assert.ok(Number.isNaN(sayiOku('12,34,5', true)));
});

test('Yapı denetim bedeli: 1.500 m² III. sınıf', () => {
  yakin(birimMaliyet('II'), 19392); assert.equal(oranBul(1000, 1), 1.75); assert.equal(oranBul(1001, 1), 1.5);
  const r = denetimBedeli({ alan: 1500, sinif: 'III' });
  const v = Object.values(r).filter((x) => typeof x === 'number');
  assert.ok(v.some((x) => Math.abs(x - 436320) < 0.01), 'bedel 436.320'); assert.ok(v.some((x) => Math.abs(x - 523584) < 0.01), 'KDV dahil 523.584');
});
test('Fiyat farkı: avans ve gecikme kuralları', () => {
  assert.equal(anEsas(1000, 1.2, 100), 900); assert.equal(anEsas(1000, 0.9, 100), 1000);
  yakin(fiyatFarki(1000, 1.2, { avans: 100 }), 162); yakin(fiyatFarki(1000, 0.9, { avans: 100 }), -90);
  assert.equal(dusukPn(1.3, 1.2), 1.2); assert.ok(Number.isNaN(dusukPn(1.3, NaN)));
});

test('A04 kat boşsa saçaktan bulunur, kapasite geometriyle iki yönlü karşılaştırılır', () => {
  const S = durum(); S.proje.kat = null; const R = hesapla(S, X);
  assert.equal(R.turetilenProje.kat, 15); assert.deepEqual(R.anaEksik, []); yakin(R.toplam.maliyet.eur, REF);
  const S2 = durum({ kat: null, H: 41 }); assert.equal(hesapla(S2, X).turetilenProje.kat, 20); // ⌊41 ÷ 2⌋
  const K = durum(); K.proje.kat = null; K.kutuphane = false; assert.equal(hesapla(K, X).turetilenProje.kat, 15); assert.ok(!hesapla(K, X).anaEksik.includes('kat'));
  const A = durum({ palet: 40000 }); assert.ok(hesapla(A, X).uyarilar.some((u) => u.kod === 'yerlesimAz'));
  assert.ok(!hesapla(durum(), X).uyarilar.some((u) => u.kod === 'yerlesimAz' || u.kod === 'yerlesim'));
});
test('A05 kapasite isteğe bağlı: girilmezse yerleşimden aralık, orta değer hesaba girer', () => {
  const S = durum({ paletTip: '' }); S.proje.palet = null; const R = hesapla(S, X);
  assert.deepEqual(R.anaEksik, []); assert.deepEqual(R.paletAralik, { std: 47001, eur: 59443 }); assert.equal(R.turetilenProje.palet, 53222);
  assert.equal(hesapla(durum({ palet: null }), X).turetilenProje.palet, 59443); // palet tipi seçiliyse o tipin değeri
  assert.ok(R.toplam.maliyet.eur > 0); assert.equal(R.uyarilar.length, 0);
  const K = durum({ paletTip: '' }); K.proje.palet = null; K.kutuphane = false; assert.equal(hesapla(K, X).turetilenProje.palet, 53222);
  const Sh = tip(durum(), 'shuttle'); Sh.proje.palet = null; assert.deepEqual(hesapla(Sh, X).anaEksik, ['palet']); // shuttle kanalında yerleşimden bulunamaz
});
test('A06 kapsam dışı işler varsayılan kapalı, açılınca toplama ve finansal matraha girer', () => {
  const a = hesapla(durum(), X), S = durum(); S.satir['YG-02'].on = true; S.satir['SA-07'].on = true; const b = hesapla(S, X);
  const ek = sat(b, 'YG-02').tutar + sat(b, 'SA-07').tutar; assert.ok(ek > 0);
  assert.ok(b.toplam.maliyet.eur > a.toplam.maliyet.eur + ek); // FN kalemleri de büyür
  const kr = b.kirilim.filter((k) => k.dis); assert.equal(kr.length, KAPSAM_DISI.length); assert.ok(kr.find((k) => k.id === 'YG-02').aktif && !kr.find((k) => k.id === 'YG-03').aktif);
  assert.ok(!a.kirilim.some((k) => k.id === 'mekik')); // depo tipinde beklenmeyen satır gösterilmez
});
test('A07 finansal: para birimi payı, TL enflasyonu, kur ve senaryolar', () => {
  const R = hesapla(durum(), X), F = finansal(R, { tufe: 30, ay: 18 });
  yakin(F.pay.TL + F.pay.EUR + F.pay.USD, R.toplam.maliyet.eur, 1);
  assert.ok(F.baz.tlEnf > 0 && F.baz.tlKur < 0 && F.baz.eur > 0);
  yakin(F.kur, (1.3 / 1.02 - 1) * 100, 1e-9); // boşsa kur enflasyon farkı kadar artar
  const z = finansal(R, { tufe: 0, kur: 0, eurEnf: 0, usdEnf: 0, ay: 18 }); yakin(z.baz.toplam, 0, 1e-6);
  const s = Object.fromEntries(F.senaryo.map((x) => [x.id, x.toplam]));
  assert.ok(s['reel+'] > s.ppp && s['reel-'] < s.ppp && s['enf+'] > F.baz.toplam && s.sok < F.baz.toplam);
  assert.equal(yillikTufe(V.piyasa).ay.length, 7); assert.equal(finansal({ hesaplanmadi: true }), null);
});
test('A08 deprem hattı: kenar sıraları kendi hattında, sırt sırta çift ortak hatta', () => {
  const R = hesapla(durum(), X); assert.equal(R.turetilen.depHat, 7); assert.equal(R.turetilen.depModul, 7 * 34); assert.equal(sat(R, 'ST-05.2').miktar, 7 * 34 * 55); // 68 kolon ÷ 2 (2 kolonda bir); 1 + 3 × (12 + 6)
  const k = (o) => hesapla(durum(o), X), mo = (R) => sat(R, 'MO-02').miktar / sat(R, 'MO-01').miktar;
  const r1 = k({ koridor: 1, W: 9, palet: 9000, ayak: 410 }); assert.equal(r1.turetilen.depHat, 2); // 1 koridor: iki kenar sırası, ortak hat yok
  assert.ok(mo(r1) > mo(R)); // raf sırası başına daha çok hat: ara örme işçiliği artar
  assert.ok(mo(k({ koridor: 10, W: 75 })) < mo(R));
  assert.equal(k({ deprem: 'yok' }).satirlar.find((x) => x.kod === 'ST-05.2').miktar, 0);
  assert.equal(k({ deprem: 'her' }).turetilen.depModul, 7 * 68);
});
test('A09 raf geometrisi: en raf + koridordan, palet tipi koridor enini seçer, ray ve ankraj, deprem aralığı ve kiriş/çapraz', () => {
  const R = hesapla(durum(), X);
  assert.equal(R.yerlesim.W, 45); assert.equal(R.turetilenProje.W, 45); // 6 × 1,65 + 6 × 2 × 2 × 1,25 + 5 × 0,3 + 3,6
  assert.equal(hesapla(durum({ paletTip: 'std' }), X).yerlesim.W, 46.2); assert.equal(hesapla(durum({ paletTip: '' }), X).yerlesim.W, 45.6);
  assert.equal(hesapla(durum({ korEn: 2 }), X).yerlesim.W, 47.1);
  assert.deepEqual(hesapla(durum({ W: null }), X).anaEksik, []); // en girilmese de hesaplanır
  assert.ok(hesapla(durum({ W: 60 }), X).uyarilar.some((u) => u.kod === 'en')); // girilen en yalnız kontrol
  assert.equal(sat(R, 'SA-03').miktar, 2448 * 4); assert.equal(sat(R, 'MK-02').miktar, 6 * 163);
  assert.equal(hesapla(durum({ goz: 58 }), X).yerlesim.aralik.eur, Math.floor(6 * 2 * 2 * 15 * 58 * 3 * 0.96));
  const mo = (o) => sat(hesapla(durum(o), X), 'MO-02').miktar / sat(R, 'MO-02').miktar;
  const m = ['her', 'iki', 'uc', 'bes', 'yok'].map((d) => mo({ deprem: d }));
  for (let i = 1; i < m.length; i++) assert.ok(m[i] < m[i - 1]); yakin(m[1], 1, 1e-9); yakin(m[4], 0.55, 1e-9); // referans 2 kolonda bir
  assert.ok(m[0] - m[1] > m[1] - m[2]); // aralık açıldıkça azalan, üstel
  const Y = hesapla(durum({ depKiris: false, depCapraz: false }), X);
  assert.equal(sat(Y, 'ST-05.2').miktar, 238); assert.ok(mo({ depKiris: false, depCapraz: false }) < mo({ depKiris: false }) && mo({ depKiris: false }) < 1);
});
test('B01 bütçe yapısı: kategoriler toplamı = maliyet, yönetim rezervi maliyete ve teklife girmez', () => {
  const S = durum(); S.kar = 10; const R = hesapla(S, X), B = R.butce;
  yakin(B.kat.reduce((a, k) => a + k.tutar, 0), REF); yakin(B.ongorulen + B.risk, REF); assert.equal(B.temel, R.toplam.maliyet.eur);
  assert.equal(B.rezervOran, 5); yakin(B.rezerv, REF * 0.05); yakin(B.butce, REF * 1.05); yakin(R.toplam.teklif.eur, REF * 1.1);
  S.rezerv = 0; assert.equal(hesapla(S, X).butce.butce, R.toplam.maliyet.eur);
  S.rezerv = 80; const R2 = hesapla(S, X); assert.equal(R2.butce.rezerv, null); assert.ok(R2.uyarilar.some((u) => u.kod === 'rezerv'));
  const S3 = durum(); S3.kutuphane = false; assert.equal(hesapla(S3, X).butce.rezerv, null);
});
test('B02 beklenmeyen gider payı alt risklere bölünür, toplamı %3 kalır; her kalem tek kategoride', () => {
  const R = hesapla(durum(), X), k = (c) => R.satirlar.find((x) => x.kod === c);
  yakin(['FN-06', 'FN-10', 'FN-11', 'FN-12', 'FN-13'].reduce((a, c) => a + k(c).bf, 0), 3, 1e-9);
  assert.equal(k('MH-07').aktif, false); assert.equal(k('FN-14').aktif, false);
  assert.deepEqual(R.butce.kat.find((x) => x.id === 'risk').kodlar.sort(), [...RISK_KOD].sort());
  assert.equal(butceKat(KALEMLER.find((r) => r.k === 'FN-05')), 'kalite');
  const S = durum(); S.satir['MH-07'].on = true; const R2 = hesapla(S, X); yakin(R2.toplam.maliyet.eur - REF, 15094131.81 * 0.04, 0.01);
});
const hava = (p) => JSON.parse(readFileSync(new URL(`../public/data/hava/${p}.json`, import.meta.url)));
test('S01 süre kırılımı: alt işler proje süresinin içinde, çelik montaj ana sürenin alt başlığı', () => {
  for (const [P, M] of [[18, 12], [9, 3], [30, 24], [12, 12]]) {
    const F = fazlar(P, M, { makine: 6 }), alt = F.liste.flatMap((g) => g.alt);
    for (const x of [...F.liste, ...alt]) assert.ok(x.bas >= -1e-9 && x.son <= P + 1e-9 && x.ay > 0, `${P}/${M} ${x.k}`);
    yakin(alt.find((x) => x.k === 'celik').ay, M, 1e-9); yakin(Math.max(...F.liste.map((x) => x.son)), P, 1e-9);
  }
});
test('S02 81 ilin hava arşivi: üç tam yıl, makul yağış ve kayıp', () => {
  for (let i = 1; i <= 81; i++) {
    const H = hava(String(i).padStart(2, '0')); assert.equal(H.y.length, 1096); for (const k of 'rau') assert.equal(H[k].length, 1096);
    const A = havaAylari(H); assert.ok(A.every((m) => m.length === 3)); const yil = (k) => A.flat().reduce((s, x) => s + x[k], 0) / 3;
    assert.ok(yil('mm') > 200 && yil('mm') < 2600, `${i} ${yil('mm')} mm`); assert.ok(yil('kayip') > 15 && yil('kayip') < 150, `${i} ${yil('kayip')} gün`);
  }
  assert.deepEqual(gunKaybi({ y: 12, r: 3, a: 5, u: 9 }), { kayip: 1, neden: 'yagis' });
  assert.deepEqual(gunKaybi({ y: 0, r: 11, a: 5, u: 9 }), { kayip: 0.5, neden: 'ruzgar' });
  assert.deepEqual(gunKaybi({ y: null, r: null, a: -9, u: -1 }), { kayip: 1, neden: 'soguk' });
  assert.deepEqual(gunKaybi({ y: 0, r: 2, a: 5, u: 20 }), { kayip: 0, neden: null });
});
test('S03 zamansal sapma: ay, il, kapalı bina ve elle oran sonucu değiştirir, maliyet değişmez', () => {
  const S = durum(), R = hesapla(S, X), o = { yil: 2027, ay: 5 }, A = sureAnaliz(R, S, o, hava('34'));
  assert.equal(A.P, 18); assert.equal(A.isGun, 312); assert.equal(A.bitis.plan, '2028-10-31');
  yakin(A.brut, A.satir.reduce((s, x) => s + x.gun, 0), 1e-9); yakin(A.net, A.brut - A.telafi, 1e-9); assert.ok(A.beklenen > A.P);
  const gun = (x) => x.satir.find((s) => s.k === 'hava').gun;
  assert.ok(gun(sureAnaliz(R, S, o, hava('25'))) > gun(A)); assert.equal(gun(sureAnaliz(R, S, o, null)), null);
  assert.equal(gun(sureAnaliz(R, S, { ...o, alan: 'kapali' }, hava('34'))), 0);
  assert.equal(sureAnaliz(R, S, { ...o, imalat: 0 }, hava('34')).satir.find((s) => s.k === 'imalat').gun, 0);
  const S6 = durum({ sure: 5, projeSure: 10 }), R6 = hesapla(S6, X); const s = sureAnaliz(R6, S6, o, hava('25')).secenek.map((x) => x.gun);
  assert.ok(Math.max(...s) > 2 * Math.min(...s)); // Erzurum'da kısa montajı yaza denk getirmek hava kaybını yarıdan aza indirir
  assert.equal(sureAnaliz(hesapla(bosDurum(), X), bosDurum(), o, null), null);
});
