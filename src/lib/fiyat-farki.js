// Kamu yapım işleri fiyat farkı. F = An × B × (Pn − 1), B = 0,90.
// İlanı 28.03.2022 ve sonrasında yapılan ihalelerde formül b1–b6 ile kurulur; b3 motorinin satış fiyatıdır (AYn/AYo).
// Daha önce ilan edilen işlerde b1–b5'li eski formül geçerlidir.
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
// Avans mahsubu An'dan düşülür; Pn 1'in altındaysa düşülmez (Esaslar md. 6).
export const anEsas = (an, pn, avans = 0) => (pn < 1 ? an : an - avans);
export const fiyatFarki = (an, pn, { b = B, avans = 0 } = {}) => anEsas(an, pn, avans) * b * (pn - 1);
// Yüklenici kusuruyla gecikmede programdaki ay ile fiilen yapılan ayın katsayılarından düşük olanı uygulanır.
export const dusukPn = (program, fiili) => (Number.isFinite(program) && Number.isFinite(fiili) ? Math.min(program, fiili) : NaN);
