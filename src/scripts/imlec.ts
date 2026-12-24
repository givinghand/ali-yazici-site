// İmleç: ortada nokta, çevresinde halka. Nokta, CSS'in verdiği imleç resmidir (global.css): sayfa açılır
// açılmaz gelir ve fareyi gecikmesiz izler. Bu dosya yalnız halkayı yürütür. Halka fareyi yaylanarak izler;
// tıklanabilir öğeye gelince öğenin biçimini alıp ona tutunur, fare uzaklaşırken direnir, sınırda kopup
// noktaya döner. Tek bir kenarlıklı kutudur (süzgeç, tuval, WebGL yok); durunca döngü uyur.
import { iste } from './kare';

type V4 = [number, number, number, number];
interface Spec { el: HTMLElement; box: HTMLElement; mode: 'lines' | 'text' | 'box'; off: V4; px: number; py: number; rad: number; big: boolean; txt: boolean }

const HIT = 'a[href], button:not(:disabled), summary, select, [role=button], input:not([type=hidden]):not([type=range]):not(:disabled), textarea, label:has(input[type=checkbox], input[type=radio], input[type=file]), [data-act], [data-pm], .listen-on .ls-blk';
const TXT = 'input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]):not([type=reset]):not([type=file]):not([type=color]), textarea';
const DARK = '.bp, .foot, .nav.open, .nav.on-bp, [data-nav-dark], .stage-dark, .ph, .cs-stage';
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

// ------------------------------------------------------------------ öğe ölçümü
const opaque = (c: string) => { if (c === 'transparent') return false; const m = c.match(/(?:rgba\([^)]*,|\/)\s*([\d.]+)\)$/); return !m || +m[1] > 0.02; };
const outer = (q: V4, x: number, y: number): V4 => [q[0] - x, q[1] - y, q[2] + x, q[3] + y];
function measure(own: HTMLElement): Spec | null {
  let el = own;
  // Birimiyle aynı çerçevede duran giriş kutusu (10.000 TL): halka çerçevenin tamamını sarar
  const up = el.parentElement;
  if (el.matches(TXT) && up) {
    const u = getComputedStyle(up);
    if (up.offsetHeight < el.offsetHeight * 1.5 && (opaque(u.backgroundColor) || (parseFloat(u.borderTopWidth) > 0 && opaque(u.borderTopColor)))) el = up;
  }
  const b = el.getBoundingClientRect();
  if (b.width < 4 || b.height < 4) return null;
  const cs = getComputedStyle(el), fs = parseFloat(cs.fontSize) || 15;
  const base = { el: own, box: el, off: [0, 0, 0, 0] as V4, txt: own.matches(TXT), big: b.height > 96 };
  const tx = clamp(fs * 0.7, 9, 14), ty = clamp(fs * 0.34, 4, 8);
  if (cs.display === 'inline' && !el.querySelector('img, svg, picture')) return { ...base, big: false, mode: 'lines', px: 6, py: 3, rad: 15 };
  const sides = [cs.borderTopWidth, cs.borderRightWidth, cs.borderBottomWidth, cs.borderLeftWidth].filter((w) => parseFloat(w) > 0).length;
  const br = parseFloat(cs.borderTopLeftRadius) || 0;
  const media = el.matches('input, select, textarea, [data-pm]') || (!!el.querySelector('img, picture, canvas') && !(el.textContent || '').trim());
  if (!media && !opaque(cs.backgroundColor) && !(sides > 2 && opaque(cs.borderTopColor))) {
    // Kutusu görünmeyen bağlantı: halka yazının kendisini sarar
    let l = 1e5, t = 1e5, r = -1e5, m = -1e5;
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT), rg = document.createRange();
    for (let n = w.nextNode(), i = 0; n && i < 160; n = w.nextNode(), i++) {
      let rs: ArrayLike<DOMRect> = [];
      if (n.nodeType === 3) { if (!n.nodeValue!.trim()) continue; rg.selectNodeContents(n); rs = rg.getClientRects(); }
      else if (/^(img|svg|canvas|picture)$/i.test((n as Element).tagName)) rs = [(n as Element).getBoundingClientRect()];
      for (const q of Array.from(rs)) if (q.width > 2 && q.height > 2) { l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); m = Math.max(m, q.bottom); }
    }
    if (r > l && (r - l + tx * 2) * (m - t + ty * 2) > b.width * b.height * 0.42) {
      const big = m - t > 96;
      return { ...base, big, mode: 'text', off: [l - b.left, t - b.top, r - b.right, m - b.bottom], px: tx, py: ty, rad: m - t > 60 ? 20 : 26 };
    }
  }
  const p = base.big ? 6 : 4;
  return { ...base, mode: 'box', px: p, py: p, rad: Math.max(br + p, base.big ? 20 : 14) };
}
// Öğenin o anki kutuları (ekran koordinatı)
function rects(s: Spec): V4[] {
  if (s.mode === 'lines') {
    const out: V4[] = [];
    for (const q of Array.from(s.box.getClientRects())) {
      if (q.width < 2) continue;
      const z = out[out.length - 1];
      if (z && Math.abs(z[1] - q.top) < 4) { z[0] = Math.min(z[0], q.left); z[2] = Math.max(z[2], q.right); z[3] = Math.max(z[3], q.bottom); }
      else out.push([q.left, q.top, q.right, q.bottom]);
    }
    while (out.length > 3) { const z = out.pop()!, y = out[2]; y[0] = Math.min(y[0], z[0]); y[2] = Math.max(y[2], z[2]); y[3] = z[3]; }
    return out.map((q) => outer(q, s.px, s.py));
  }
  const b = s.box.getBoundingClientRect(), o = s.off;
  return b.width ? [outer([b.left + o[0], b.top + o[1], b.right + o[2], b.bottom + o[3]], s.px, s.py)] : [];
}

