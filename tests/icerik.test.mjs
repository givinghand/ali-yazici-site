// İçerik kabul testleri: arama eş adları, geri ödeme, tarihli örnek, proje durumu, tebliğ–yıl eşleşmesi, teknik okuma sözlüğü.
// Çalıştırma: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { kayit, puan } from '../src/lib/ara.ts';
import { TERMS } from '../src/data/sozluk.ts';
import { KONULAR, YERLER } from '../src/data/kategoriler.ts';
import { KONU_EN } from '../src/data/adresler.ts';
import { DURUM } from '../src/data/durum.ts';
import { YIL, RG, ONCEKI, GRUPLAR } from '../src/data/yapi-maliyet.ts';
import { geriOdeme } from '../src/lib/geri-odeme.js';
import { kabaYapi, TEMEL, ORNEK_100 } from '../src/lib/kaba-yapi.js';
import { hesapla, bosDurum, endeksSeti, endeksKes } from '../src/lib/asrs-motor.js';
import { seslendir, sayiYazi, tabloOzet } from '../src/lib/seslendir.js';

const oku = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const cv = JSON.parse(oku('../src/data/cv.json'));

// ---------------------------------------------------------------- arama
const yaziDizini = (dizin) => readdirSync(new URL(dizin, import.meta.url)).filter((f) => f.endsWith('.md') && !f.startsWith('_')).map((f) => {
  const m = oku(dizin + f).split('---')[1], al = (k) => (m.match(new RegExp(`^${k}: *(.*)$`, 'm')) || [])[1] || '';
  return [f, kayit([al('title'), al('description'), al('tags')].join(' '), al('title'))];
});
const sozluk = TERMS.map((t) => [t.id, kayit(`${t.tr[0]} ${t.en[0]} ${t.tr[1]}`, `${t.tr[0]} ${t.en[0]}`)]);
const bul = (d, q) => d.map(([id, k]) => [id, puan(k, q)]).filter(([, p]) => p > 0);
test('Arama: AS/RS, ASRS ve AS-RS her dizinde aynı kayıtları verir', () => {
  for (const d of [yaziDizini('../src/content/yazilar/'), yaziDizini('../src/content/yazilar/en/'), yaziDizini('../src/content/yayinlar/'), sozluk]) {
    const a = bul(d, 'AS/RS');
    assert.ok(a.length > 0);
    for (const q of ['ASRS', 'asrs', 'AS-RS', 'as rs']) assert.deepEqual(bul(d, q), a, q);
  }
});
test('Arama: SRM istif makinesini, AS/RS sistemi öne alır', () => {
  const ilk = (q) => bul(sozluk, q).filter(([, p]) => p === 3).map(([id]) => id);
  assert.deepEqual(ilk('SRM'), ['stacker-crane']); assert.deepEqual(ilk('istif makinesi'), ['stacker-crane']);
  assert.ok(ilk('ASRS').includes('asrs') && !ilk('ASRS').includes('stacker-crane'));
});
test('Arama: kür yazınca beton kürü ilk sırada', () => {
  const r = bul(sozluk, 'kür').sort((a, b) => b[1] - a[1]);
  assert.equal(r[0][0], 'kur');
});

// ---------------------------------------------------------------- geri ödeme
test('Geri ödeme: ek yatırım 8,5 M€ / 1,632 M€ = 5,2 yıl', () => {
  const r = geriOdeme({ yatirim: 21.5e6, alternatif: 13e6, tasarruf: 1632000 });
  assert.equal(r.yil.toFixed(1), '5.2'); assert.equal(r.esas, 8.5e6);
  assert.equal(geriOdeme({ yatirim: 21.5e6, tasarruf: 1632000 }).yil.toFixed(1), '13.2');
  assert.equal(geriOdeme({ yatirim: 13e6, alternatif: 13e6, tasarruf: 1 }).durum, 'ek-yatirim-yok');
  assert.equal(geriOdeme({ yatirim: 13e6, tasarruf: 5, gider: 5 }).durum, 'geri-donus-yok');
});

// ---------------------------------------------------------------- tarihli örnek
test('100 m² örneği: temel dahil 102 m³, üst yapıda 42 m³', () => {
  const g = ORNEK_100.girdi, x = kabaYapi({ ...g, tevkifat: 0, temel: { ...TEMEL[g.tt], h: g.th }, fiyat: ORNEK_100.fiyat });
  assert.equal(Math.round(x.beton), 102); assert.equal(Math.round(x.beton - x.temelBeton), 42);
});
test('Tarihli AS/RS örneği sonraki ayın endeksiyle değişmez', () => {
  const V = JSON.parse(oku('./veri/fiyat-paketi-2026-12-21.json')), X = endeksSeti(V.endeks, V.piyasa);
  const S = bosDurum(); S.kur = { eurTl: 54.9999, usdTl: 51.4406, tarih: '2026-12-21', kaynak: 'TCMB' };
  Object.assign(S.proje, { depoTipi: 'rackclad', derinlik: 'cift', palet: 55000, H: 30, koridor: 6, kat: 15, L: 165, W: 45, tonaj: 5500, ayak: 2448 });
  const yeni = { ...X, seri: Object.fromEntries(Object.entries(X.seri).map(([k, s]) => [k, { ...s, '2027-01': Object.values(s).at(-1) * 1.1 }])) };
  const t = (x) => hesapla(S, x).toplam.maliyet.eur, sabit = endeksKes(X, '2026-11');
  assert.equal(t(endeksKes(yeni, '2026-11')), t(sabit)); assert.notEqual(t(yeni), t(sabit));
});

