// Görsel efektler: açılış perdesi, kelime kelime başlıklar, hız duyarlı kayan şerit,
// imleç halkası, 3B kart eğimi, pafta ızgarası ışığı, mobil kaydırmalı kart dizileri.
// Hepsi "prefers-reduced-motion" tercihine uyar ve sayfa geçişlerinde temizlenir.

type Clean = () => void;
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

// ------------------------------------------------------------------ açılış perdesi
export function intro() {
  const el = document.querySelector<HTMLElement>('.intro');
  if (!el) return;
  if (!document.documentElement.classList.contains('intro-go') || reduce()) { el.remove(); return; }
  try { sessionStorage.setItem('ay-intro', '1'); } catch {}
  const n = el.querySelector<HTMLElement>('.intro-n');
  const t0 = performance.now(), D = 1250;
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / D);
    if (n) n.textContent = String(Math.round(100 * (1 - Math.pow(1 - k, 3)))).padStart(3, '0');
    if (k < 1) requestAnimationFrame(step);
    else {
      el.classList.add('done');
      document.documentElement.classList.remove('intro-go');
      setTimeout(() => el.remove(), 1100);
    }
  };
  requestAnimationFrame(step);
}

// ------------------------------------------------------------------ kelime kelime başlıklar
export function split(): Clean {
  const hs = [...document.querySelectorAll<HTMLElement>('main h1:not([data-nosplit]), main .head h2, main .split, main .phead h1')]
    .filter((h) => !h.closest('.hero') && !h.dataset.sx);
  let i = 0;
  hs.forEach((h) => {
    h.dataset.sx = '1';
    const walk = (node: Node) => {
      [...node.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const parts = (c.textContent || '').split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.append(' '); return; }
            const w = document.createElement('span'); w.className = 'w';
            const s = document.createElement('span'); s.textContent = p; s.style.setProperty('--i', String(i++));
            w.append(s); frag.append(w);
          });
          c.replaceWith(frag);
        } else if ((c as Element).tagName === 'BR') {
          // Satır sonu mobilde gizlendiğinde kelimeler bitişmesin
          if (!/\s$/.test(c.previousSibling?.textContent || '')) c.before(' ');
        } else if (c.nodeType === 1 && (c as Element).tagName !== 'SVG') walk(c);
      });
    };
    i = 0;
    walk(h);
    h.classList.add('sx');
  });
  if (reduce()) { hs.forEach((h) => h.classList.add('sx-on')); return () => {}; }
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('sx-on'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -6% 0px' });
  hs.forEach((h) => io.observe(h));
  return () => io.disconnect();
}

// ------------------------------------------------------------------ hız duyarlı kayan şerit
export function marquee(): Clean {
  const ms = [...document.querySelectorAll<HTMLElement>('.marquee')];
  if (!ms.length || reduce()) return () => {};
  let last = scrollY, vel = 0, raf = 0, t0 = performance.now();
  const st = ms.map((m) => ({ m, track: m.firstElementChild as HTMLElement, x: 0, dir: m.dataset.dir === 'r' ? 1 : -1, hover: false }));
  st.forEach((s) => {
    s.m.classList.add('jsm');
    s.m.addEventListener('pointerenter', () => (s.hover = true));
    s.m.addEventListener('pointerleave', () => (s.hover = false));
  });
  const vis = new Set<HTMLElement>();
  const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? vis.add(e.target as HTMLElement) : vis.delete(e.target as HTMLElement))));
  ms.forEach((m) => io.observe(m));
  const loop = (t: number) => {
    const dt = Math.min(64, t - t0); t0 = t;
    const dy = scrollY - last; last = scrollY;
    vel += (dy - vel) * 0.12;
    st.forEach((s) => {
      if (!vis.has(s.m)) return;
      const half = s.track.scrollWidth / 2;
      const boost = Math.min(14, Math.abs(vel) * 0.9);
      const sgn = vel < -0.5 ? -1 : 1;
      const speed = s.hover ? 0.15 : (0.6 + boost) * sgn;
      s.x += s.dir * speed * dt * 0.06;
      if (s.x <= -half) s.x += half;
      if (s.x > 0) s.x -= half;
      s.track.style.transform = `translate3d(${s.x}px,0,0) skewX(${Math.max(-8, Math.min(8, -vel * 0.35 * s.dir))}deg)`;
    });
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return () => { cancelAnimationFrame(raf); io.disconnect(); };
}

