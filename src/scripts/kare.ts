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

// Sürekli çizilen büyük tuvaller için kare döngüsü. Bilgisayar yetişiyorsa her karede çizer (hiçbir fark yok).
// Sayfa saniyede 25 karenin altına düşüyorsa çizimin arası açılır, toparlayınca yeniden sıklaşır: tuval daha az
// yenilenir ama kaydırma ve metin beklemez. Çizimler zamana göre ilerlediğinden hızları değişmez.
export function cizim(f: (now: number) => void) {
  let raf = 0, son = 0, once = 0, n = 0, top = 0, ara = 0;
  const don = (now: number) => {
    raf = requestAnimationFrame(don);
    if (once) { top += Math.min(now - once, 400); n++; }
    once = now;
    if (n === 8) {
      const ort = top / n; n = top = 0;
      if (ort > 40) ara = Math.min(250, Math.max(60, ara * 1.6)); else if (ort < 24) ara = ara > 40 ? ara / 1.4 : 0;
    }
    if (now - son < ara) return;
    son = now; f(now);
  };
  const basla = () => { if (!raf) { once = n = top = 0; raf = requestAnimationFrame(don); } };
  const dur = () => { cancelAnimationFrame(raf); raf = 0; };
  return { basla, dur };
}

// İçerik ekrana bir kez boyandıktan sonra sürer (arka plandaki sekmede kare gelmez: en çok 400 ms bekler)
export const boyandi = () => new Promise<void>((r) => { const t = setTimeout(r, 400); requestAnimationFrame(() => setTimeout(() => { clearTimeout(t); r(); }, 0)); });

// Sayfa akıcı mı? Art arda 12 kare ortalama 40 ms altına inince true; sure dolana kadar inmezse false
export const sakin = (sure: number) => new Promise<boolean>((r) => {
  const t0 = performance.now(); let son = 0, n = 0, top = 0;
  const k = (now: number) => {
    if (son) { top += now - son; n++; }
    son = now;
    if (n === 12) { if (top / n < 40) return r(true); n = top = 0; if (now - t0 > sure) return r(false); }
    requestAnimationFrame(k);
  };
  requestAnimationFrame(k);
});
