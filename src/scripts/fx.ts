// Görsel efektler: açılış çerçevesi, kelime kelime başlıklar, hız duyarlı kayan şerit,
// imleç halkası, 3B kart eğimi, pafta ızgarası ışığı, mobil kaydırmalı kart dizileri.
// Hepsi "prefers-reduced-motion" tercihine uyar ve sayfa geçişlerinde temizlenir.

import { sivi } from './sivi';
import { kaydirinca, iste, birak, simdi, sakin } from './kare';

type Clean = () => void;
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

// ------------------------------------------------------------------ açılış: pafta çerçevesi
// İlk ziyarette ekranın kenarına pafta çerçevesi, sağ alt köşeye kısa bir AKY imzası çizilir. İçeriği örtmez, tıklamayı ve kaydırmayı engellemez.
export function intro() {
  let ilk = false;
  try { ilk = !sessionStorage.getItem('ay-intro'); sessionStorage.setItem('ay-intro', '1'); } catch {}
  if (!ilk || reduce()) return;
  const el = document.createElement('div');
  el.className = 'intro'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<i></i><i></i><i></i><i></i><svg viewBox="0 0 92 40"><path pathLength="1" d="M4 34 16 6l12 28M9 24h14"/><path pathLength="1" d="M36 6v28M54 6 36 22M42 17l13 17"/><path pathLength="1" d="M62 6l12 15L86 6M74 21v13"/></svg>';
  document.body.append(el);
  setTimeout(() => el.remove(), 2200);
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
  // İlk ekrandaki başlık zaten okunuyor: gizlenmez, yalnız yerine hafifçe oturur
  hs.filter((h) => h.getBoundingClientRect().top < innerHeight * 0.92).forEach((h) => h.classList.add('sx-now', 'sx-on'));
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('sx-on'); io.unobserve(e.target); }
  }), { rootMargin: matchMedia('(max-width: 700px)').matches ? '0px 0px 12% 0px' : '0px 0px -6% 0px' });
  hs.forEach((h) => io.observe(h));
  return () => io.disconnect();
}

// ------------------------------------------------------------------ hız duyarlı kayan şerit
export function marquee(): Clean {
  const ms = [...document.querySelectorAll<HTMLElement>('.marquee')];
  if (!ms.length || reduce()) return () => {};
  let last = scrollY, vel = 0, t0 = performance.now();
  const st = ms.map((m) => ({ m, track: m.firstElementChild as HTMLElement, x: 0, dir: m.dataset.dir === 'r' ? 1 : -1, hover: false }));
  st.forEach((s) => {
    s.m.classList.add('jsm');
    s.m.addEventListener('pointerenter', () => (s.hover = true));
    s.m.addEventListener('pointerleave', () => (s.hover = false));
  });
  const vis = new Set<HTMLElement>();
  const io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? vis.add(e.target as HTMLElement) : vis.delete(e.target as HTMLElement))); if (vis.size) iste(loop); });
  ms.forEach((m) => io.observe(m));
  const loop = (t: number) => {
    const dt = Math.min(64, t - t0); t0 = t;
    const dy = scrollY - last; last = scrollY;
    vel += (dy - vel) * 0.12;
    const acik = st.filter((s) => vis.has(s.m)).map((s) => ({ s, half: s.track.scrollWidth / 2 }));
    // Ekranda şerit yoksa ve kaydırma durduysa döngü uyur; görününce ya da kaydırınca yeniden başlar
    if (vis.size || Math.abs(vel) > 0.01) iste(loop);
    return () => acik.forEach(({ s, half }) => {
      const boost = Math.min(14, Math.abs(vel) * 0.9);
      const sgn = vel < -0.5 ? -1 : 1;
      const speed = s.hover ? 0.15 : (0.6 + boost) * sgn;
      s.x += s.dir * speed * dt * 0.06;
      if (s.x <= -half) s.x += half;
      if (s.x > 0) s.x -= half;
      s.track.style.transform = `translate3d(${s.x}px,0,0) skewX(${Math.max(-8, Math.min(8, -vel * 0.35 * s.dir))}deg)`;
    });
  };
  const off = kaydirinca(loop, false);
  iste(loop);
  return () => { off(); birak(loop); io.disconnect(); };
}

