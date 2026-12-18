// Eğitim vitrini: geniş ekranda bölüm sabitlenir ve dikey kaydırma okulları yatay kaydırır.
// Her panel etkin panele uzaklığına göre (--d) parallax, ölçek ve madalyon dönüşü alır.
// Dar ekranda ya da hareket azaltma tercihinde paneller alt alta durur, görününce canlanır.
type Clean = () => void;
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function edu(): Clean {
  const box = document.querySelector<HTMLElement>('[data-edx]');
  if (!box) return () => {};
  const track = box.querySelector<HTMLElement>('.edx-track')!;
  const panels = [...box.querySelectorAll<HTMLElement>('.edx-p')];
  const marks = [...box.querySelectorAll<HTMLElement>('.edx-mk')];
  const n = panels.length;
  // Zaman çizgisi: dolgu okul başlangıçlarından bugüne, kaydırmayla ilerler
  const stops = [...marks, box.querySelector<HTMLElement>('.edx-now')].filter(Boolean).map((e) => parseFloat(e!.style.left) || 0);
  const mq = matchMedia('(min-width: 900px) and (min-height: 560px)');
  let raf = 0, pinned = false;

  // Görününce canlanma (her iki düzende de halka, madalyon ve maddeler için)
  const io = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in'); }), { threshold: 0.35 });
  panels.forEach((p) => io.observe(p));

  const frame = () => {
    raf = 0;
    if (!pinned) return;
    const r = box.getBoundingClientRect();
    const span = box.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / span));
    const dist = track.scrollWidth - innerWidth;
    track.style.transform = `translate3d(${(-p * dist).toFixed(1)}px,0,0)`;
    box.style.setProperty('--p', p.toFixed(4));
    const f = p * (n - 1);
    const act = Math.round(f);
    panels.forEach((el, i) => {
      el.style.setProperty('--d', Math.max(-1, Math.min(1, i - f)).toFixed(3));
      el.classList.toggle('act', i === act);
      if (Math.abs(i - f) < 0.6) el.classList.add('in');
    });
    marks.forEach((mk, i) => mk.classList.toggle('act', i <= act));
    const g = Math.min(stops.length - 1, f + Math.max(0, (p - 0.85) / 0.15)), k = Math.min(stops.length - 2, Math.floor(g));
    box.style.setProperty('--fill', `${(stops[k] + (stops[k + 1] - stops[k]) * (g - k)).toFixed(2)}%`);
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(frame); };

  const setup = () => {
    pinned = mq.matches && !reduce();
    box.classList.toggle('pin', pinned);
    if (!pinned) { track.style.transform = ''; panels.forEach((el) => el.style.removeProperty('--d')); return; }
    frame();
  };
  setup();
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', setup);
  mq.addEventListener('change', setup);

  // İmleçle madalyon ve fotoğraf hafifçe eğilir
  const move = (e: PointerEvent) => {
    const el = e.currentTarget as HTMLElement, r = el.getBoundingClientRect();
    el.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const leave = (e: PointerEvent) => { const el = e.currentTarget as HTMLElement; el.style.setProperty('--mx', '0'); el.style.setProperty('--my', '0'); };
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduce()) panels.forEach((p) => { p.addEventListener('pointermove', move); p.addEventListener('pointerleave', leave); });

  return () => {
    io.disconnect();
    removeEventListener('scroll', onScroll);
    removeEventListener('resize', setup);
    mq.removeEventListener('change', setup);
    panels.forEach((p) => { p.removeEventListener('pointermove', move); p.removeEventListener('pointerleave', leave); });
    cancelAnimationFrame(raf);
  };
}
