// Yapı denetim hizmet bedeli (Yapı Denetimi Uygulama Yönetmeliği md. 26 ve 27; Resmî Gazete 12.06.2025, sayı 32924).
// Bedel = inşaat alanı × hizmete esas birim maliyet × oran. KDV hariçtir, taşıyıcı sistem laboratuvar deneylerini içerir.
// Birim maliyetler her 1 Ocak'ta bir önceki yılın TÜFE ve Yİ-ÜFE yıllık değişimlerinin ortalamasıyla güncellenir.
export const TABAN = { I: 5000, II: 15000, III: 25000 }; // 2025
export const ARTIS = { 2026: { tufe: 30.89, ufe: 27.67 } }; // Aralık 2025 yıllık değişimleri
export const YIL_DENETIM = 2026;
export const birimMaliyet = (grup, yil = YIL_DENETIM) => {
  let v = TABAN[grup];
  for (let y = 2026; y <= yil; y++) v *= 1 + (ARTIS[y].tufe + ARTIS[y].ufe) / 200;
  return Math.round(v * 100) / 100;
};
// Yapı sınıfı → hizmet bedeli grubu
export const GRUP = { I: 'I', II: 'I', III: 'II', IV: 'III', V: 'III' };
// Yapım süresi (yıl) → [1.000 m² ve altı, 50.000 m² ve altı, 50.000 m² üzeri] yüzde
export const ORAN = { 1: [1.75, 1.5, 1.25], 2: [1.84, 1.58, 1.31], 3: [1.93, 1.65, 1.38], 4: [2.03, 1.74, 1.45], 5: [2.13, 1.82, 1.52] };
export const AZAMI_KUCUK = 3.5; // 500 m² ve altında oran bu değere kadar artırılabilir
export const INDIRIM = { yok: 0, endustri: 20, osb: 35 };
export const TAKSIT = [10, 10, 40, 20, 15, 5];
export const oranBul = (alan, sure) => (ORAN[sure] || [])[alan <= 1000 ? 0 : alan <= 50000 ? 1 : 2] ?? NaN;

export function denetimBedeli({ alan, sinif, sure = 1, indirim = 'yok', oran = null, kdv = 20 }) {
  const grup = GRUP[sinif], bm = birimMaliyet(grup), tablo = oranBul(alan, sure), o = oran ?? tablo;
  const maliyet = alan * bm;
  const tam = (maliyet * o) / 100;
  const ind = (tam * INDIRIM[indirim]) / 100;
  const haric = tam - ind, kdvTutar = (haric * kdv) / 100;
  return { grup, bm, tablo, oran: o, maliyet, tam, indirim: ind, haric, kdvTutar, toplam: haric + kdvTutar, taksitli: alan > 3000, taksit: TAKSIT.map((t) => (haric * t) / 100), ust: alan <= 500 ? ((maliyet * AZAMI_KUCUK) / 100) * (1 - INDIRIM[indirim] / 100) : null };
}
