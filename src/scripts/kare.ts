// Ortak kare zamanlayıcı. Kaydırmaya bağlı bütün efektler aynı karede, iki aşamada çalışır: önce hepsi
// ölçer (getBoundingClientRect, scrollHeight…), sonra hepsi yazar. Ölçme ile yazma karışırsa tarayıcı
// aynı karede stil ve yerleşimi defalarca hesaplar; kaydırma takılır.
type Olc = (now: number) => void | (() => void);

let sira = new Set<Olc>();
let raf = 0;
const calis = (now: number) => {
  raf = 0;
  const simdiki = sira; sira = new Set();
  const yaz: (() => void)[] = [];
  simdiki.forEach((f) => { const y = f(now); if (y) yaz.push(y); });
  yaz.forEach((y) => y());
};
// Bir sonraki karede bir kez çalıştır (aynı karede tekrar istenirse yine bir kez)
export const iste = (f: Olc) => { sira.add(f); if (!raf) raf = requestAnimationFrame(calis); };
export const birak = (f: Olc) => { sira.delete(f); };
// Hemen çalıştır (kurulumda)
export const simdi = (f: Olc) => { const y = f(performance.now()); if (y) y(); };

// Kaydırma (ve istenirse boyut değişimi) boyunca çalıştır; dönen işlev bırakır
export function kaydirinca(f: Olc, boyut = true): () => void {
  const on = () => iste(f);
  addEventListener('scroll', on, { passive: true });
  if (boyut) addEventListener('resize', on);
  return () => { removeEventListener('scroll', on); removeEventListener('resize', on); birak(f); };
}

// CSS değişkenini yalnız değeri değiştiyse yazar (aynı değer de alt öğelerin stilini geçersiz kılabilir)
export const degisken = (el: HTMLElement | null | undefined, ad: string, deger: string) => {
  if (el && el.style.getPropertyValue(ad) !== deger) el.style.setProperty(ad, deger);
};
