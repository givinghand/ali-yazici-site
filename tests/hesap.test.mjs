// Sürüm kabul testleri. Fiyat ve endeks paketi 21.12.2026 değerlerinde sabittir (tests/veri); canlı veri değişince sonuçlar değişmez.
// Çalıştırma: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { hesapla, bosDurum, endeksSeti, kapsamFarki, KALEMLER } from '../src/lib/asrs-motor.js';
import { kabaYapi, KDV_SECENEK } from '../src/lib/kaba-yapi.js';
import { agirlikliPn, fiyatFarki, anEsas, dusukPn } from '../src/lib/fiyat-farki.js';
import { denetimBedeli, birimMaliyet, oranBul } from '../src/lib/yapi-denetim.js';
import { sayiOku } from '../src/lib/sayi.js';

const V = JSON.parse(readFileSync(new URL('./veri/fiyat-paketi-2026-12-21.json', import.meta.url)));
const X = endeksSeti(V.endeks, V.piyasa);
const yakin = (a, b, tol = 0.005) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b}`);
const durum = () => { const S = bosDurum(); S.kur = { eurTl: 54.9999, usdTl: 51.4406, tarih: '2026-12-21', kaynak: 'TCMB' }; return S; };
const tutar = (S) => hesapla(S, X).toplam.maliyet.eur;
const satir = (S, k) => hesapla(S, X).satirlar.find((x) => x.kod === k);

test('A01 referans proje: 123 satır, 21.500.733,31 €', () => {
  const R = hesapla(durum(), X);
  assert.equal(R.kapsam.verili, 123); assert.equal(R.kapsam.toplam, 123);
  yakin(R.toplam.maliyet.eur, 21500733.31);
  yakin(R.satirlar.reduce((a, x) => a + (x.tutar || 0), 0), R.toplam.maliyet.eur);
});
test('A02 koridor 6 → 8 → 6 ve elle 7 makine', () => {
  const S = durum(); S.proje.koridor = 8; yakin(tutar(S), 23019688, 1); assert.equal(hesapla(S, X).turetilen.crane, 8);
  S.proje.koridor = 6; assert.equal(hesapla(S, X).turetilen.crane, 6); yakin(tutar(S), 21500733.31);
  S.proje.crane = 7; yakin(tutar(S), 21920626, 1); assert.ok(hesapla(S, X).uyarilar.some((u) => u.kod === 'crane'));
});
test('A03 kapsam yok ile eksik veri ayrı', () => {
  const S = durum(); for (const r of KALEMLER) S.satir[r.k].on = false;
  const R = hesapla(S, X); assert.equal(R.kapsam.toplam, 0); assert.equal(R.kapsam.eksik.length, 0);
  const S2 = durum(); S2.kur.tarih = ''; const R2 = hesapla(S2, X);
  assert.equal(R2.kapsam.verili, 56); assert.equal(R2.kapsam.toplam, 123); yakin(R2.toplam.maliyet.eur, 16623722, 1);
});
test('Matrah: açıklama ile hesap aynı kod listesinden', () => {
  const S = durum(), R = hesapla(S, X), t = Object.fromEntries(R.satirlar.map((x) => [x.kod, x]));
  for (const k of ['ST-06', 'LG-03', 'FN-01', 'FN-08']) yakin(t[k].miktar, t[k].r.taban.reduce((a, c) => a + (t[c].aktif ? t[c].tutar || 0 : 0), 0));
  yakin(t['ST-06'].miktar, 7340750); yakin(t['LG-03'].miktar, 7340750); yakin(t['FN-01'].miktar, 19348414.39, 0.01);
  // ST-07 100 € artarsa ST-06 1,50 € artar; ST-06 ve LG-03, FN matrahına girmez
  const S2 = durum(); Object.assign(S2.satir['ST-07'], { bf: t['ST-07'].bf + 100, pb: 'EUR', kay: 'test', tar: '2026-12-21' });
  yakin(satir(S2, 'ST-06').tutar - t['ST-06'].tutar, 1.5, 1e-6);
  yakin(satir(S2, 'FN-01').miktar - t['FN-01'].miktar, 100, 1e-6);
});
test('FN-09 kesintisi işaretten bağımsız bir kez düşülür', () => {
  const kes = (bf) => { const S = durum(); Object.assign(S.satir['FN-09'], { on: true, bf, kay: 'test', tar: '2026-12-21' }); return satir(S, 'FN-09').tutar; };
  assert.ok(kes(1) < 0); assert.equal(kes(1), kes(-1));
  const S = durum(); S.satir['FN-09'].on = true; assert.ok(satir(S, 'FN-09').tutar < 0);
});
test('Depo tipi: kapsam farkı, elle girilen korunur, geri dönüş', () => {
  const S = durum(); const f = kapsamFarki(S, 'konvansiyonel', '');
  for (const k of ['MK-01', 'MK-02', 'MK-03', 'RC-01', 'RC-02', 'RC-03']) assert.ok(f.kapat.includes(k), k);
  S.satir['MK-01'].bf = 400000; const f2 = kapsamFarki(S, 'konvansiyonel', '');
  assert.ok(f2.elle.includes('MK-01') && !f2.kapat.includes('MK-01'));
  const S3 = durum(), f3 = kapsamFarki(S3, 'shuttle', ''); f3.kapat.forEach((k) => (S3.satir[k].on = false)); f3.ac.forEach((k) => (S3.satir[k].on = true)); S3.proje.depoTipi = 'shuttle';
  assert.deepEqual(hesapla(S3, X).kapsam.eksik, ['MK-09']);
  const g = kapsamFarki(S3, 'rackclad', 'shuttle'); g.kapat.forEach((k) => (S3.satir[k].on = false)); g.ac.forEach((k) => (S3.satir[k].on = true)); S3.proje.depoTipi = 'rackclad'; yakin(tutar(S3), 21500733.31);
  S.proje.depoTipi = 'konvansiyonel'; assert.ok(hesapla(S, X).uyarilar.some((u) => u.kod === 'kapsam'));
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
