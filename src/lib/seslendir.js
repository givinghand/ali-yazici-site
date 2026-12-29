// Teknik okuma sözlüğü: yazıdaki birim, kısaltma, formül ve sayıların konuşma karşılığı.
// "21.050 TL/m²" → "metrekare başına yirmi bir bin elli lira". Ekrandaki metin değişmez, yalnız sesli okumaya giden metin değişir.

const BIR = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
const ON = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];
const BASAMAK = ['', 'bin', 'milyon', 'milyar', 'trilyon'];
/** Tam sayıyı Türkçe yazıya çevirir: 21050 → "yirmi bir bin elli". */
export function sayiYazi(n) {
  if (!n) return 'sıfır';
  const p = [];
  for (let i = 0; n > 0; i++, n = Math.floor(n / 1000)) {
    const u = n % 1000; if (!u) continue;
    const y = Math.floor(u / 100), w = [];
    if (y) w.push(y > 1 ? BIR[y] : '', 'yüz');
    w.push(ON[Math.floor((u % 100) / 10)], BIR[u % 10]);
    const t = i === 1 && u === 1 ? '' : w.filter(Boolean).join(' '); // 1.000 "bin" okunur, "bir bin" değil
    p.unshift([t, BASAMAK[i]].filter(Boolean).join(' '));
  }
  return p.join(' ');
}
const SIRA = { bir: 'birinci', iki: 'ikinci', üç: 'üçüncü', dört: 'dördüncü', beş: 'beşinci', altı: 'altıncı', yedi: 'yedinci', sekiz: 'sekizinci', dokuz: 'dokuzuncu', on: 'onuncu', yirmi: 'yirminci', otuz: 'otuzuncu', kırk: 'kırkıncı', elli: 'ellinci', altmış: 'altmışıncı', yetmiş: 'yetmişinci', seksen: 'sekseninci', doksan: 'doksanıncı' };
const sirali = (n) => sayiYazi(n).replace(/\p{L}+$/u, (w) => SIRA[w]);
const TSAYI = String.raw`\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?`;
const oku = (s) => {
  const [t, o] = s.replace(/\./g, '').split(',');
  if (t.length > 15) return s;
  let c = sayiYazi(Number(t));
  if (o && /[1-9]/.test(o)) { // 12,00 "on iki"; 0,05 "sıfır virgül sıfır beş"
    const sifir = o.match(/^0*/)[0].length, k = o.slice(sifir);
    c += ` virgül ${'sıfır '.repeat(sifir)}${k.length <= 3 ? sayiYazi(Number(k)) : [...k].map((x) => BIR[x] || 'sıfır').join(' ')}`;
  }
  return c;
};

// [yazım, okunuş, yalnız sayıdan sonra mı]
const BIRIM_TR = [
  ['mn TL', 'milyon lira'], ['M€', 'milyon avro'], ['TL', 'lira'], ['₺', 'lira'], ['EUR', 'avro'], ['€', 'avro'], ['$', 'dolar'],
  ['m²', 'metrekare'], ['m³', 'metreküp'], ['mm', 'milimetre', 1], ['cm', 'santimetre', 1], ['km', 'kilometre', 1], ['m', 'metre', 1],
  ['kWh', 'kilovatsaat'], ['kN', 'kilonewton'], ['MPa', 'megapaskal'], ['kg', 'kilogram', 1], ['ton', 'ton', 1], ['t', 'ton', 1],
  ['°C', 'derece'], ['saat', 'saat', 1], ['sa', 'saat', 1], ['dk', 'dakika', 1], ['sn', 'saniye', 1], ['gün', 'gün', 1], ['ay', 'ay', 1], ['yıl', 'yıl', 1], ['kat', 'kat', 1], ['palet', 'palet', 1], ['kişi', 'kişi', 1], ['litre', 'litre', 1], ['l', 'litre', 1], ['ekip', 'ekip', 1], ['adet', 'adet', 1],
];
const kac = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const B_TR = Object.fromEntries(BIRIM_TR.map(([a, b]) => [a, b]));
const BRE = BIRIM_TR.map(([a]) => kac(a)).join('|');
// Sayı olmadan da çevrilen birimler
const SERBEST = ['TL', '€', 'EUR', 'm²', 'm³', 'kN', 'MPa', 'kg'].map(kac).join('|');
const SON = String.raw`(?![\p{L}\p{N}²³])`, BAS = String.raw`(?<![\p{L}\p{N}²³.,])`;