// ------------------------------------------------------------------ imleç halkası (yalnızca fare)
// Sistem imleci gizlenir (html.cur-on); yerine nokta + halka çizilir. Halka, altındaki
// öğeye göre biçim değiştirir: bağlantı/buton (hov), başlık (ttl), metin/görsel (read), giriş (txt).
let cursorBuilt = false;
// Zemin: imleç ışığı ve ızgara büyüteci imleci gecikmeli izler; ışık lekeleri imlece doğru hafifçe kayar.
// Tek dinleyici, sayfa geçişlerinde kalır (.amb transition:persist ile korunur).
let ambBuilt = false;
export function ambient() {
  if (ambBuilt || !fine() || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  ambBuilt = true;
  let x = innerWidth / 2, y = innerHeight / 2, gx = x, gy = y, lx = x, ly = y, raf = 0, idle = 0, acik = false, son = -1e4;
  const tick = () => {
    const amb = document.querySelector<HTMLElement>('.amb');
    // İmleç sayfada değilken (ve sönme geçişi bitince) ışık ile büyüteç görünmez: boşuna çizilmez
    if (!amb || (!acik && performance.now() - son > 900)) { raf = 0; return; }
    gx += (x - gx) * 0.06; gy += (y - gy) * 0.06;
    lx += (x - lx) * 0.2; ly += (y - ly) * 0.2;
    const g = amb.querySelector<HTMLElement>('.amb-g'), l = amb.querySelector<HTMLElement>('.amb-l');
    if (g) g.style.transform = `translate3d(${gx.toFixed(1)}px,${gy.toFixed(1)}px,0)`;
    if (l) { l.style.transform = `translate3d(${lx.toFixed(1)}px,${ly.toFixed(1)}px,0)`; l.style.backgroundPosition = `${(230 - lx).toFixed(1)}px ${(230 - ly - scrollY).toFixed(1)}px`; }
    if (Math.abs(x - gx) + Math.abs(y - gy) > 0.5 || ++idle < 30) raf = requestAnimationFrame(tick); else raf = 0;
  };
  const kick = () => { idle = 0; if (!raf) raf = requestAnimationFrame(tick); };
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX; y = e.clientY; acik = true;
    const amb = document.querySelector<HTMLElement>('.amb');
    if (amb) {
      amb.classList.add('live');
      amb.style.setProperty('--px', (x / innerWidth * 2 - 1).toFixed(3));
      amb.style.setProperty('--py', (y / innerHeight * 2 - 1).toFixed(3));
    }
    kick();
  }, { passive: true });
  addEventListener('scroll', kick, { passive: true });
  document.documentElement.addEventListener('mouseleave', () => { acik = false; son = performance.now(); document.querySelector('.amb')?.classList.remove('live'); });
}

