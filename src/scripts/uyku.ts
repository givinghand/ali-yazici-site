// Ekran dışındaki sürekli CSS animasyonları uyutulur, ekrana yaklaşınca kaldığı yerden değil, hiç durmamış
// gibi olması gereken yerden sürer (başlangıç zamanı saklanır). Görünen hiçbir şey değişmez; sayfada aynı
// anda yüzlerce görünmeyen animasyonun her karede hesaplanması biter.
// Tek seferlik giriş animasyonlarına ve sabit (fixed) öğelere dokunulmaz.
export function uyku(): () => void {
  if (!('IntersectionObserver' in window) || !document.getAnimations) return () => {};
  type Kayit = { acik: boolean; an: Map<Animation, CSSNumberish | null> };
  const kap = new Map<Element, Kayit>();
  const gorulen = new WeakSet<Animation>();
  let raf = 0, bitti = false;

  const uyut = (k: Kayit) => k.an.forEach((_, a) => {
    if (a.playState !== 'running' || a.startTime === null) return;
    k.an.set(a, a.startTime); a.pause();
  });
  const uyandir = (k: Kayit) => k.an.forEach((t, a) => {
    if (a.playState === 'idle') { k.an.delete(a); return; }   // sınıfı değişen ya da kaldırılan öğe
    if (t === null || a.playState !== 'paused') return;
    a.startTime = t; k.an.set(a, null);
  });
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const k = kap.get(e.target); if (!k) return;
    k.acik = e.isIntersecting;
    if (k.acik) uyandir(k); else uyut(k);
  }), { rootMargin: '400px' });

  // Gözlenen kap, hareketin kendisinden etkilenmeyen en yakın üst öğedir (kendi alanından çıkıp giren
  // ışık, tarama çizgisi gibi öğeler ekrandayken uyumasın)
  const kapBul = (el: Element, hareketli: Set<Element>): Element | null => {
    let p: Element | null = el;
    const konum = getComputedStyle(el).position;
    if (konum === 'fixed') return null;
    p = el instanceof SVGElement && el.ownerSVGElement ? el.ownerSVGElement : konum === 'absolute' ? (el as HTMLElement).offsetParent : el.parentElement;
    while (p && p !== document.body && (hareketli.has(p) || p instanceof SVGElement || getComputedStyle(p).display === 'contents')) p = p.parentElement;
    return p && p !== document.body && p !== document.documentElement ? p : null;
  };

  const tara = () => {
    raf = 0; if (bitti) return;
    const yeni: [Animation, Element][] = [], hareketli = new Set<Element>();
    document.getAnimations().forEach((a) => {
      const ef = a.effect as KeyframeEffect | null, el = ef?.target;
      if (!el || !(a instanceof CSSAnimation) || ef!.getTiming().iterations !== Infinity) return;
      if (!ef!.pseudoElement) hareketli.add(el);
      if (!gorulen.has(a)) yeni.push([a, el]);
    });
    // Önce bütün kaplar bulunur (ölçme), sonra kayıt yapılır
    const kaplar = yeni.map(([, el]) => kapBul(el, hareketli));
    yeni.forEach(([a], i) => {
      gorulen.add(a);
      const h = kaplar[i]; if (!h) return;
      let k = kap.get(h);
      if (!k) { k = { acik: true, an: new Map() }; kap.set(h, k); io.observe(h); }
      k.an.set(a, null);
      if (!k.acik) uyut(k);
    });
  };
  const yeniden = () => { if (!raf) raf = requestAnimationFrame(tara); };
  document.addEventListener('animationstart', yeniden, true);
  yeniden();
  return () => { bitti = true; cancelAnimationFrame(raf); io.disconnect(); document.removeEventListener('animationstart', yeniden, true); kap.forEach(uyandir); kap.clear(); };
}