const HARF = { A: 'a', B: 'be', C: 'ce', D: 'de', E: 'e', F: 'fe', G: 'ge', H: 'he', I: 'ı', İ: 'i', K: 'ka', L: 'le', M: 'me', N: 'en', P: 'pe', R: 're', S: 'se', T: 'te', U: 'u', V: 've', W: 'dabılyu', X: 'iks', Y: 'ye' };
const OKU_TR = { 'AS/RS': 'a es ar es', ASRS: 'a es ar es', 'Yİ-ÜFE': 'yurt içi üretici fiyat endeksi', TÜFE: 'tüfe', TÜİK: 'tüik', RFI: 'ar ef ay', WMS: 'dabılyu em es', WCS: 'dabılyu si es', PLC: 'pi el si', SRM: 'es ar em', BIM: 'bim', FEM: 'fem', FAT: 'fat', SAT: 'sat', EVM: 'i vi em', SPI: 'es pi ay', CPI: 'si pi ay', EAC: 'i ey si', BAC: 'bi ey si', NCR: 'en si ar', BOQ: 'bi o kyu', FIDIC: 'fidik', ISO: 'iso', FIFO: 'fifo', LIFO: 'lifo', DIN: 'din', PV: 'pi vi', EV: 'i vi', AC: 'ey si' };
const HECE = ['KDV', 'SGK', 'TCMB', 'TBK', 'TSE', 'KİK', 'CE', 'EN', 'VDI'];

// "TL’dir" yazımı "te le" okunuşuna göredir; "lira" okununca ek kalınlaşır
const kalin = (e) => e.replace(/[eiüö]/g, (c) => ({ e: 'a', i: 'ı', ü: 'ı', ö: 'a' })[c]);

