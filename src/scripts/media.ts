// Proje görselleri: açılış perdesi ve dokunmatik ekranlarda "ortadayken renklen" davranışı.
import { kaydirinca, birak, simdi } from './kare';

let off: (() => void) | null = null;

function setup() {
  off?.(); off = null;
  const figs = [...document.querySelectorAll<HTMLElement>('[data-pm]')];
  if (!figs.length) return;
  const touch = !matchMedia('(hover: hover) and (pointer: fine)').matches;
  const f = () => {
    const vh = innerHeight, yaz: (() => void)[] = [];
    figs.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const k = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); // -1..1
      yaz.push(() => {
        if (touch) el.classList.toggle('live', Math.abs(k) < 0.35);
      });
    });
    return () => yaz.forEach((y) => y());
  };
  // Dokunmatikte dokununca renk aç/kapat (bağlantıya dokunmak hariç)
  const tap = (e: Event) => {
    const fig = (e.target as HTMLElement).closest<HTMLElement>('[data-pm]');
    if (fig && !(e.target as HTMLElement).closest('a')) fig.classList.toggle('held');
  };
  // Kartın görünür olmasıyla perde açılır
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  figs.forEach((el) => io.observe(el));
  simdi(f);
  const birakKaydir = kaydirinca(f);
  document.addEventListener('click', tap);
  off = () => { birakKaydir(); document.removeEventListener('click', tap); io.disconnect(); };
}

document.addEventListener('astro:page-load', setup);
