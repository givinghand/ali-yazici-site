// Kamu yapım işleri fiyat farkı. F = An × B × (Pn − 1), B = 0,90.
// Yuvarlama yapılmaz: Pn ve F tam hassasiyetle hesaplanır, yalnız ekranda ve belgede kuruşa yuvarlanır.
export const B = 0.9;

// satirlar: [{ id, w, io, inn }]. Hatalı satırda hesap yapılmaz; hangi alanın neden hatalı olduğu döner.
export function agirlikliPn(satirlar) {
  const hata = {}, eksik = [];
  let toplam = 0, pn = 0;
  const parca = [];
  for (const { id, w, io, inn } of satirlar) {
    if (!Number.isFinite(w)) { hata[id] = 'okunamadi'; continue; }
    if (w < 0) { hata[id] = 'negatif'; toplam += w; continue; }
    toplam += w;
    if (w === 0) continue;
    if (!(io > 0) || !(inn > 0)) { eksik.push(id); continue; }
    const oran = inn / io;
    pn += w * oran;
    parca.push({ id, w, io, inn, oran, katki: w * oran });
  }
  const toplamOk = Math.abs(toplam - 1) < 1e-9;
  const ok = !Object.keys(hata).length && !eksik.length && toplamOk;
  return { ok, pn: ok ? pn : NaN, toplam, toplamOk, hata, eksik, parca };
}
export const fiyatFarki = (an, pn) => an * B * (pn - 1);
