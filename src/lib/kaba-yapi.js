// Kaba yapı hesabı: metraj → doğrudan maliyet → KDV hariç bedel → brüt → tevkifat → net tahsilat.
// Tevkifat bedeli düşürmez; hesaplanan KDV'nin alıcı tarafından ödenen payıdır. m² ve kat göstergeleri brüt tutardan hesaplanır.
// [KDV oranı, tevkifat payı (onda)]
export const KDV_SECENEK = [[20, 0], [20, 2], [20, 3], [20, 4], [20, 5], [20, 7], [20, 9], [10, 0], [10, 4], [1, 0], [0, 0]];

export function kabaYapi({ alan, kat, rb, rd, rk, gg, bk, kdv, tevkifat, fiyat }) {
  const beton = alan * rb, donati = (beton * rd) / 1000, kalip = alan * rk;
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
  const katOk = Number.isInteger(kat) && kat > 0;
  return { beton, donati, kalip, satir, dogrudan, carpan, haric, kdvTutar, brut, kesinti, net: brut - kesinti, m2: alan > 0 ? brut / alan : null, katBasi: katOk ? brut / kat : null, katOk };
}
