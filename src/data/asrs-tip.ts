// AS/RS tipi yazılarının (asrs-palet-istif-makineli, asrs-raf-tasiyicili-depo, asrs-mini-load, asrs-tepsili-depo, asrs-mekikli-depo)
// 3B çizimleri, kabul tabloları, örnek hesapları ve ortak karşılaştırma tablosu. Yazıda <div data-gorsel="ad"></div> ile yerleştirilir.
// Değerler hesap motorunun kabul listesinden okunur; orada değişen değer yazıda da değişir. Çizimler: scripts/asrs-3b.
import type { S } from '../lib/gorsel';
import type { Lang } from '../i18n';
import { KABUL_MAP } from './asrs-kabuller.js';
import NOKTA from './asrs-3b.json';

type T = (s: S) => string;
type Parca = { ad: S; no: string; v?: S };
const k = (id: string): number => { const r = (KABUL_MAP as Record<string, { deger: number }>)[id]; if (!r) throw new Error(`kabul yok: ${id}`); return r.deger; };
const esc = (s: string) => s.replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const oku = (n: number, h = 2) => (Number.isInteger(n) ? 0 : h);
// Sayı ve birim: Türkçe ve İngilizce yazımı birlikte üretilir, öbür diller İngilizceden çevrilir
const sy = (n: number, h = oku(n)): S => [n.toLocaleString('tr-TR', { minimumFractionDigits: h, maximumFractionDigits: h }), n.toLocaleString('en-GB', { minimumFractionDigits: h, maximumFractionDigits: h })];
const bir = (n: number, b: string, h?: number): S => { const [a, c] = sy(n, h ?? oku(n)); return [`${a} ${b}`, `${c} ${b}`]; };
const ltr = (s: string) => `<bdi dir="ltr">${s}</bdi>`;

// ---- 3B çizim: numaralı noktalar görselin üstüne, açıklaması altına yazılır
const cizim = (ad: string, alt: S, l: Parca[]) => (t: T) => {
  const n = (NOKTA as unknown as Record<string, Record<string, number[]>>)[ad];
  return `<figure class="a3" data-noix><div class="a3-g"><img src="/gorseller/asrs/${ad}.webp" srcset="/gorseller/asrs/${ad}-900.webp 900w, /gorseller/asrs/${ad}.webp 1800w" sizes="(max-width: 860px) 100vw, 820px" width="1800" height="1200" alt="${esc(t(alt))}" loading="lazy" decoding="async">${l.map((p) => `<i style="left:${n[p.no][0]}%;top:${n[p.no][1]}%" aria-hidden="true">${p.no}</i>`).join('')}</div><figcaption><ul>${l.map((p) => `<li><i aria-hidden="true">${p.no}</i><span>${esc(t(p.ad))}${p.v ? ` <b>${ltr(esc(t(p.v)))}</b>` : ''}</span></li>`).join('')}</ul></figcaption></figure>`;
};
const p = (no: string, tr: string, en: string, v?: S): Parca => ({ no, ad: [tr, en], v });
const iki = (a: S, b: S): S => [`${a[0]} / ${b[0]}`, `${a[1]} / ${b[1]}`];

const KIYAS = (vurgu: string) => cizim(`kiyas-${vurgu}`, ['Beş AS/RS tipinin aynı ölçekte 3B kıyası', '3D comparison of five AS/RS types at the same scale'], [
  p('1', 'İstif makineli palet, bina içinde', 'Pallet crane AS/RS, inside a building'),
  p('2', 'Raf taşıyıcılı', 'Rack-supported'),
  p('3', 'Mini-load', 'Mini-load'),
  p('4', 'Tepsili', 'Tray'),
  p('5', 'Mekikli palet', 'Pallet shuttle')]);

