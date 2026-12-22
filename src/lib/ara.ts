// Arama: hakedis, hakediş ve HAKEDİŞ aynı sonucu verir; m² ile m2 bir sayılır.
export const sade = (s: string) =>
  s.replace(/[İIı]/g, 'i').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss');

// Aynı kavramın yazımları. Yazılan ya da kayıtta geçen biçimlerden biri bulununca ortak bir etiket (~ad) kullanılır.
// AS/RS bütün sistemin, SRM tek makinenin adıdır; ikisi ayrı etikettir.
const ES: [string, RegExp][] = [
  ['asrs', /(?<![a-z0-9])as ?[\/-]? ?rs(?![a-z0-9])|otomatik depo|automated (warehouse|storage)/g],
  ['srm', /(?<![a-z0-9])srm(?![a-z0-9])|istif makine|stacker crane/g],
  ['taseron', /taseron|alt yuklenici|subcontract/g],
  ['minha', /(?<![a-z0-9])minha(?![a-z0-9])|bosluk dus|bosluklari dus|bosluklar dus|bosluk satir|deduct(ing|ion of)? openings|openings? (deduct|line)/g],
  ['ufe', /(?<![a-z0-9])(yi-?ufe|d-?ppi)(?![a-z0-9])|producer price index|uretici fiyat endeksi/g],
];
export type Kayit = { duz: string; tr: string; bas: string };
const etiketli = (duz: string) => duz + ES.filter(([, r]) => (r.lastIndex = 0, r.test(duz))).map(([k]) => ` ~${k}`).join('');
// Kayıt metnini aramaya hazırlar: sade metin + geçen kavramların etiketleri, bir de Türkçe harfleri korunmuş hâli
export const kayit = (metin: string, baslik = ''): Kayit => {
  return { duz: etiketli(sade(metin)), tr: metin.toLocaleLowerCase('tr'), bas: etiketli(sade(baslik)) };
};
// Sorgudaki kavramlar etikete çevrilir, kalan sözcüklerin hepsi kayıtta aranır
export const sozcukler = (q: string) => {
  let s = sade(q.trim());
  ES.forEach(([k, r]) => { s = s.replace(r, ` ~${k} `); });
  return s.split(/\s+/).filter(Boolean);
};
// 0: eşleşmez, 1: eşleşir, 2: Türkçe harfleriyle birebir geçer (kür ile kur ayrılır), 3: başlıkta geçer
export const puan = (k: Kayit, q: string) => {
  const w = sozcukler(q);
  if (!w.length) return 1;
  if (!w.every((x) => k.duz.includes(x))) return 0;
  const bas = w.every((x) => k.bas.includes(x));
  const ham = q.trim().toLocaleLowerCase('tr');
  if (/[çğıöşüâî]/.test(ham) && !ham.split(/\s+/).every((x) => k.tr.includes(x))) return 1;
  return bas ? 3 : 2;
};