// ---------------------------------------------------------------- proje durumu
test('Kabul hazırlığındaki proje hiçbir dilde teslim edilmiş görünmez', () => {
  const YASAK = { tr: /teslim edildi|teslim edilmiştir|kabulü tamamlandı|kabul edildi|teslim ettik/i, en: /was handed over|has been handed over|handover (is|was) (complete|closed)|successfully handed over|was accepted/i, de: /wurde übergeben|abgenommen|abgeschlossene? (Übergabe|Abnahme)/i, fr: /a été (livré|réceptionné|remis)|réception prononcée|livraison achevée/i, es: /fue entregad|se entregó|ha sido entregad|recepción realizada/i, ar: /تم التسليم|تم تسليم|سُلّم|تم الاستلام/, ru: /сдан[аоы]?\b|был[аои]? передан|приёмка завершена/i };
  for (const [i, e] of cv.tr.experience.entries()) {
    if (e.status !== 'kabul-hazirligi') continue;
    assert.equal(cv.en.experience[i].status, e.status);
    assert.doesNotMatch(JSON.stringify(e), YASAK.tr); assert.doesNotMatch(JSON.stringify(cv.en.experience[i]), YASAK.en);
    for (const l of ['de', 'fr', 'es', 'ar', 'ru']) {
      const c = JSON.parse(oku(`../src/data/i18n/${l}.json`)).cv;
      for (const [k, v] of Object.entries(c)) if (k.startsWith(`experience.${i}.`)) assert.doesNotMatch(v[1], YASAK[l], `${l} ${k}`);
      assert.ok(DURUM[e.status][l]);
    }
  }
});

// ---------------------------------------------------------------- tebliğ ve yıl
test('Yapı birim maliyeti: seçili yılın tebliği, tarihi ve bağlantısı birlikte değişir', () => {
  assert.equal(YIL, 2026); assert.equal(RG.sayi, '33157');
  assert.ok(RG.url.includes('/2026/02/20260203-4.htm') && RG.tarih.endsWith('.2026') && RG.uzun.endsWith('2026') && RG.en.endsWith('2026'));
  assert.equal(ONCEKI.yil, 2025); assert.equal(ONCEKI.rg.sayi, '32799');
  assert.ok(ONCEKI.rg.url.includes('32799') && [ONCEKI.rg.tarih, ONCEKI.rg.uzun, ONCEKI.rg.en].every((x) => x.endsWith('2025')));
  assert.deepEqual(Object.keys(ONCEKI.tl), GRUPLAR.map((g) => g.id));
});

// ---------------------------------------------------------------- teknik okuma sözlüğü
test('Sesli okuma: birim, sayı, kısaltma ve formül', () => {
  const t = (a, b, l) => assert.equal(seslendir(a, l), b);
  t('21.050 TL/m²', 'metrekare başına yirmi bir bin elli lira');
  t('Bedel 21.050 TL/m²’dir.', 'Bedel metrekare başına yirmi bir bin elli liradır.');
  t('6,48 m³ beton', 'altı virgül kırk sekiz metreküp beton');
  t('%88’i', 'yüzde seksen sekizi');
  t('EAC = BAC ÷ CPI', 'i ey si eşittir bi ey si bölü si pi ay');
  t('10.00–10.30 arasında', 'on ile on otuz arasında');
  t('2. ölçümde 17. kat', 'ikinci ölçümde on yedinci kat'); t('Açıklığın 1/4’ü, dayanımın 1/10’udur.', 'Açıklığın dörtte biri, dayanımın onda biridir.'); t('3’üne 3 gün', 'üçüne üç gün');
  t('0,05 m', 'sıfır virgül sıfır beş metre');
  t('22.12.2026 tarihi, 15.150.1005 poz', '22.12.2026 tarihi, 15.150.1005 poz');
  t('TRY 21,050/m²', '21,050 lira per square metre', 'en');
  t('105 kg/m³', '105 kilograms per cubic metre', 'en');
  assert.equal(sayiYazi(1001000), 'bir milyon bin'); assert.equal(sayiYazi(1100), 'bin yüz');
  assert.equal(tabloOzet(['Zaman', 'Süre'], 3), 'Tabloda 3 satır var ve şu bilgiler karşılaştırılıyor: Zaman ve Süre.');
});