// ------------------------------------------------------------------ imleç halkası (yalnızca fare)
let cursorBuilt = false;
export function cursor() {
  if (cursorBuilt || !fine() || reduce()) return;
  cursorBuilt = true;
  const dot = document.createElement('div'); dot.className = 'cur-dot';
  const ring = document.createElement('div'); ring.className = 'cur-ring';
  document.body.append(ring, dot);
  // Sayfa geçişlerinde body değişir; imleci yeniden ekle
  document.addEventListener('astro:after-swap', () => document.body.append(ring, dot));
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, shown = false;
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX; y = e.clientY;
    if (!shown) { shown = true; rx = x; ry = y; document.documentElement.classList.add('has-cur'); }
    const t = e.target as Element;
    const hov = t.closest('a, button, select, summary, label.sw, [data-cur]');
    const txt = t.closest('input[type=text], input[type=number], textarea');
    ring.classList.toggle('hov', !!hov && !txt);
    ring.classList.toggle('txt', !!txt);
    ring.classList.toggle('dark', !!t.closest('.bp'));
  }, { passive: true });
  addEventListener('pointerdown', () => ring.classList.add('down'));
  addEventListener('pointerup', () => ring.classList.remove('down'));
  document.addEventListener('pointerleave', () => { shown = false; document.documentElement.classList.remove('has-cur'); });
  const loop = () => {
    rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
    dot.style.transform = `translate3d(${x}px,${y}px,0)`;
    ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

// ------------------------------------------------------------------ 3B kart eğimi + parlama
export function tilt(): Clean {
  if (!fine() || reduce()) return () => {};
  const cards = [...document.querySelectorAll<HTMLElement>('.tool:not(.planned), .post, .disc article, .metric, .cc')];
  const offs: Clean[] = [];
  cards.forEach((c) => {
    c.classList.add('tilt');
    const mv = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      c.style.setProperty('--rx', `${(0.5 - py) * 7}deg`);
      c.style.setProperty('--ry', `${(px - 0.5) * 9}deg`);
      c.style.setProperty('--gx', `${px * 100}%`);
      c.style.setProperty('--gy', `${py * 100}%`);
      c.classList.add('tilting');
    };
    const out = () => { c.classList.remove('tilting'); c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); };
    c.addEventListener('pointermove', mv); c.addEventListener('pointerleave', out);
    offs.push(() => { c.removeEventListener('pointermove', mv); c.removeEventListener('pointerleave', out); });
  });
  return () => offs.forEach((o) => o());
}

// ------------------------------------------------------------------ pafta ızgarasında imleç ışığı
export function spotlight(): Clean {
  if (!fine() || reduce()) return () => {};
  const bands = [...document.querySelectorAll<HTMLElement>('.bp-grid')];
  const offs: Clean[] = [];
  bands.forEach((b) => {
    b.classList.add('spot');
    const mv = (e: PointerEvent) => { const r = b.getBoundingClientRect(); b.style.setProperty('--mx', `${e.clientX - r.left}px`); b.style.setProperty('--my', `${e.clientY - r.top}px`); };
    b.addEventListener('pointermove', mv);
    offs.push(() => b.removeEventListener('pointermove', mv));
  });
  // Kartlarda imleci izleyen ışık
  document.querySelectorAll<HTMLElement>('.tl-card, .bento-c, .edu-c, .lang-rings li, .ref-in, .tool, .disc article, #yazilar .post, #posts .post').forEach((c) => {
    c.classList.add('glow');
    const mv = (e: PointerEvent) => { const r = c.getBoundingClientRect(); c.style.setProperty('--gx', `${e.clientX - r.left}px`); c.style.setProperty('--gy', `${e.clientY - r.top}px`); };
    c.addEventListener('pointermove', mv);
    offs.push(() => c.removeEventListener('pointermove', mv));
  });
  return () => offs.forEach((o) => o());
}

// ------------------------------------------------------------------ mobil kaydırmalı kart dizileri
export function rails(): Clean {
  const offs: Clean[] = [];
  document.querySelectorAll<HTMLElement>('.rail').forEach((r) => {
    let bar = r.nextElementSibling as HTMLElement | null;
    if (!bar?.classList.contains('rail-bar')) {
      bar = document.createElement('div'); bar.className = 'rail-bar'; bar.innerHTML = '<i></i>';
      r.after(bar);
    }
    const i = bar.firstElementChild as HTMLElement;
    const f = () => {
      const max = r.scrollWidth - r.clientWidth;
      bar!.hidden = max < 4;
      const vis = r.clientWidth / r.scrollWidth;
      i.style.width = `${vis * 100}%`;
      i.style.transform = `translateX(${max > 0 ? (r.scrollLeft / max) * ((1 - vis) / vis) * 100 : 0}%)`;
      // Ortaya en yakın kartı vurgula
      const mid = r.getBoundingClientRect().left + r.clientWidth / 2;
      [...r.children].forEach((c) => { const b = c.getBoundingClientRect(); (c as HTMLElement).classList.toggle('focus', b.left < mid && b.right > mid); });
    };
    f();
    r.addEventListener('scroll', f, { passive: true });
    addEventListener('resize', f);
    offs.push(() => { r.removeEventListener('scroll', f); removeEventListener('resize', f); });
  });
  return () => offs.forEach((o) => o());
}

// ------------------------------------------------------------------ sayfa kaydırma göstergesi ve paralaks
export function scrollFx(): Clean {
  const bar = document.querySelector<HTMLElement>('.sbar');
  const par = [...document.querySelectorAll<HTMLElement>('[data-speed]')];
  let raf = 0;
  const f = () => {
    raf = 0;
    const h = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    if (!reduce()) par.forEach((p) => {
      const r = p.getBoundingClientRect();
      const c = r.top + r.height / 2 - innerHeight / 2;
      p.style.translate = `0 ${(c * +(p.dataset.speed || 0)).toFixed(1)}px`;
    });
  };
  const on = () => { if (!raf) raf = requestAnimationFrame(f); };
  f();
  addEventListener('scroll', on, { passive: true });
  return () => removeEventListener('scroll', on);
}

// ------------------------------------------------------------------ dokunmatik geri bildirim dalgası
export function ripple(): Clean {
  const h = (e: PointerEvent) => {
    const b = (e.target as Element).closest<HTMLElement>('.btn, .tool:not(.planned), .snav a, .filters button');
    if (!b || reduce()) return;
    const r = b.getBoundingClientRect();
    const s = document.createElement('span'); s.className = 'rip';
    const d = Math.max(r.width, r.height) * 2;
    s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    if (getComputedStyle(b).position === 'static') b.style.position = 'relative';
    b.append(s);
    setTimeout(() => s.remove(), 700);
  };
  document.addEventListener('pointerdown', h);
  return () => document.removeEventListener('pointerdown', h);
}
