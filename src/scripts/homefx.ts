// Ana sayfa: Yaklaşım kartlarında kaydırmaya bağlı odak ve deneyim zaman çizgisinde ışıklı imleç.
type Clean = () => void;
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

// Yaklaşım: masaüstünde bölüm ekrandan geçerken odak kart 1→4 sırayla kayar (--f 0..1, yumuşak geçiş);
// mobilde yatay kaydırmada ortadaki kart odakta. Fare kartın üstündeyken o kart odakta kalır.
export function approach(): Clean {
  const box = document.querySelector<HTMLElement>('[data-apx]');
  if (!box) return () => {};
  const cards = [...box.children] as HTMLElement[];
  if (reduce()) { cards.forEach((c) => c.style.setProperty('--f', '1')); return () => {}; }
  let raf = 0, run = false, hover = -1;
  const cur = cards.map(() => 0);
  const target = () => {
    const vh = innerHeight, r = box.getBoundingClientRect();
    if (box.scrollWidth > box.clientWidth + 4) {
      // yatay ray: kart merkezinin ray merkezine uzaklığı
      const mid = r.left + r.width / 2;
      return cards.map((c) => { const b = c.getBoundingClientRect(); return clamp(1 - Math.abs(b.left + b.width / 2 - mid) / (b.width * 0.9)); });
    }
    // ızgara: bölüm ekranın %85'inden %25'ine giderken odak 0 → n-1 arası akar
    const p = clamp((vh * 0.85 - r.top) / (vh * 0.6 + r.height * 0.4)) * (cards.length - 1);
    return cards.map((_, i) => (hover >= 0 ? (i === hover ? 1 : 0.15) : clamp(1 - Math.abs(p - i) * 1.1)));
  };
  const tick = () => {
    raf = 0;
    const t = target();
    let moving = false;
    cards.forEach((c, i) => {
      const d = t[i] - cur[i];
      cur[i] = Math.abs(d) < 0.002 ? t[i] : cur[i] + d * 0.1;
      if (cur[i] !== t[i]) moving = true;
      c.style.setProperty('--f', cur[i].toFixed(3));
    });
    if (moving && run) raf = requestAnimationFrame(tick);
  };
  const on = () => { if (!raf && run) raf = requestAnimationFrame(tick); };
  const io = new IntersectionObserver(([e]) => { run = e.isIntersecting; on(); }, { rootMargin: '10% 0px' });
  io.observe(box);
  const enter = cards.map((c, i) => () => { hover = i; on(); });
  const leave = () => { hover = -1; on(); };
  cards.forEach((c, i) => { c.addEventListener('pointerenter', enter[i]); c.addEventListener('pointerleave', leave); });
  addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
  box.addEventListener('scroll', on, { passive: true });
  return () => {
    io.disconnect(); cancelAnimationFrame(raf);
    removeEventListener('scroll', on); removeEventListener('resize', on); box.removeEventListener('scroll', on);
    cards.forEach((c, i) => { c.removeEventListener('pointerenter', enter[i]); c.removeEventListener('pointerleave', leave); });
  };
}

// Zaman çizgisi: ray üzerindeki ışıklı imleç okuma çizgisini (ekranın %55'i) yumuşakça izler; hızlanınca
// kuyruklu yıldız gibi uzar. Geçtiği noktalar halka atarak yanar, imlecin bulunduğu proje "act" olur.
export function tlFollow(): Clean {
  const tls = [...document.querySelectorAll<HTMLElement>('[data-tl]')];
  if (!tls.length || reduce()) return () => {};
  const offs: Clean[] = [];
  tls.forEach((tl) => {
    const rail = tl.querySelector<HTMLElement>('.tl-rail');
    if (!rail) return;
    const items = [...tl.querySelectorAll<HTMLElement>('.tl-item')];
    let y = -1, v = 0, raf = 0, run = false, act = -1;
    const seen = items.map(() => false);
    const tick = () => {
      raf = 0;
      const rr = rail.getBoundingClientRect(), H = rr.height;
      const tgt = clamp(innerHeight * 0.55 - rr.top, 0, H);
      if (y < 0) y = tgt;
      const d = tgt - y;
      y = Math.abs(d) < 0.3 ? tgt : y + d * 0.11;
      v += (clamp(Math.abs(d) / 260) - v) * 0.2;
      rail.style.setProperty('--ty', y.toFixed(1));
      rail.style.setProperty('--tv', v.toFixed(3));
      rail.style.setProperty('--to', y > 2 && y < H - 1 ? '1' : y >= H - 1 ? '0' : '0');
      let a = -1;
      items.forEach((it, i) => {
        const dot = it.querySelector<HTMLElement>('.tl-dot');
        const dy = (dot ? dot.getBoundingClientRect().top + 9 : it.getBoundingClientRect().top) - rr.top;
        const s = y >= dy;
        if (s !== seen[i]) {
          seen[i] = s; it.classList.toggle('seen', s);
          if (s) { it.classList.remove('hit'); void it.offsetWidth; it.classList.add('hit'); }
        }
        if (s) a = i;
      });
      if (a !== act) { items[act]?.classList.remove('act'); act = a; items[act]?.classList.add('act'); }
      if (run && (Math.abs(d) > 0.3 || v > 0.002)) raf = requestAnimationFrame(tick);
    };
    const on = () => { if (!raf && run) raf = requestAnimationFrame(tick); };
    const io = new IntersectionObserver(([e]) => { run = e.isIntersecting; on(); });
    io.observe(tl);
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    offs.push(() => { io.disconnect(); cancelAnimationFrame(raf); removeEventListener('scroll', on); removeEventListener('resize', on); });
  });
  return () => offs.forEach((o) => o());
}