export function cursor() {
  if (cursorBuilt || !fine()) return;
  cursorBuilt = true;
  // Sıvı cam imleç; WebGL yoksa ya da hareket azaltma açıksa nokta + halka kullanılır. Kurulum, sayfa
  // açılıp tarayıcı boşa çıkınca başlar: açılış animasyonlarıyla aynı anda çalışıp onları takmasın.
  if (reduce()) { halka(); return; }
  // Sayfa hâlâ zorlanıyorsa bekler; 6 saniyede toparlanmayan bilgisayarda hafif imleç (nokta + halka) kalır.
  const kur = () => { sakin(6000).then((iyi) => iyi && sivi()).then((ok) => { if (!ok) halka(); }, halka); };
  const bosta = () => ('requestIdleCallback' in window ? requestIdleCallback(kur, { timeout: 1500 }) : setTimeout(kur, 300));
  if (document.readyState === 'complete') bosta(); else addEventListener('load', bosta, { once: true });
}
function halka() {
  const root = document.documentElement;
  root.classList.add('cur-on');
  const dot = document.createElement('div'); dot.className = 'cur-dot';
  const ring = document.createElement('div'); ring.className = 'cur-ring';
  document.body.append(ring, dot);
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, shown = false;
  // Sayfa geçişinde (ClientRouter) hem body hem <html> sınıfları yenisiyle değişir:
  // halka/nokta body'den düşer, cur-on/has-cur silinir ve imleç görünmez olurdu.
  // Durumu her geçişte ve her harekette yeniden kur.
  const sync = () => {
    if (!ring.isConnected || !dot.isConnected) document.body.append(ring, dot);
    root.classList.add('cur-on');
    root.classList.toggle('has-cur', shown);
  };
  document.addEventListener('astro:after-swap', sync);
  document.addEventListener('astro:page-load', sync);
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX; y = e.clientY;
    if (!shown) { shown = true; rx = x; ry = y; }
    if (!root.classList.contains('has-cur') || !ring.isConnected) sync();
    const t = e.target as Element;
    const txt = t.closest('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button]):not([type=submit]), textarea');
    const hov = !txt && t.closest('a, button, select, summary, label, [role=button], [data-cur], .tilt, .glow, .lt, .ix-c');
    const ttl = !txt && !hov && t.closest('.ix-h');
    const read = !txt && !hov && !ttl && t.closest('.ix-t, .ix-i');
    ring.classList.toggle('hov', !!hov);
    ring.classList.toggle('ttl', !!ttl);
    ring.classList.toggle('read', !!read);
    ring.classList.toggle('txt', !!txt);
    ring.classList.toggle('dark', !!t.closest('.bp, .foot, .nav.open, .nav.on-bp'));
  }, { passive: true });
  addEventListener('pointerdown', () => ring.classList.add('down'));
  addEventListener('pointerup', () => ring.classList.remove('down'));
  document.addEventListener('pointerleave', () => { shown = false; root.classList.remove('has-cur'); });
  const loop = () => {
    const k = reduce() ? 1 : 0.18;
    rx += (x - rx) * k; ry += (y - ry) * k;
    dot.style.transform = `translate3d(${x}px,${y}px,0)`;
    ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

// ------------------------------------------------------------------ her öğeye üzerine gelme / dokunma etkisi
// Başlıklar (.ix-h), metin blokları (.ix-t, içleri fosforlu kalem çizgisi için .hl ile sarılır),
// görseller (.ix-i). Masaüstünde :hover, dokunmatikte dokunulan öğeye kısa süreli .tap sınıfı.
const INLINE = /^(A|B|STRONG|EM|I|U|CODE|SMALL|ABBR|BR|SUP|SUB|MARK|TIME|KBD|S|DEL|INS|Q|CITE|DFN|SPAN|WBR)$/;
export function interact(): Clean {
  const scope = [...document.querySelectorAll<HTMLElement>('main, .foot')];
  const skip = 'a, button, label, summary, select, .nav, .intro, .hero-cv, [data-scrub], [data-noix], svg, .cur-ring';
  // Üç aşama: adayları topla, stilleri bir kerede oku, sonra yaz. Okuma ile yazma karışınca her öğede
  // stil/düzen yeniden hesaplanıyordu (ana sayfada ~130 ms uzun görev).
  const heads: HTMLElement[] = [], texts: HTMLElement[] = [], imgs: HTMLElement[] = [];
  scope.forEach((root) => {
    root.querySelectorAll<HTMLElement>('h1, h2, h3, h4, h5, h6').forEach((h) => { if (!h.closest(skip)) heads.push(h); });
    root.querySelectorAll<HTMLElement>('p, li, dd, dt, blockquote, figcaption, td, th, .dim').forEach((el) => {
      if (el.closest(skip) || el.classList.contains('ix-t') || el.querySelector('.ix-t, p, ul, ol, div, h1, h2, h3, h4, table, img, svg, canvas, input, select, textarea, button')) return;
      if (!(el.textContent || '').trim()) return;
      texts.push(el);
    });
    root.querySelectorAll<HTMLElement>('img, figure, picture').forEach((el) => { if (!el.closest('a, button, .lt, .hero')) imgs.push(el); });
  });
  // Yalnızca satır içi içerik varsa ve betiklerin güncellediği bir öğe değilse sar; sarmak düzeni bozmasın:
  // kap düz blok olmalı, çocuklar satır içi kalmalı
  const wrap = texts.map((el) => {
    const plain = [...el.childNodes].every((n) => n.nodeType === 3 || (n.nodeType === 1 && INLINE.test((n as Element).tagName) && !(n as HTMLElement).id && !Object.keys((n as HTMLElement).dataset).length && !(n as Element).classList.contains('count')));
    return plain && !el.id && !Object.keys(el.dataset).length && !el.querySelector('.count, .w, ay-hl')
      && /^(block|list-item|table-cell|inline-block)$/.test(getComputedStyle(el).display)
      && [...el.children].every((c) => getComputedStyle(c).display === 'inline');
  });
  heads.forEach((h) => h.classList.add('ix-h'));
  texts.forEach((el, i) => {
    el.classList.add('ix-t');
    if (wrap[i]) { const s = document.createElement('ay-hl'); s.append(...el.childNodes); el.append(s); }
  });
  imgs.forEach((el) => el.classList.add('ix-i'));
  // Dokunmatik: dokunulan en yakın öğe kısa bir süre "hover" görünümü alır
  const tapSel = 'a, button, summary, label, select, [role=button], .ix-h, .ix-t, .ix-i, .tilt, .glow, .tl-card, .bento-c, .edu-c, .lt, .cc, .metric, .post, .tool';
  const timers = new Map<Element, number>();
  const h = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') return;
    const t = (e.target as Element).closest(tapSel);
    if (!t) return;
    // Hem içteki öğe hem dıştaki kart tepki versin
    const list = [t, t.parentElement?.closest('.tilt, .glow, .tl-card, .bento-c, .edu-c, .cc, .metric, .post, .tool')].filter(Boolean) as Element[];
    list.forEach((el) => {
      clearTimeout(timers.get(el));
      el.classList.add('tap');
      timers.set(el, window.setTimeout(() => { el.classList.remove('tap'); timers.delete(el); }, 900));
    });
  };
  document.addEventListener('pointerdown', h, { passive: true });
  return () => { document.removeEventListener('pointerdown', h); timers.forEach((id) => clearTimeout(id)); };
}

