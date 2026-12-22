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

// Aranan sözcüğün metindeki yerleri: [başlangıç, bitiş]. Harfler tek tek sadeleştirilir, konumlar kaymaz.
export const yerler = (metin: string, q: string): [number, number][] => {
  const duz = [...metin].length === metin.length ? Array.from(metin, (c) => sade(c)[0] || ' ').join('') : sade(metin);
  if (duz.length !== metin.length) return [];
  const out: [number, number][] = [];
  sozcukler(q).forEach((w) => {
    const es = w[0] === '~' && ES.find(([k]) => k === w.slice(1));
    if (es) { for (const m of duz.matchAll(new RegExp(es[1].source, 'g'))) out.push([m.index!, m.index! + m[0].length]); return; }
    if (w.length < 2) return;
    for (let i = duz.indexOf(w); i >= 0; i = duz.indexOf(w, i + w.length)) out.push([i, i + w.length]);
  });
  out.sort((a, b) => a[0] - b[0]);
  return out.filter((a, i) => !i || a[0] >= out[i - 1][1]);
};
// Başlık sırası: 0 tam terim ya da kısaltma, 1 başlıkla başlar, 2 başlıkta geçer, 3 yalnız açıklamada
export const sira = (baslik: string, q: string) => {
  const b = sade(baslik), w = sade(q.trim());
  const adlar = b.split(/[()/,]/).map((x) => x.trim());
  return adlar.includes(w) ? 0 : b.startsWith(w) ? 1 : b.includes(w) ? 2 : 3;
};
