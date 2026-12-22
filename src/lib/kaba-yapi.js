// Kaba yapı hesabı: metraj → doğrudan maliyet → KDV hariç bedel → brüt → tevkifat → net tahsilat.
// Tevkifat bedeli düşürmez; hesaplanan KDV'nin alıcı tarafından ödenen payıdır. m² ve kat göstergeleri brüt tutardan hesaplanır.
// [KDV oranı, tevkifat payı (onda)]
export const KDV_SECENEK = [[20, 0], [20, 2], [20, 3], [20, 4], [20, 5], [20, 7], [20, 9], [10, 0], [10, 4], [1, 0], [0, 0]];
// Yapı tipine göre başlangıç oranları: beton m³/m², donatı kg/m³, kalıp m²/m²
export const TIPLER = { konut: { rb: 0.42, rd: 105, rk: 2.6 }, ofis: { rb: 0.48, rd: 115, rk: 2.4 }, depo: { rb: 0.3, rd: 95, rk: 1.6 } };
// Baz ay (BAZ) birim fiyatları ve bağlı endeksler (TÜİK Yİ-ÜFE kodu ya da TÜFE, ağırlık)
export const BAZ = '2026-11';
export const FIYAT = { pb: { baz: 4250, idx: [['23.63', 1]] }, pp: { baz: 450, idx: [['TUFE', 1]] }, pd: { baz: 27500, idx: [['24.1', 1]] }, pi: { baz: 6500, idx: [['TUFE', 1]] }, pk: { baz: 780, idx: [['16', 0.5], ['TUFE', 0.5]] } };
// Beton sınıfı: hazır beton fiyatının C30/37'ye göre oranı (kabul; üretici teklifi alınca fiyat elle girilir)
export const BETON = { 'C25/30': 0.96, 'C30/37': 1, 'C35/45': 1.05, 'C40/50': 1.11 };
// Temel ayrı hesaplanırsa: oturum alanı (toplam alan ÷ kat) başına eşdeğer beton kalınlığı (m), donatı (kg/m³) ve kalıp (m²/m²) kabulleri
export const TEMEL = { dahil: null, tekil: { h: 0.25, d: 80, k: 0.8 }, surekli: { h: 0.35, d: 90, k: 1 }, radye: { h: 0.6, d: 100, k: 0.15 } };
// Tarihli örnek: girdiler ve birim fiyatlar bu tarihte sabittir, endeks ilerleyince kendiliğinden değişmez.
// "Bugünün verileriyle yenile" yalnız fiyatları boşaltır; araç o zaman güncel endeksle hesaplar.
export const ORNEK_100 = {
  tarih: '2026-12-22', fiyatAyi: '2026-11',
  girdi: { alan: 100, kat: 1, ...TIPLER.konut, bs: 'C30/37', tt: 'radye', th: 0.6, gg: 15, bk: 5, kdv: 0 },
  fiyat: { pb: 4250, pp: 450, pd: 27500, pi: 6500, pk: 780 },
};
// seri: kod → { 'YYYY-AA': değer }. Endeks eksikse çarpan 1 kalır.
export function endeksCarpani(idx, seri) {
  let k = 0;
  for (const [kod, w] of idx) {
    const s = seri(kod); if (!s) return 1;
    const ks = Object.keys(s).sort(), b = s[BAZ] ?? s[ks.filter((x) => x <= BAZ).at(-1)], g = s[ks.at(-1)];
    if (!(b > 0 && g > 0)) return 1;
    k += w * (g / b);
  }
  return k;
}

export function kabaYapi({ alan, kat, rb, rd, rk, gg, bk, kdv, tevkifat, fiyat, temel = null }) {
  const katOk = Number.isInteger(kat) && kat > 0;
  const temelBeton = temel ? (katOk ? (alan / kat) * temel.h : NaN) : 0;
  const ustBeton = alan * rb, beton = ustBeton + temelBeton;
  const donati = (ustBeton * rd + temelBeton * (temel ? temel.d : 0)) / 1000;
  const kalip = alan * rk + (temel ? (katOk ? (alan / kat) * temel.k : NaN) : 0);
  const satir = {
    pb: { miktar: beton, birim: 'm³' }, pp: { miktar: beton, birim: 'm³' },
    pd: { miktar: donati, birim: 'ton' }, pi: { miktar: donati, birim: 'ton' },
    pk: { miktar: kalip, birim: 'm²' },
  };
  for (const k of Object.keys(satir)) { satir[k].bf = fiyat[k]; satir[k].tutar = satir[k].miktar * fiyat[k]; }
  const dogrudan = Object.values(satir).reduce((a, x) => a + x.tutar, 0);
  const carpan = (1 + gg / 100) * (1 + bk / 100);
  const haric = dogrudan * carpan;
  const kdvTutar = (haric * kdv) / 100;
  const brut = haric + kdvTutar;
  const kesinti = (kdvTutar * tevkifat) / 10;
  return { beton, donati, kalip, temelBeton, satir, dogrudan, carpan, haric, kdvTutar, brut, kesinti, net: brut - kesinti, m2: alan > 0 ? brut / alan : null, katBasi: katOk ? brut / kat : null, katOk };
}