// ------------------------------------------------------------------ 3B kart eğimi + parlama
export function tilt(): Clean {
  if (!fine() || reduce()) return () => {};
  const cards = [...document.querySelectorAll<HTMLElement>('.tool:not(.planned), .post, .disc article, .metric, .cc, .cs-rel a')];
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
  document.querySelectorAll<HTMLElement>('.tl-card, .bento-c, .edu-c, .lang-rings li, .tool, .disc article, #yazilar .post, #posts .post, .rel-grid .post, .ptoc, .cs-ref, .empty').forEach((c) => {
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
      const max = r.scrollWidth - r.clientWidth, vis = r.clientWidth / r.scrollWidth, sl = r.scrollLeft;
      // Ortaya en yakın kartı vurgula
      const mid = r.getBoundingClientRect().left + r.clientWidth / 2;
      const orta = [...r.children].map((c) => { const b = c.getBoundingClientRect(); return b.left < mid && b.right > mid; });
      return () => {
        bar!.hidden = max < 4;
        i.style.width = `${vis * 100}%`;
        i.style.transform = `translateX(${max > 0 ? (sl / max) * ((1 - vis) / vis) * 100 : 0}%)`;
        [...r.children].forEach((c, n) => c.classList.toggle('focus', orta[n]));
      };
    };
    const on = () => iste(f);
    simdi(f);
    r.addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    offs.push(() => { r.removeEventListener('scroll', on); removeEventListener('resize', on); birak(f); });
  });
  return () => offs.forEach((o) => o());
}

// ------------------------------------------------------------------ sayfa kaydırma göstergesi ve paralaks
export function scrollFx(): Clean {
  const bar = document.querySelector<HTMLElement>('.sbar');
  const par = [...document.querySelectorAll<HTMLElement>('[data-speed]')];
  const f = () => {
    const h = document.documentElement.scrollHeight - innerHeight, p = h > 0 ? scrollY / h : 0;
    const orta = reduce() ? [] : par.map((el) => { const r = el.getBoundingClientRect(); return r.top + r.height / 2 - innerHeight / 2; });
    return () => {
      if (bar) bar.style.transform = `scaleX(${p})`;
      orta.forEach((c, i) => { par[i].style.translate = `0 ${(c * +(par[i].dataset.speed || 0)).toFixed(1)}px`; });
    };
  };
  simdi(f);
  return kaydirinca(f, false);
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