function tr(s) {
  let t = ` ${s} `;
  // Saat: 10.30 → on otuz (yalnız aralıkta, ek alırken ya da "saat" sözcüğünün yanında)
  const st = (a, b) => `${sayiYazi(Number(a))}${Number(b) ? ` ${Number(b) < 10 ? 'sıfır ' : ''}${sayiYazi(Number(b))}` : ''}`;
  t = t.replace(/(?<![\d.])(\d{2})[.:]([0-5]\d)\s?[–-]\s?(\d{2})[.:]([0-5]\d)(?![\d.]*\d)/g, (_, a, b, c, d) => `${st(a, b)} ile ${st(c, d)} arası`);
  t = t.replace(/(?<![\d.])(\d{2})\.([0-5]\d)(?=[’'])/g, (_, a, b) => st(a, b)).replace(/(saat )(\d{2})[.:]([0-5]\d)(?!\d)/gi, (_, x, a, b) => x + st(a, b));
  // Sıra sayısı: 2. ölçüm → ikinci ölçüm
  t = t.replace(/(?<![\p{L}\p{N}.,/])(\d{1,2})\.(?= \p{Ll})/gu, (m, a) => (Number(a) ? sirali(Number(a)) : m));
  // Beton sınıfı: C30/37
  t = t.replace(/\bC(\d{2})\/(\d{2})\b/g, (_, a, b) => `ce ${sayiYazi(+a)} ${sayiYazi(+b)}`);
  // Kısaltmalar
  for (const [k, v] of Object.entries(OKU_TR)) t = t.replace(new RegExp(`(?<![\\p{L}\\p{N}])${kac(k)}(?![\\p{L}\\p{N}])`, 'gu'), v);
  for (const k of HECE) t = t.replace(new RegExp(`(?<![\\p{L}\\p{N}])${k}(?![\\p{L}\\p{N}])`, 'gu'), [...k].map((h) => HARF[h]).join(' '));
  // Yüzde ve aralıklar
  t = t.replace(new RegExp(`%\\s?(${TSAYI})(?:\\s?[–-]\\s?%?(${TSAYI}))?`, 'g'), (_, a, b) => `yüzde ${oku(a)}${b ? ` ile ${oku(b)} arası` : ''}`);
  t = t.replace(new RegExp(`${BAS}(${TSAYI})\\s?–\\s?(${TSAYI})(?=\\s?(?:${BRE})${SON})`, 'gu'), (_, a, b) => `${oku(a)} ile ${oku(b)} arası `);
  t = t.replace(/ arası {2,}/g, ' arası ');
  // Birim bölü birim: 21.050 TL/m² → metrekare başına … lira
  t = t.replace(new RegExp(`(?:${BAS}(${TSAYI})\\s?)?(?<![\\p{L}\\p{N}])(${BRE})\\/(${BRE})${SON}([’'](\\p{L}+))?`, 'gu'), (_, n, a, b, __, ek) => `${B_TR[b]} başına ${n ? `${oku(n)} ` : ''}${B_TR[a]}${ek ? (/TL|₺/.test(a) ? kalin(ek) : ek) : ''}`);
  // Para simgesi önde: €1.000 → bin avro
  t = t.replace(new RegExp(`(€|\\$|₺)\\s?(${TSAYI})`, 'g'), (_, a, n) => `${oku(n)} ${B_TR[a]}`);
  // Sayı ve birim
  t = t.replace(new RegExp(`${BAS}(${TSAYI})(\\s?(?:bin|milyon|milyar))?\\s?(${BRE})${SON}([’'](\\p{L}+))?`, 'gu'), (_, n, k, a, __, ek) => `${oku(n)}${k || ''} ${B_TR[a]}${ek ? (/TL|₺/.test(a) ? kalin(ek) : ek) : ''}`);
  t = t.replace(new RegExp(`(?<![\\p{L}\\p{N}])(${SERBEST})${SON}([’'](\\p{L}+))?`, 'gu'), (_, a, __, ek) => `${B_TR[a]}${ek ? (/TL/.test(a) ? kalin(ek) : ek) : ''}`);
  // Formül işaretleri
  // Kesir: 1/4’ü → dörtte biri
  t = t.replace(/(?<![\d/.,])(\d)\/(2|3|4|5|10)(?![\d/])(?:[’'](\p{L}+))?/gu, (_, a, b, ek = '') => `${sayiYazi(+b)}${{ 3: 'te', 4: 'te', 5: 'te', 10: 'da' }[b] || 'de'} ${sayiYazi(+a)}${ek ? (+a === 2 ? 's' : '') + (+a < 3 ? ek.replace(/^s/, '').replace(/[ıuü]/g, 'i') : ek) : ''}`);
  t = t.replace(/\s?×\s?/g, ' çarpı ').replace(/\s?÷\s?/g, ' bölü ').replace(/\s?±\s?/g, ' artı eksi ').replace(/\s?≥\s?/g, ' büyük ya da eşit ').replace(/\s?≤\s?/g, ' küçük ya da eşit ').replace(/\s=\s/g, ' eşittir ').replace(/\s\+\s/g, ' artı ').replace(/\s−\s/g, ' eksi ').replace(/−(?=[\p{L}\d])/gu, 'eksi ').replace(/Σ/g, 'toplam ');
  // Kalan binlik ayraçlı ve ondalıklı sayılar; bölüm, tarih ve poz numaralarına dokunulmaz
  t = t.replace(/(?<![\p{L}\p{N}.,])(\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+,\d+)(?!\.?\d)([’'](\p{L}+))?/gu, (_, n, __, ek) => oku(n) + (ek || ''));
  // Ek alan tam sayı: 3’ü → üçü, 4’ü → dördü
  t = t.replace(/(?<![\p{L}\p{N}.,/–-])(\d{1,4})[’'](\p{L}+)/gu, (_, n, ek) => (/^[eiuüı]/.test(ek) ? oku(n).replace(/dört$/, 'dörd') : oku(n)) + ek);
  return t.replace(/ arası arası/g, ' arası').replace(/(\p{Ll})[’'](?=\p{Ll})/gu, '$1');
}

const EN_B = { 'm²': ['square metre', 'square metres'], 'm³': ['cubic metre', 'cubic metres'], mm: ['millimetre', 'millimetres'], cm: ['centimetre', 'centimetres'], km: ['kilometre', 'kilometres'], m: ['metre', 'metres'], kg: ['kilogram', 'kilograms'], t: ['tonne', 'tonnes'], kN: ['kilonewton', 'kilonewtons'], MPa: ['megapascal', 'megapascals'], kWh: ['kilowatt-hour', 'kilowatt-hours'], h: ['hour', 'hours'], min: ['minute', 'minutes'], '°C': ['degree', 'degrees'], day: ['day', 'days'], month: ['month', 'months'], year: ['year', 'years'], pallet: ['pallet', 'pallets'], person: ['person', 'people'], storey: ['storey', 'storeys'], litre: ['litre', 'litres'] };
const EN_P = { TRY: 'lira', '₺': 'lira', EUR: 'euros', '€': 'euros', '$': 'dollars', USD: 'dollars' };
const EBRE = Object.keys(EN_B).sort((a, b) => b.length - a.length).map(kac).join('|');
const ESAYI = String.raw`\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?`;
const OKU_EN = { 'AS/RS': 'A S R S', ASRS: 'A S R S', 'D-PPI': 'domestic producer price index', BOQ: 'bill of quantities', RFI: 'R F I', WMS: 'W M S', WCS: 'W C S', PLC: 'P L C', NCR: 'N C R' };
function en(s) {
  let t = ` ${s} `;
  for (const [k, v] of Object.entries(OKU_EN)) t = t.replace(new RegExp(`(?<![\\p{L}\\p{N}])${kac(k)}(?![\\p{L}\\p{N}])`, 'gu'), v);
  t = t.replace(/\bC(\d{2})\/(\d{2})\b/g, 'C $1 $2');
  const cok = (n) => (Number(n.replace(/,/g, '')) === 1 ? 0 : 1);
  t = t.replace(new RegExp(`(TRY|EUR|USD|€|₺|\\$)\\s?(${ESAYI})(?:\\s?(m|million|k|bn)(?![\\p{L}²³]))?(?:\\/(${EBRE})${SON})?`, 'gu'), (_, p, n, k, b) => `${n}${k ? ` ${{ m: 'million', k: 'thousand', bn: 'billion' }[k] || k}` : ''} ${n === '1' && !k ? EN_P[p].replace(/s$/, '') : EN_P[p]}${b ? ` per ${EN_B[b][0]}` : ''}`);
  t = t.replace(new RegExp(`(TRY|EUR|€)\\/(${EBRE})${SON}`, 'gu'), (_, p, b) => `${EN_P[p]} per ${EN_B[b][0]}`);
  t = t.replace(new RegExp(`(?<![\\d.,])(${ESAYI})\\s?–\\s?(?=${ESAYI})`, 'g'), '$1 to ');
  t = t.replace(new RegExp(`(?:(?<![\\p{L}\\p{N}.,])(${ESAYI})\\s?)?(?<![\\p{L}\\p{N}])(${EBRE})\\/(${EBRE})${SON}`, 'gu'), (_, n, a, b) => `${n ? `${n} ` : ''}${EN_B[a][n ? cok(n) : 1]} per ${EN_B[b][0]}`);
  t = t.replace(new RegExp(`(?<![\\p{L}\\p{N}.,])(${ESAYI})\\s?(m²|m³|mm|cm|km|m|kg|t|kN|MPa|kWh|h|min|°C)${SON}`, 'gu'), (_, n, a) => `${n} ${EN_B[a][cok(n)]}`);
  t = t.replace(/(?<=\d )TL(?![\p{L}])/gu, 'lira');
  t = t.replace(/(?<![\p{L}\p{N}])m²/gu, 'square metres').replace(/(?<![\p{L}\p{N}])m³/gu, 'cubic metres');
  return t.replace(/\s?×\s?/g, ' times ').replace(/\s?÷\s?/g, ' divided by ').replace(/\s?±\s?/g, ' plus or minus ').replace(/\s?≥\s?/g, ' at least ').replace(/\s?≤\s?/g, ' at most ').replace(/\s=\s/g, ' equals ').replace(/\s\+\s/g, ' plus ').replace(/\s−\s/g, ' minus ').replace(/−(?=\d)/g, 'minus ').replace(/Σ/g, 'the sum of ');
}

// Diğer dillerde sayı ve birimler olduğu gibi bırakılır: İngilizce karşılıklar başka dilde okunmaz
export const seslendir = (s, dil = 'tr') => (dil.startsWith('tr') ? tr(s) : dil.startsWith('en') ? en(s) : s).replace(/\s+/g, ' ').replace(/\s([,.;:!?)])/g, '$1').trim();

/** Tablonun tek cümlelik özeti: "Tabloda 3 satır var. Sütunlar: Zaman, Bekleyen, Süre." */
export const tabloOzet = (baslik, satir, dil = 'tr') => {
  const b = baslik.filter(Boolean), tr = dil.startsWith('tr');
  const d = { de: ['Tabellenzeilen', 'Spalten'], fr: ['Lignes du tableau', 'Colonnes'], es: ['Filas de la tabla', 'Columnas'], ar: ['عدد صفوف الجدول', 'الأعمدة'], ru: ['Строк в таблице', 'Столбцы'] }[dil.slice(0, 2)];
  if (d) return `${d[0]}: ${satir}.${b.length ? ` ${d[1]}: ${b.join(', ')}.` : ''}`;
  if (!b.length) return tr ? `Burada ${satir} satırlık bir tablo var.` : `There is a table with ${satir} ${satir === 1 ? 'row' : 'rows'} here.`;
  const son = b.length > 1 ? `${b.slice(0, -1).join(', ')} ${tr ? 've' : 'and'} ${b.at(-1)}` : b[0];
  return tr ? `Tabloda ${satir} satır var ve şu bilgiler karşılaştırılıyor: ${son}.` : `The table has ${satir} ${satir === 1 ? 'row' : 'rows'} covering ${son}.`;
};