// ---------------------------------------------------------------- yazı kategorileri
test('Kategoriler: her yazının yeri var, yerler tanımlı, her konunun İngilizce adresi var', () => {
  const adlar = readdirSync(new URL('../src/content/yazilar/', import.meta.url)).filter((f) => f.endsWith('.md') && !f.startsWith('_')).map((f) => f.slice(0, -3));
  assert.deepEqual(Object.keys(YERLER).sort(), adlar.sort());
  const gecerli = new Set([...KONULAR.flatMap((k) => k.alt.map((a) => `${k.id}/${a[0]}`))]);
  for (const [ad, y] of Object.entries(YERLER)) {
    for (const x of y) assert.ok(gecerli.has(x), `${ad}: ${x}`);
    const konu = y.filter((x) => x.includes('/')).map((x) => x.split('/')[0]);
    assert.equal(new Set(konu).size, konu.length, `${ad}: aynı konuda 2 alt konu`);
    if (y.length) assert.ok(y[0].includes('/'), `${ad}: ana konu ilk sırada olmalı`);
  }
  assert.deepEqual(KONULAR.map((k) => k.yol).sort(), Object.keys(KONU_EN).sort());
});

// ---------------------------------------------------------------- sözlük konuları ve yapı malzemeleri
test('sözlük: her terimin konusu ve 7 dilde çizimi var; malzeme gruplarının metni her dilde aynı terimleri anlatır', async () => {
  const { SOZLUK, MALZEME, terimYeri } = await import('../src/data/sozluk-konu.ts');
  const { GRUP_EN, TERIM_EN } = await import('../src/data/adresler.ts');
  const DIL = ['tr', 'en', 'de', 'fr', 'es', 'ar', 'ru'];
  const KISA = JSON.parse(readFileSync(new URL('../src/data/terim-kisa.json', import.meta.url), 'utf8'));
  const cizimi = Object.fromEntries(KISA.terimler.map((t) => [t.id, t.ciz]));
  const hepsi = Object.keys(TERIM_EN), konulu = new Set(SOZLUK.flatMap((k) => k.alt.flatMap((a) => a.t)));
  assert.deepEqual([...konulu].filter((id) => !hepsi.includes(id)), []);
  for (const id of hepsi) {
    assert.ok(terimYeri(id).alt, id);
    for (const d of DIL) for (const u of ['svg', 'png']) assert.ok(existsSync(new URL(`../public/sozluk/${d === 'tr' ? '' : d + '/'}${cizimi[id] ?? id}.${u}`, import.meta.url)), `${d} ${id}.${u}`);
  }
  assert.deepEqual(MALZEME.alt.map((a) => a.id).sort(), Object.keys(GRUP_EN).sort());
  const tr = (await import('../src/data/malzeme/tr.ts')).M;
  for (const d of DIL) {
    const { M } = await import(`../src/data/malzeme/${d}.ts`);
    for (const a of MALZEME.alt) {
      assert.deepEqual(M[a.id][3].map((x) => x[0]), tr[a.id][3].map((x) => x[0]), `${d} ${a.id}`);
      for (const [id] of M[a.id][3]) assert.ok(hepsi.includes(id), id);
    }
  }
  // Çizim altındaki terim listesinde her kimliğin bir sözlük sayfası var
  for (const id of Object.values(KISA.cizim).flat()) assert.ok(hepsi.includes(id), `cizim-terim.txt: ${id}`);
  assert.equal(new Set(Object.values(TERIM_EN)).size, hepsi.length, 'yinelenen İngilizce adres');
});

test('kısa maddelerin ayrıntılı metni 7 dilde eksiksiz', () => {
  const dir = new URL('../src/data/kisa-zengin/', import.meta.url);
  const ids = new Set(JSON.parse(readFileSync(new URL('../src/data/terim-kisa.json', import.meta.url))).terimler.map((t) => t.id));
  const gorulen = new Map();
  for (const f of readdirSync(dir)) {
    for (const blok of readFileSync(new URL(f, dir), 'utf8').split(/^@/m).filter((x) => x.trim())) {
      const [id, ...satir] = blok.trim().split('\n');
      assert.ok(ids.has(id), `${f}: bilinmeyen madde ${id}`);
      assert.ok(!gorulen.has(id), `${id} 2 kez yazılmış`);
      const diller = {};
      let d;
      for (const s of satir.map((x) => x.trim()).filter(Boolean)) {
        if (/^[a-z]{2}$/.test(s)) diller[(d = s)] = '';
        else diller[d] += s[0];
      }
      for (const dil of ['tr', 'en', 'de', 'fr', 'es', 'ar', 'ru']) assert.equal(diller[dil], 'UNNNHOTQQS', `${id} ${dil}`);
      gorulen.set(id, true);
    }
  }
});