// ------------------------------------------------------------------ halka
let kurulu = false;
export function imlec() {
  if (kurulu || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  kurulu = true;
  const root = document.documentElement, az = matchMedia('(prefers-reduced-motion: reduce)');
  const ring = document.createElement('div');
  ring.className = 'cur-ring'; ring.setAttribute('aria-hidden', 'true');

  let x = 0, y = 0, shown = false, down = false, hit: Element | null = null, tara = false;
  let spec: Spec | null = null, once = 0, still = 0, acik = false;
  // Yayların durumu: merkez, genişlik, yükseklik, köşe yarıçapı
  const p = [0, 0, 34, 34, 17], v = [0, 0, 0, 0, 0];

  const host = () => document.querySelector<HTMLElement>('dialog[open]') || document.body;
  // Sayfa geçişinde gövde ve <html> sınıfları yenilenir: halkayı her seferinde yeniden bağla
  const sync = () => { const h = host(); if (ring.parentNode !== h) h.append(ring); root.classList.toggle('has-cur', shown); };

  // Farenin üzerinde olduğu satır (çok satırlı bağlantıda en yakını)
  const yakin = (rs: V4[]) => {
    let s = 1e5, q = rs[0];
    for (const r of rs) { const d = Math.hypot(x - clamp(x, r[0], r[2]), y - clamp(y, r[1], r[3])); if (d < s) { s = d; q = r; } }
    return { s, q };
  };
  const birak = () => { spec = null; ring.classList.remove('hov', 'big'); };

  const kare = (now: number) => {
    const dt = clamp(now - once, 1, 64) / 1000; once = now;
    if (tara) { tara = false; hit = shown ? document.elementFromPoint(x, y) : null; }
    // Ölçüm
    const c = shown && hit?.isConnected ? hit.closest<HTMLElement>(HIT) : null;
    if (spec && !spec.el.isConnected) birak();
    let rs = spec ? rects(spec) : [], n = rs.length ? yakin(rs) : null;
    if (spec && !n) birak();
    const sinir = n ? 22 + Math.min(n.q[3] - n.q[1], 80) * 0.2 : 0;
    if (c && c !== spec?.el && !(spec && c.contains(spec.el) && n!.s < sinir * 0.45)) {
      const s = measure(c), r = s ? rects(s) : [];
      if (s && r.length) { spec = s; rs = r; n = yakin(r); ring.classList.add('hov'); ring.classList.toggle('big', s.big); }
    } else if (spec && n && c !== spec.el && (n.s > sinir || !shown)) { birak(); n = null; }
    const koyu = !!(spec?.el || hit)?.closest(DARK) && !(spec?.el || hit)?.closest('.dd');
    const metin = !spec && hit?.isConnected ? (hit.closest('.ix-h') ? 'ttl' : hit.closest('.ix-t, .ix-i') ? 'read' : '') : '';

    // Hedef: boşta noktanın çevresi; tutunurken öğenin kutusu, fareye doğru hafifçe yaslanmış
    let hx = x, hy = y, w = metin === 'ttl' ? 62 : metin === 'read' ? 24 : 34, h = w, r = w / 2, sert = 34, son = 0.72;
    if (spec && n) {
      const [l, t, rr, b] = n.q, gw = rr - l, gh = b - t, dx = x - clamp(x, l, rr), dy = y - clamp(y, t, b);
      const cek = 1 - 0.45 * clamp(n.s / 40, 0, 1);
      hx = (l + rr) / 2 + clamp((x - (l + rr) / 2) / (gw / 2 || 1), -1, 1) * 2 + dx * 0.3 * cek;
      hy = (t + b) / 2 + clamp((y - (t + b) / 2) / (gh / 2 || 1), -1, 1) * 1.5 + dy * 0.3 * cek;
      w = gw + Math.abs(dx) * 0.5 * cek; h = gh + Math.abs(dy) * 0.5 * cek; r = Math.min(spec.rad, w / 2, h / 2);
      sert = 22; son = spec.big ? 0.9 : 0.74;
    }
    if (down) { const k = spec ? 5 : 8; w -= k; h -= k; }
    const to = [hx, hy, w, h, r];
    let hiz = 0;
    if (az.matches) to.forEach((q, i) => { p[i] = q; v[i] = 0; });
    else {
      const m = Math.ceil(dt / 0.006), d = dt / m;
      for (let j = 0; j < m; j++) for (let i = 0; i < 5; i++) { v[i] += (sert * sert * (to[i] - p[i]) - 2 * son * sert * v[i]) * d; p[i] += v[i] * d; }
      for (let i = 0; i < 5; i++) hiz = Math.max(hiz, Math.abs(v[i]) / 60, Math.abs(to[i] - p[i]));
    }
    still = hiz < 0.08 ? still + 1 : 0;
    // Durunca birkaç kare daha bakar (eğilen kart, yerine oturan düğme), sonra fare ya da kaydırma uyandırana dek uyur
    acik = shown && still < 40;
    if (acik) iste(kare);
    return () => {
      ring.classList.toggle('dark', koyu); ring.classList.toggle('ttl', metin === 'ttl'); ring.classList.toggle('read', metin === 'read');
      const W = Math.max(4, p[2]), H = Math.max(4, p[3]), s = ring.style;
      s.width = `${W.toFixed(1)}px`; s.height = `${H.toFixed(1)}px`; s.borderRadius = `${Math.max(0, Math.min(p[4], W / 2, H / 2)).toFixed(1)}px`;
      s.transform = `translate3d(${(p[0] - W / 2).toFixed(1)}px,${(p[1] - H / 2).toFixed(1)}px,0)`;
    };
  };
  const wake = () => { still = 0; if (!acik && shown) { acik = true; once = performance.now() - 16; iste(kare); } };

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX; y = e.clientY; hit = e.target as Element;
    if (!shown) { shown = true; p[0] = x; p[1] = y; v.fill(0); }
    if (!root.classList.contains('has-cur') || ring.parentNode !== host()) sync();
    wake();
  }, { passive: true });
  addEventListener('scroll', () => { tara = true; wake(); }, { passive: true, capture: true });
  addEventListener('resize', () => { tara = true; wake(); });
  addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') { down = true; wake(); } });
  addEventListener('pointerup', () => { if (down) { down = false; tara = true; wake(); } });
  root.addEventListener('mouseleave', () => { shown = false; birak(); root.classList.remove('has-cur'); });
  // Geçiş sürerken öğe sorgusu boş döner; bitince fare kımıldamasa da altındakine tutunsun
  const yine = () => { tara = true; wake(); };
  const gecis = () => { sync(); yine(); setTimeout(yine, 450); setTimeout(yine, 1000); };
  document.addEventListener('astro:after-swap', gecis);
  document.addEventListener('astro:page-load', gecis);
}
