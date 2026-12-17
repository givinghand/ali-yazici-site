// Tüm sayfalarda çalışan etkileşimler. View Transitions ile her sayfa geçişinde yeniden kurulur.
import { hero } from './hero';
import { intro, split, marquee, cursor, tilt, spotlight, rails, scrollFx, ripple } from './fx';

let cleanups: (() => void)[] = [];
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function reveal() {
  const els = [...document.querySelectorAll<HTMLElement>('.rv')];
  const vh = innerHeight;
  // Yalnızca ekranın altında kalanlar animasyonla gelir; ilk ekrandaki içerik hemen görünür.
  els.forEach((el) => { if (el.getBoundingClientRect().top > vh * 0.92) el.classList.add('pre'); });
  const io = new IntersectionObserver((ents) => ents.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target as HTMLElement;
    el.classList.remove('pre');
    el.querySelectorAll<HTMLElement>('[data-s]').forEach((b) => b.style.setProperty('--s', '1'));
    el.querySelectorAll<HTMLElement>('.count').forEach(count);
    io.unobserve(el);
  }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach((el) => io.observe(el));
  // Ekrandakiler için de sayaçları başlat
  els.filter((el) => !el.classList.contains('pre')).forEach((el) => {
    el.querySelectorAll<HTMLElement>('[data-s]').forEach((b) => requestAnimationFrame(() => b.style.setProperty('--s', '1')));
    el.querySelectorAll<HTMLElement>('.count').forEach(count);
    io.unobserve(el);
  });
  cleanups.push(() => io.disconnect());
}

function count(el: HTMLElement) {
  if (el.dataset.done) return;
  el.dataset.done = '1';
  const to = +(el.dataset.to || 0);
  if (reduce()) { el.textContent = String(to); return; }
  const t0 = performance.now(), d = 1600;
  const step = (now: number) => {
    const k = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - k, 4);
    el.textContent = String(Math.round(to * e));
    if (k < 1) requestAnimationFrame(step);
  };
  el.textContent = '0';
  requestAnimationFrame(step);
}

function typer() {
  const el = document.getElementById('role');
  if (!el || reduce()) return;
  const roles: string[] = JSON.parse(el.dataset.roles || '[]');
  let i = 0, n = roles[0].length, del = false, id = 0;
  const tick = () => {
    const r = roles[i];
    n += del ? -1 : 1;
    el.textContent = r.slice(0, n);
    let wait = del ? 28 : 55;
    if (!del && n >= r.length) { del = true; wait = 2200; }
    else if (del && n <= 0) { del = false; i = (i + 1) % roles.length; wait = 300; }
    id = window.setTimeout(tick, wait);
  };
  id = window.setTimeout(() => { del = true; tick(); }, 2600);
  cleanups.push(() => clearTimeout(id));
}

function nav() {
  const n = document.querySelector<HTMLElement>('.nav');
  if (!n) return;
  const btn = n.querySelector('.menu-btn');
  btn?.addEventListener('click', () => {
    const o = n.classList.toggle('open');
    document.documentElement.classList.toggle('open-menu', o);
    btn.setAttribute('aria-expanded', String(o));
  });
  n.querySelectorAll('ul a').forEach((a) => a.addEventListener('click', () => { n.classList.remove('open'); document.documentElement.classList.remove('open-menu'); }));
  document.documentElement.classList.remove('open-menu');
  const dark = [...document.querySelectorAll<HTMLElement>('[data-nav-dark]')];
  const check = () => {
    const y = 34;
    n.classList.toggle('on-bp', !n.classList.contains('open') && dark.some((d) => { const r = d.getBoundingClientRect(); return r.top <= y && r.bottom >= y; }));
  };
  check();
  addEventListener('scroll', check, { passive: true });
  cleanups.push(() => removeEventListener('scroll', check));
}

function progress() {
  const p = document.querySelector<HTMLElement>('.prog');
  const art = document.querySelector<HTMLElement>('.prose');
  if (!p || !art) return;
  const f = () => {
    const r = art.getBoundingClientRect();
    p.style.transform = `scaleX(${Math.min(1, Math.max(0, -r.top / (r.height - innerHeight * 0.6)))})`;
  };
  f(); addEventListener('scroll', f, { passive: true });
  cleanups.push(() => removeEventListener('scroll', f));
}

function magnetic() {
  if (reduce() || !matchMedia('(hover: hover)').matches) return;
  document.querySelectorAll<HTMLElement>('.mag').forEach((b) => {
    const mv = (e: PointerEvent) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
    };
    const out = () => { b.style.transform = ''; };
    b.style.transition = 'transform .5s cubic-bezier(.2,.7,.1,1), color .35s';
    b.addEventListener('pointermove', mv); b.addEventListener('pointerleave', out);
  });
}

function spy() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.cv-side nav a')];
  if (!links.length) return;
  const map = new Map(links.map((a) => [a.hash.slice(1), a]));
  const io = new IntersectionObserver((ents) => ents.forEach((e) => {
    if (e.isIntersecting) { links.forEach((l) => l.classList.remove('on')); map.get(e.target.id)?.classList.add('on'); }
  }), { rootMargin: '-30% 0px -60% 0px' });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  cleanups.push(() => io.disconnect());
}

function filters() {
  document.querySelectorAll<HTMLElement>('.filters').forEach((bar) => {
    const target = document.querySelector(bar.dataset.for!)!;
    bar.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('button');
      if (!b) return;
      bar.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const v = b.dataset.f;
      target.querySelectorAll<HTMLElement>('[data-cat]').forEach((it) => { it.hidden = !!v && it.dataset.cat !== v; });
    });
  });
}

// Tema: sistem → elle seçim (localStorage). Sayfa geçişlerinde korunur.
const themeKey = 'ay-theme';
const curTheme = () => document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
function applyTheme(doc: Document = document) {
  try { const v = localStorage.getItem(themeKey); if (v) doc.documentElement.dataset.theme = v; } catch {}
}
document.addEventListener('astro:after-swap', () => applyTheme());
function themeBtn() {
  document.querySelectorAll<HTMLButtonElement>('.nav .theme').forEach((b) => {
    const sync = () => b.setAttribute('aria-pressed', String(curTheme() === 'dark'));
    sync();
    b.onclick = () => {
      const next = curTheme() === 'dark' ? 'light' : 'dark';
      const go = () => { document.documentElement.dataset.theme = next; try { localStorage.setItem(themeKey, next); } catch {} sync(); };
      const d = document as any;
      if (d.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) d.startViewTransition(go); else go();
    };
  });
}

function init() {
  cleanups.forEach((c) => c()); cleanups = [];
  document.documentElement.classList.add('js');
  const cv = document.getElementById('hero-cv') as HTMLCanvasElement | null;
  if (cv) cleanups.push(hero(cv));
  intro(); cursor();
  cleanups.push(split(), marquee(), tilt(), spotlight(), rails(), scrollFx(), ripple());
  themeBtn(); nav(); reveal(); typer(); progress(); magnetic(); spy(); filters();
}

document.addEventListener('astro:page-load', init);