// ---- tablolar
// Sayı ile birimi, işlem ile sayısı aynı satırda kalır
const tek = (s: string) => s.replace(/(\d) (?=(?:m²?|kg|م²?|كغ|м²?|кг|×)(?![\p{L}]))|([÷−]) (?=\d)/gu, '$1$2\u00a0');
const tablo = (bas: S[], sat: (S | string)[][]) => (t: T) => `<table><thead><tr>${bas.map((b) => `<th>${esc(t(b))}</th>`).join('')}</tr></thead><tbody>${sat.map((r) => `<tr>${r.map((h) => `<td>${tek(esc(typeof h === 'string' ? h : t(h)))}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const kabul = (sat: [S, S, S][]) => tablo([['Kabul', 'Assumption'], ['Değer', 'Value'], ['Not', 'Note']], sat);
const ornek = (bas: S, sat: [S, S][], not: S) => (t: T) => `<figure class="gr a3-h"><p class="gr-h">${esc(t(bas))}</p><dl>${sat.map(([a, f]) => `<div><dt>${esc(t(a))}</dt><dd>${ltr(esc(t(f)))}</dd></div>`).join('')}</dl><p class="gr-n">${esc(t(not))}</p></figure>`;

// ---- örnek hesaplar (yerlesim() ile aynı formüller: src/lib/asrs-motor.js)
const kat = (H: number, ara: number) => Math.floor((H - k('G.altUst')) / ara);
const PAL = (() => {
  const A = 6, d = 2, L = 100, H = 20, n = Math.floor(H / k('G.katOto'));
  const en = (tip: string) => A * (k(`G.kor.${tip}`) + 2 * d * k('G.derin.palet')) + (A - 1) * k('G.sirt') + k('G.yan');
  const kap = (tip: string) => Math.floor(A * 2 * d * n * Math.floor((L - k('G.boyPay')) / k(`G.cep.${tip}`)) * k('G.dolu'));
  return { A, L, H, n, en, kap, ray: A * (L - k('G.rayPay')) };
})();
const KUTU = (() => {
  const A = 4, L = 40, H = 12, g = Math.floor((L - k('G.boyPay')) / k('G.goz.kutu')), sik = 0.3;
  const konum = (ara: number) => A * 2 * kat(H, ara) * k('G.gozK.kutu') * g;
  return { A, L, H, g, sik, konum, n: kat(H, k('G.kat.kutu')), nSik: kat(H, sik), en: A * (k('G.kor.kutu') + 2 * k('G.derin.kutu')) + (A - 1) * k('G.sirt') + k('G.yan') };
})();
const TEPSI = (() => {
  const A = 2, L = 30, H = 10, goz = 2.6, ara = 0.55, boy = 2.4, der = 0.8, g = Math.floor((L - k('G.boyPay')) / goz), n = kat(H, ara), adet = A * 2 * n * g;
  return { A, L, H, goz, ara, g, n, adet, alan: Math.round(adet * boy * der) };
})();
const MEKIK = (() => { const h = 150, n = 5; return { h, n, arac: Math.ceil(h / k('C.qShuttle')), lift: Math.ceil(h / k('C.qLift')) }; })();
const aralik = (a: number, b: number, birim: string, h = 1): S => { const x = sy(a, h), y = sy(b, h); return [`${x[0]}–${y[0]} ${birim}`, `${x[1]}–${y[1]} ${birim}`]; };
const YAN: [S, S, S] = [['Yan duvar payı', 'Side wall allowance'], bir(k('G.yan'), 'm'), ['Binanın iki yanı için toplam', 'Total for both sides of the building']];
const SIRT: [S, S, S] = [['Sırt sırta raflar arası boşluk', 'Gap between back-to-back racks'], bir(k('G.sirt'), 'm'), ['Ortadaki her çiftte bir kez sayılır', 'Counted once for each pair in the middle']];
const ANKRAJ: [S, S, S] = [['Ayak başına ankraj', 'Anchors per upright'], sy(k('F.ankrajAyak')), ['Ankraj sayısı = ayak × 4', 'Number of anchors = uprights × 4']];
const HAT: [S, S, S] = [['Deprem hattı', 'Seismic lines'], ['koridor + 1', 'aisles + 1'], ['2 kenar hattı, ortada sırt sırta çiftlere birer hat', '2 edge lines plus one for each back-to-back pair']];
const dolu: [S, S, S] = [['Doluluk payı', 'Usable share'], [`%${sy(k('G.dolu') * 100)[0]}`, `${sy(k('G.dolu') * 100)[1]}%`], ['Konumların bir bölümü bakım ve aktarma için boş kalır', 'Some locations stay empty for maintenance and transfers']];
const ust: [S, S, S] = [['Raf altı ve üstü boşluk', 'Clearance below and above the rack'], bir(k('G.altUst'), 'm'), ['Bina yüksekliğinden düşülür', 'Deducted from the building height']];

export const ASRS_SVG: Record<string, (t: T, lang: Lang) => string> = {
  'asrs-palet-sistem': cizim('palet-sistem', ['İstif makineli palet deposunun 3B görünüşü', '3D view of a pallet warehouse with stacker cranes'], [
    p('1', 'Palet rafı', 'Pallet rack'),
    p('2', 'İstif makinesi', 'Stacker crane'),
    p('3', 'Ray', 'Rail'),
    p('4', 'Palet teslim noktası', 'Pallet transfer point'),
    p('5', 'Ön bölge konveyörü', 'Front zone conveyor'),
    p('6', 'Ayrı bina çeliği', 'Separate building steel')]),
  'asrs-palet-modul': cizim('palet-modul', ['Paletli rafta koridor eni, göz boyu, kat aralığı ve konum derinliği', 'Aisle width, bay length, level pitch and location depth in a pallet rack'], [
    p('A', 'Koridor eni, Euro / standart palet', 'Aisle width, Euro / standard pallet', iki(bir(k('G.kor.eur'), 'm'), bir(k('G.kor.std'), 'm'))),
    p('B', 'Göz boyu', 'Bay length', bir(k('G.goz.palet'), 'm')),
    p('C', 'Kat aralığı', 'Level pitch', bir(k('G.kat.palet'), 'm')),
    p('D', 'Konum derinliği', 'Location depth', bir(k('G.derin.palet'), 'm')),
    p('1', 'Gözde 2 standart palet', '2 standard pallets in a bay'),
    p('2', 'Gözde 3 Euro palet', '3 Euro pallets in a bay')]),
  'asrs-kabuk-sistem': cizim('kabuk-sistem', ['Çatısı ve cephesi rafa oturan deponun 3B görünüşü', '3D view of a warehouse whose roof and façade rest on the rack'], [
    p('1', 'Çatı kaplaması', 'Roof cladding'),
    p('2', 'Rafa oturan çatı makası', 'Roof truss resting on the rack'),
    p('3', 'Cephe kaplaması', 'Façade cladding'),
    p('4', 'Cephe kuşağı', 'Façade rail'),
    p('5', 'Binayı taşıyan raf', 'Rack that carries the building'),
    p('6', 'İstif makinesi', 'Stacker crane')]),
  'asrs-deprem': cizim('deprem', ['Raf sıraları, deprem hatları, çapraz ve kirişler', 'Rack rows, seismic lines, braces and beams'], [
    p('1', 'Deprem çaprazı', 'Seismic brace'),
    p('2', 'Deprem kirişi', 'Seismic beam'),
    p('3', 'Sırt sırta çiftin ortak hattı', 'Shared line of a back-to-back pair'),
    p('4', 'Kenar sırasının kendi hattı', 'Own line of an edge row'),
    p('5', 'Kenardaki tek raf sırası', 'Single rack row at the edge'),
    p('6', 'Ayak ve ankraj', 'Upright foot and anchors')]),
  'asrs-ankraj': cizim('ankraj', ['Raf ayağı, taban plakası ve dört ankrajın kesiti', 'Cutaway of a rack foot, base plate and four anchors'], [
    p('1', 'Raf dikmesi', 'Rack upright'),
    p('2', 'Taban plakası', 'Base plate'),
    p('3', 'Ankraj, ayak başına 4 adet', 'Anchors, 4 per upright'),
    p('4', 'Grout', 'Grout'),
    p('5', 'Beton temel', 'Concrete foundation')]),
  'asrs-kutu-sistem': cizim('kutu-sistem', ['Mini-load deposunun 3B görünüşü', '3D view of a mini-load warehouse'], [
    p('1', 'Kasa rafı', 'Tote rack'),
    p('2', 'Hafif istif makinesi', 'Light stacker crane'),
    p('3', 'Koridor başı konveyörü', 'Conveyor at the aisle end'),
    p('4', 'Toplama konveyörü', 'Picking conveyor'),
    p('5', 'Toplama istasyonu', 'Picking station')]),
  'asrs-kutu-modul': cizim('kutu-modul', ['Kasa rafının ölçüleri, yanında ölçek için Euro palet', 'Dimensions of a tote rack, with a Euro pallet for scale'], [
    p('A', 'Koridor eni', 'Aisle width', bir(k('G.kor.kutu'), 'm')),
    p('B', 'Göz boyu', 'Bay length', bir(k('G.goz.kutu'), 'm')),
    p('C', 'Kat aralığı', 'Level pitch', bir(k('G.kat.kutu'), 'm')),
    p('D', 'Konum derinliği', 'Location depth', bir(k('G.derin.kutu'), 'm')),
    p('1', 'Kasa', 'Tote', ['600 × 400 mm', '600 × 400 mm']),
    p('2', 'Ölçek için Euro palet', 'Euro pallet for scale')]),
  'asrs-tepsi-sistem': cizim('tepsi-sistem', ['Tepsili deponun 3B görünüşü', '3D view of a tray warehouse'], [
    p('1', 'Tepsi rafı', 'Tray rack'),
    p('2', 'Tepsi taşıyan makine', 'Machine carrying a tray'),
    p('3', 'İstasyondaki tepsi', 'Tray at the workstation'),
    p('4', 'Operatör ekranı', 'Operator screen'),
    p('5', 'İkinci istasyon', 'Second workstation')]),
  'asrs-tepsi-modul': cizim('tepsi-modul', ['Tepsi rafının ölçüleri, yanında ölçek için Euro palet', 'Dimensions of a tray rack, with a Euro pallet for scale'], [
    p('A', 'Koridor eni', 'Aisle width'),
    p('B', 'Göz boyu', 'Bay length'),
    p('C', 'Kat aralığı', 'Level pitch'),
    p('D', 'Konum derinliği', 'Location depth'),
    p('1', 'Tepsi', 'Tray', ['2,4 × 0,8 m', '2.4 × 0.8 m']),
    p('2', 'Ölçek için Euro palet', 'Euro pallet for scale')]),
  'asrs-mekik-sistem': cizim('mekik-sistem', ['Mekikli palet deposunun 3B görünüşü', '3D view of a pallet shuttle warehouse'], [
    p('1', 'Derin kanallı raf', 'Deep-lane rack'),
    p('2', 'Katta çalışan ana araç', 'Carrier working on a level'),
    p('3', 'Palet asansörü', 'Pallet lift'),
    p('4', 'Giriş ve çıkış konveyörü', 'Infeed and outfeed conveyor')]),
  'asrs-mekik-modul': cizim('mekik-modul', ['Kanal rafının ölçüleri, ana araç ve mekik', 'Dimensions of a lane rack, with carrier and shuttle'], [
    p('A', 'Koridor eni', 'Aisle width', bir(k('G.kor.shuttle'), 'm')),
    p('B', 'Kanal eni', 'Lane width', bir(k('G.goz.shuttle'), 'm')),
    p('C', 'Kat aralığı', 'Level pitch', bir(k('G.kat.shuttle'), 'm')),
    p('D', 'Kanal derinliği, projeden girilir', 'Lane depth, entered from the project'),
    p('1', 'Ana araç', 'Carrier'),
    p('2', 'Mekik', 'Shuttle'),
    p('3', 'Kanal rayı', 'Lane rail')]),
  'asrs-kabul-palet': kabul([
    [['Kat aralığı', 'Level pitch'], bir(k('G.kat.palet'), 'm'), ['1–2,5 m arası projeden girilir', 'Enter 1–2.5 m from the project']],
    [['Kat sayısı', 'Number of levels'], ['yükseklik ÷ 2', 'height ÷ 2'], ['Yalnız kat girilmediğinde, metre üzerinden', 'Only when levels are not entered, in metres']],
    [['Göz boyu', 'Bay length'], bir(k('G.goz.palet'), 'm'), ['3 Euro ya da 2 standart palet', '3 Euro or 2 standard pallets']],
    [['Koridor eni, Euro palet', 'Aisle width, Euro pallet'], bir(k('G.kor.eur'), 'm'), ['1,5–1,8 m aralığının ortası', 'Middle of the 1.5–1.8 m range']],
    [['Koridor eni, standart palet', 'Aisle width, standard pallet'], bir(k('G.kor.std'), 'm'), ['1,7–2,0 m aralığının ortası', 'Middle of the 1.7–2.0 m range']],
    [['Konum derinliği', 'Location depth'], bir(k('G.derin.palet'), 'm'), ['Çift derinlikli rafta her yanda iki kez sayılır', 'Counted twice on each side in a double-deep rack']],
    SIRT, YAN, dolu,
    [['Ray boyu', 'Rail length'], [`raf boyu − ${k('G.rayPay')} m`, `rack length − ${k('G.rayPay')} m`], ['Yalnız alt ray; üst kılavuz çelik tonajındadır', 'Bottom rail only; the top guide is in the steel tonnage']],
    ANKRAJ]),
  'asrs-kabul-kabuk': kabul([
    [['Koridor, göz ve kat', 'Aisle, bay and level'], ['paletli tiple aynı', 'same as the pallet type'], ['Raf düzeni istif makineli depoyla ortaktır', 'The rack layout is shared with the stacker crane type']],
    [['Çelik, konum başına', 'Steel per location'], bir(Math.round(k('C.celik.rackclad') * 1000), 'kg', 0), [`${k('C.hRef')} m yükseklikte; yükseklik, yük ve depremle değişir`, `At ${k('C.hRef')} m height; changes with height, load and seismicity`]],
    [['Bina içi rafta aynı değer', 'Same figure for a rack inside a building'], bir(Math.round(k('C.celik.palet') * 1000), 'kg', 0), ['Ayrı binanın çeliği dahil değildir', 'Excludes the steel of the separate building']],
    HAT,
    [['Hat üzerinde bağlantı', 'Connections along a line'], ['her 1, 2, 3 ya da 5 kolonda bir', 'every 1, 2, 3 or 5 columns'], ['Aralık açıldıkça işçilik azalır', 'Labour falls as the spacing grows']],
    [['Yükseklik bölümü', 'Height section'], bir(k('C.depAdim'), 'm'), ['Her bölümde 2 çapraz, 1 kiriş', '2 braces and 1 beam in each section']],
    [['Çapraz ve kirişin işçilik ağırlığı', 'Labour weight of braces and beams'], [`${k('C.depAgir')} ×`, `${k('C.depAgir')} ×`], ['Bir kolon bağlantısına göre', 'Compared with one column connection']],
    ANKRAJ]),
  'asrs-kabul-kutu': kabul([
    [['Kat aralığı', 'Level pitch'], bir(k('G.kat.kutu'), 'm'), ['Alçak kasada 0,30 m olabilir', 'Can be 0.30 m for low totes']],
    [['Göz boyu', 'Bay length'], bir(k('G.goz.kutu'), 'm'), ['Gözde 2 kasa sayılır; 400 mm kasada 3 sığabilir', '2 totes counted per bay; 3 may fit at 400 mm width']],
    [['Koridor eni', 'Aisle width'], bir(k('G.kor.kutu'), 'm'), ['Kasa boyuna ve makineye göre', 'Depends on tote length and machine']],
    [['Konum derinliği', 'Location depth'], bir(k('G.derin.kutu'), 'm'), ['600 mm kasa ve çalışma payı', '600 mm tote plus working clearance']],
    [['Konum başına yük', 'Load per location'], bir(k('G.yuk.kutu'), 'kg'), ['Kasa dahil', 'Including the tote']],
    ust, SIRT, YAN, dolu, ANKRAJ]),
  'asrs-kabul-tepsi': kabul([
    [['Kat aralığı', 'Level pitch'], bir(k('G.kat.kutu'), 'm'), ['Tepsideki en yüksek ürüne göre girilir', 'Enter it from the tallest item on the tray']],
    [['Göz boyu', 'Bay length'], bir(k('G.goz.kutu'), 'm'), ['Büyük tepside tepsi boyu ve pay girilir', 'For large trays enter tray length plus clearance']],
    [['Gözdeki konum', 'Locations per bay'], sy(k('G.gozK.kutu')), ['Büyük tepside 1 olur', 'Becomes 1 for large trays']],
    [['Koridor eni', 'Aisle width'], bir(k('G.kor.kutu'), 'm'), ['80 cm derin tepside genişletilir', 'Widen it for trays 80 cm deep']],
    [['Konum derinliği', 'Location depth'], bir(k('G.derin.kutu'), 'm'), ['Tepsi derinliğine göre değişir', 'Changes with tray depth']],
    ust, SIRT, YAN, ANKRAJ]),
  'asrs-kabul-mekik': kabul([
    [['Kat aralığı', 'Level pitch'], bir(k('G.kat.shuttle'), 'm'), ['Mekik ve ray yüksekliği dahil', 'Includes shuttle and rail height']],
    [['Kanal eni', 'Lane width'], bir(k('G.goz.shuttle'), 'm'), ['Her kanalda bir palet eni', 'One pallet width in each lane']],
    [['Koridor eni', 'Aisle width'], bir(k('G.kor.shuttle'), 'm'), ['Ana araç ve palet eni', 'Carrier and pallet width']],
    [['Kanal derinliği', 'Lane depth'], ['projeden', 'from the project'], ['Ürün başına palet sayısına göre', 'Based on pallets per product']],
    [['Bina eni', 'Building width'], ['projeden', 'from the project'], ['Kanal derinliği bilinmeden hesaplanamaz', 'Cannot be calculated without the lane depth']],
    [['Araç kapasitesi', 'Vehicle capacity'], [`saatte ${k('C.qShuttle')} palet`, `${k('C.qShuttle')} pallets per hour`], ['Katta çalışan her araç için', 'For each vehicle on a level']],
    [['Asansör kapasitesi', 'Lift capacity'], [`saatte ${k('C.qLift')} palet`, `${k('C.qLift')} pallets per hour`], ['Çoğu projede sınırı asansör koyar', 'In most projects the lift sets the limit']],
    ANKRAJ]),
  'asrs-ornek-palet': ornek([`${PAL.A} koridor, çift derinlikli, ${PAL.L} m boy, ${PAL.H} m yükseklik`, `${PAL.A} aisles, double-deep, ${PAL.L} m long, ${PAL.H} m high`], [
    [['Kat', 'Levels'], sy(PAL.n)],
    [['Bina eni, Euro palet', 'Building width, Euro pallet'], bir(PAL.en('eur'), 'm', 1)],
    [['Bina eni, standart palet', 'Building width, standard pallet'], bir(PAL.en('std'), 'm', 1)],
    [['Kapasite, Euro palet', 'Capacity, Euro pallet'], sy(PAL.kap('eur'))],
    [['Kapasite, standart palet', 'Capacity, standard pallet'], sy(PAL.kap('std'))],
    [['Ray', 'Rail'], bir(PAL.ray, 'm')]],
    ['Bina eni = koridor × (koridor eni + 4 × konum derinliği) + (koridor − 1) × sırt sırta boşluk + yan pay.', 'Building width = aisles × (aisle width + 4 × location depth) + (aisles − 1) × back-to-back gap + side allowance.']),
  'asrs-ornek-kutu': ornek([`${KUTU.A} koridor, tek derinlikli, ${KUTU.L} m boy, ${KUTU.H} m yükseklik`, `${KUTU.A} aisles, single-deep, ${KUTU.L} m long, ${KUTU.H} m high`], [
    [['Bina eni', 'Building width'], bir(KUTU.en, 'm', 1)],
    [['Bir sıradaki göz', 'Bays in a row'], sy(KUTU.g)],
    [['Kat, 45 cm aralıkla', 'Levels at 45 cm pitch'], sy(KUTU.n)],
    [['Konum, 45 cm aralıkla', 'Locations at 45 cm pitch'], sy(KUTU.konum(k('G.kat.kutu')))],
    [['Kat, 30 cm aralıkla', 'Levels at 30 cm pitch'], sy(KUTU.nSik)],
    [['Konum, 30 cm aralıkla', 'Locations at 30 cm pitch'], sy(KUTU.konum(KUTU.sik))]],
    ['Konum = koridor × 2 yan × kat × gözdeki kasa × göz.', 'Locations = aisles × 2 sides × levels × totes per bay × bays.']),
  'asrs-ornek-tepsi': ornek([`${TEPSI.A} koridor, ${TEPSI.L} m boy, ${TEPSI.H} m yükseklik, 2,4 × 0,8 m tepsi`, `${TEPSI.A} aisles, ${TEPSI.L} m long, ${TEPSI.H} m high, 2.4 × 0.8 m trays`], [
    [['Göz boyu', 'Bay length'], bir(TEPSI.goz, 'm')],
    [['Kat aralığı', 'Level pitch'], bir(TEPSI.ara, 'm')],
    [['Bir sıradaki göz', 'Bays in a row'], sy(TEPSI.g)],
    [['Kat', 'Levels'], sy(TEPSI.n)],
    [['Tepsi', 'Trays'], sy(TEPSI.adet)],
    [['Tepsi alanı', 'Tray area'], bir(TEPSI.alan, 'm²')]],
    ['Tepsi = koridor × 2 yan × kat × göz. Alan, tepsi sayısı × 1,92 m².', 'Trays = aisles × 2 sides × levels × bays. Area is the number of trays × 1.92 m².']),
  'asrs-ornek-mekik': ornek([`Saatte ${MEKIK.h} palet, ${MEKIK.n} kat`, `${MEKIK.h} pallets per hour, ${MEKIK.n} levels`], [
    [['Araç hesabı', 'Vehicle calculation'], [`${MEKIK.h} ÷ ${k('C.qShuttle')}`, `${MEKIK.h} ÷ ${k('C.qShuttle')}`]],
    [['Araç sayısı', 'Number of vehicles'], sy(MEKIK.arac)],
    [['Asansör hesabı', 'Lift calculation'], [`${MEKIK.h} ÷ ${k('C.qLift')}`, `${MEKIK.h} ÷ ${k('C.qLift')}`]],
    [['Asansör sayısı', 'Number of lifts'], sy(MEKIK.lift)]],
    ['Sonuç yukarı yuvarlanır. Araçlar katlara dağıtılır, asansör sayısı ayrıca kontrol edilir.', 'Results are rounded up. Vehicles are spread over the levels and the lifts are checked separately.']),
  'asrs-kiyas-palet': KIYAS('palet'),
  'asrs-kiyas-kabuk': KIYAS('kabuk'),
  'asrs-kiyas-kutu': KIYAS('kutu'),
  'asrs-kiyas-tepsi': KIYAS('tepsi'),
  'asrs-kiyas-mekik': KIYAS('mekik'),
  'asrs-kiyas-tablo': tablo([['Tip', 'Type'], ['Yük', 'Load'], ['Kat aralığı', 'Level pitch'], ['Koridor eni', 'Aisle width'], ['Yükseklik', 'Height'], ['Erişim', 'Access'], ['Güçlü yanı', 'Strength']], [
    [['İstif makineli palet', 'Pallet stacker crane'], ['palet', 'pallet'], aralik(1, 2.5, 'm'), aralik(1.5, 2, 'm'), [`${k('G.Hmax.palet')} m'ye kadar`, `up to ${k('G.Hmax.palet')} m`], ['her palete', 'every pallet'], ['Mevcut binaya kurulur', 'Fits an existing building']],
    [['Raf taşıyıcılı', 'Rack-supported'], ['palet', 'pallet'], aralik(1, 2.5, 'm'), aralik(1.5, 2, 'm'), [`${k('G.Hmax.palet')} m'ye kadar`, `up to ${k('G.Hmax.palet')} m`], ['her palete', 'every pallet'], ['Ayrı bina çeliği gerekmez', 'No separate building steel']],
    [['Mini-load', 'Mini-load'], ['kasa, koli', 'tote, carton'], aralik(0.3, k('G.kat.kutu'), 'm', 2), ['yaklaşık 1 m', 'about 1 m'], [`${k('G.Hmax.kutu')} m'ye kadar`, `up to ${k('G.Hmax.kutu')} m`], ['her kasaya', 'every tote'], ['Çok ürün, küçük sipariş', 'Many products, small orders']],
    [['Tepsili', 'Tray'], ['tepsi', 'tray'], ['ürüne göre', 'by product'], ['tepsiye göre', 'by tray'], [`${k('G.Hmax.kutu')} m'ye kadar`, `up to ${k('G.Hmax.kutu')} m`], ['her tepsiye', 'every tray'], ['Boyu farklı parçalar', 'Parts of different sizes']],
    [['Mekikli palet', 'Pallet shuttle'], ['palet', 'pallet'], ['paletten biraz büyük', 'slightly above pallet type'], bir(k('G.kor.shuttle'), 'm'), [`${k('G.Hmax.shuttle')} m'ye kadar`, `up to ${k('G.Hmax.shuttle')} m`], ['kanalın önündekine', 'front of the lane'], ['Yoğun depolama', 'Dense storage']]]),
};
