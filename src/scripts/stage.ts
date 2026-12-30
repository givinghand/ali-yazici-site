// İç sayfa sahnesi (PageStage.astro): pafta üzerinde yüzen ölçüm noktaları ağı ve
// sayfa türüne göre kendini çizen ana figür. İmleç ağı aydınlatır ve figürü paralaksla
// oynatır; sahne ekrandan çıkınca çizim durur. "prefers-reduced-motion" açıkken tek kare çizilir.

import { cizim } from './kare';
type Clean = () => void;
type Pt = { x: number; y: number; vx: number; vy: number; s: number };

const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const LINE = 'rgba(180,210,240,';
const ACC = '95,224,211';
const NUM = '255,168,119';
const TXT = 'rgba(169,190,211,.85)';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (k: number) => 1 - Math.pow(1 - clamp(k), 3);
function rng(seed: number) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const hash = (s: string) => [...s].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 7);

export function stage(): Clean {
  const offs = [...document.querySelectorAll<HTMLCanvasElement>('.ph-cv')].map(run);
  return () => offs.forEach((o) => o());
}

function run(cv: HTMLCanvasElement): Clean {
  const sec = cv.parentElement as HTMLElement;
  const ctx = cv.getContext('2d');
  if (!ctx) return () => {};
  const v = cv.dataset.v || 'posts';
  const still = reduce();
  const R = rng(hash(location.pathname));
  const widths = Array.from({ length: 24 }, () => 0.45 + R() * 0.55);
  const bars = Array.from({ length: 9 }, (_, i) => 0.25 + 0.6 * (i / 8) + R() * 0.18);
  let W = 0, H = 0, pts: Pt[] = [];
  let mx = -1e4, my = -1e4, pmx = 0.5, pmy = 0.5, tmx = 0.5, tmy = 0.5;
  const t0 = performance.now();
  let onceki = 0;

  const size = () => {
    const r = sec.getBoundingClientRect();
    const dpr = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height;
    // Düzen oturmadan ölçü sıfır gelir: çizim ertelenir, ResizeObserver ölçü değişince yeniden çağırır
    if (W < 2 || H < 2) return;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(clamp((W * H) / 15000, 24, 96));
    pts = Array.from({ length: n }, () => ({ x: R() * W, y: R() * H, vx: (R() - 0.5) * 0.28, vy: (R() - 0.5) * 0.28, s: R() }));
    if (still) frame(t0 + 4000);
  };

  // ---------------------------------------------------------------- çizim yardımcıları
  const stroke = (a: number, c = LINE, w = 1) => { ctx.strokeStyle = c.startsWith('rgba') ? `${c}${a})` : `rgba(${c},${a})`; ctx.lineWidth = w; };
  const line = (x1: number, y1: number, x2: number, y2: number, p = 1) => {
    if (p <= 0) return;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 + (x2 - x1) * clamp(p), y1 + (y2 - y1) * clamp(p)); ctx.stroke();
  };
  const rect = (x: number, y: number, w: number, h: number, p = 1) => {
    // Dört kenarı sırayla çiz
    const per = 2 * (w + h); let left = per * clamp(p);
    const seg: [number, number, number, number][] = [[x, y, x + w, y], [x + w, y, x + w, y + h], [x + w, y + h, x, y + h], [x, y + h, x, y]];
    for (const [a, b, c, d] of seg) {
      const len = Math.hypot(c - a, d - b); if (left <= 0) break;
      line(a, b, c, d, left / len); left -= len;
    }
  };
  const label = (s: string, x: number, y: number, c = TXT, align: CanvasTextAlign = 'left') => {
    ctx.font = '500 11px "JetBrains Mono", ui-monospace, monospace'; ctx.fillStyle = c; ctx.textAlign = align; ctx.fillText(s, x, y);
  };
  const dim = (x1: number, x2: number, y: number, txt: string, p: number) => {
    // Ölçü çizgisi: uç işaretleri + ortada değer
    stroke(0.55 * p);
    line(x1, y, x2, y, p);
    line(x1, y - 6, x1, y + 6, p); line(x2, y - 6, x2, y + 6, p);
    line(x1 - 4, y + 4, x1 + 4, y - 4, p); line(x2 - 4, y + 4, x2 + 4, y - 4, p);
    if (p >= 1) label(txt, (x1 + x2) / 2, y - 8, TXT, 'center');
  };
  const cross = (x: number, y: number, s: number) => { line(x - s, y, x + s, y); line(x, y - s, x, y + s); };

  // ---------------------------------------------------------------- sahne figürleri
  const figures: Record<string, (S: number, k: number, T: number) => void> = {
    // Yazı listesi: üst üste paftalar, en üsttekine satır satır yazı yazılır
    posts(S, k, T) {
      const w = S * 0.62, h = S * 0.82;
      for (let i = 2; i >= 0; i--) {
        ctx.save();
        ctx.translate(i * 18, -i * 18 + Math.sin(T * 0.8 + i) * 4);
        ctx.rotate((-4 + i * 3.5) * Math.PI / 180);
        ctx.fillStyle = `rgba(14,44,74,${0.75 * k})`; ctx.fillRect(-w / 2, -h / 2, w, h);
        stroke(i === 0 ? 0.75 : 0.35, i === 0 ? ACC : LINE, i === 0 ? 1.4 : 1);
        rect(-w / 2, -h / 2, w, h, ease(k * 1.4 - i * 0.15));
        if (i === 0) {
          const cyc = (T % 7) / 7, lines = 11;
          stroke(0.9 * k, LINE, 3); line(-w / 2 + 22, -h / 2 + 34, -w / 2 + 22 + w * 0.5, -h / 2 + 34, ease(k * 1.6 - 0.4));
          let px = 0, py = 0;
          for (let j = 0; j < lines; j++) {
            const p = clamp(cyc * (lines + 3) - j);
            const y = -h / 2 + 64 + j * ((h - 96) / lines);
            const len = (w - 44) * widths[j];
            stroke(0.5 * k, LINE, 1.6); line(-w / 2 + 22, y, -w / 2 + 22 + len, y, p);
            if (p > 0 && p < 1) { px = -w / 2 + 22 + len * p; py = y; }
          }
          if (px) { ctx.fillStyle = `rgba(${ACC},${k})`; ctx.beginPath(); ctx.arc(px, py, 3.2, 0, 7); ctx.fill(); stroke(0.4 * k, ACC); ctx.beginPath(); ctx.arc(px, py, 9 + Math.sin(T * 6) * 2, 0, 7); ctx.stroke(); }
          // Köşe kıvrımı
          stroke(0.6 * k, ACC); line(w / 2 - 26, -h / 2, w / 2, -h / 2 + 26, k); line(w / 2 - 26, -h / 2, w / 2 - 26, -h / 2 + 26, k); line(w / 2 - 26, -h / 2 + 26, w / 2, -h / 2 + 26, k);
        }
        ctx.restore();
      }
      dim(-w / 2, w / 2, h / 2 + 46, 'A4 · 210', ease(k * 1.3 - 0.5));
    },
    // Yazı: pergel / iletki; dış yay sayfadaki okuma ilerlemesini gösterir
    post(S, k, T) {
      const r = S * 0.44;
      const read = clamp(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
      stroke(0.5, LINE, 1); ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ease(k)); ctx.stroke();
      ctx.setLineDash([4, 6]); stroke(0.3); ctx.beginPath(); ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2 * ease(k)); ctx.stroke(); ctx.setLineDash([]);
      ctx.save(); ctx.rotate(T * 0.08);
      for (let a = 0; a < 72; a++) {
        const long = a % 6 === 0, p = clamp(k * 1.5 - a / 72);
        stroke(long ? 0.7 : 0.35, long ? ACC : LINE);
        const an = (a / 72) * Math.PI * 2, r1 = r + 6, r2 = r + (long ? 22 : 12);
        line(Math.cos(an) * r1, Math.sin(an) * r1, Math.cos(an) * r2, Math.sin(an) * r2, p);
      }
      ctx.restore();
      // Okuma ilerlemesi yayı
      stroke(0.95, ACC, 3); ctx.beginPath(); ctx.arc(0, 0, Math.max(0, r - 10), -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0.02, read) * ease(k)); ctx.stroke();
      // Dönen yarıçap kolu
      const an = T * 0.45 - Math.PI / 2, ex = Math.cos(an) * r, ey = Math.sin(an) * r;
      stroke(0.8 * k, NUM, 1.4); line(0, 0, ex, ey, ease(k * 1.3 - 0.3));
      ctx.fillStyle = `rgba(${NUM},${k})`; ctx.beginPath(); ctx.arc(ex, ey, 4, 0, 7); ctx.fill();
      stroke(0.6 * k); cross(0, 0, 14);
      label(`R ${Math.round(read * 100)}%`, ex + 10 * Math.sign(ex || 1), ey + 4, `rgba(${NUM},${k})`, ex >= 0 ? 'left' : 'right');
      stroke(0.25 * k); line(-r - 60, 0, r + 60, 0, k); line(0, -r - 60, 0, r + 60, k);
    },
    // Araçlar: eksenler, nefes alan çubuklar, kendini çizen S eğrisi ve dönen dişli
    tools(S, k, T) {
      const w = S * 1.05, h = S * 0.72, x0 = -w / 2, y0 = h / 2;
      stroke(0.18);
      for (let i = 1; i <= 4; i++) { ctx.setLineDash([3, 5]); line(x0, y0 - (h * i) / 4, x0 + w, y0 - (h * i) / 4, ease(k * 1.4 - i * 0.1)); }
      ctx.setLineDash([]);
      stroke(0.7, LINE, 1.4); line(x0, y0, x0 + w, y0, ease(k)); line(x0, y0, x0, y0 - h, ease(k));
      const bw = w / bars.length;
      bars.forEach((b, i) => {
        const bh = h * b * (0.88 + 0.12 * Math.sin(T * 1.3 + i * 0.7)) * ease(k * 1.6 - i * 0.08);
        ctx.fillStyle = `rgba(${ACC},${0.1 + 0.06 * (i % 3)})`; ctx.fillRect(x0 + i * bw + bw * 0.2, y0 - bh, bw * 0.6, bh);
        stroke(0.55, ACC); ctx.strokeRect(x0 + i * bw + bw * 0.2, y0 - bh, bw * 0.6, bh);
      });
      // S eğrisi (kümülatif ilerleme)
      const sc = (x: number) => 1 / (1 + Math.exp(-9 * (x - 0.5)));
      const n = 80, pk = ease(k * 1.2 - 0.2);
      stroke(0.95, NUM, 2.2); ctx.beginPath();
      for (let i = 0; i <= n * pk; i++) { const x = i / n, px = x0 + x * w, py = y0 - sc(x) * h * 0.92; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.stroke();
      if (pk >= 1) {
        const x = ((T * 0.18) % 1), px = x0 + x * w, py = y0 - sc(x) * h * 0.92;
        ctx.fillStyle = `rgb(${NUM})`; ctx.beginPath(); ctx.arc(px, py, 4.5, 0, 7); ctx.fill();
        stroke(0.35, NUM); ctx.setLineDash([2, 4]); line(px, py, px, y0); line(px, py, x0, py); ctx.setLineDash([]);
        label(`%${Math.round(sc(x) * 100)}`, px + 10, py - 8, `rgb(${NUM})`);
      }
      // Dişli
      ctx.save(); ctx.translate(x0 + w - 6, y0 - h - 30); ctx.rotate(T * 0.6); stroke(0.6 * k, ACC, 1.3);
      ctx.beginPath();
      for (let i = 0; i <= 20; i++) { const a = (i / 20) * Math.PI * 2, rr = i % 2 ? 22 : 28; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
      ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 8, 0, 7); ctx.stroke(); ctx.restore();
      dim(x0, x0 + w, y0 + 34, 'TCMB · TÜİK', ease(k * 1.3 - 0.6));
    },
    // Yayınlar: yelpaze gibi açılan paftalar ve barkod
    pubs(S, k, T) {
      const w = S * 0.5, h = S * 0.7;
      for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.translate(-w * 0.3, h * 0.45);
        ctx.rotate(((-16 + i * 9) * ease(k * 1.3 - i * 0.1) + Math.sin(T * 0.9 + i) * 1.5) * Math.PI / 180);
        ctx.fillStyle = `rgba(14,44,74,${0.8 * k})`; ctx.fillRect(0, -h, w, h);
        stroke(i === 3 ? 0.8 : 0.35, i === 3 ? ACC : LINE, i === 3 ? 1.4 : 1); rect(0, -h, w, h, ease(k * 1.4 - i * 0.12));
        if (i === 3) {
          stroke(0.85, LINE, 3); line(18, -h + 30, w * 0.7, -h + 30, ease(k * 1.5 - 0.5));
          for (let j = 0; j < 7; j++) { stroke(0.45, LINE, 1.4); line(18, -h + 58 + j * 18, 18 + (w - 36) * widths[j], -h + 58 + j * 18, ease(k * 1.6 - 0.5 - j * 0.05)); }
          let bx = 18;
          for (let j = 0; j < 22 && bx < w - 18; j++) { const bw = 1 + Math.round(widths[j] * 3); ctx.fillStyle = `rgba(234,242,251,${0.7 * ease(k * 1.5 - 0.8)})`; ctx.fillRect(bx, -54, bw, 30); bx += bw + 2; }
          label('DOI 10.', 18, -12, `rgba(${ACC},${k})`);
        }
        ctx.restore();
      }
    },
    // 404: kaybolan noktayı arayan nişangâh
    '404'(S, k, T) {
      const x = Math.sin(T * 0.7) * S * 0.35, y = Math.sin(T * 1.1 + 1) * S * 0.25;
      stroke(0.3); line(-S, y, S, y, k); line(x, -S * 0.7, x, S * 0.7, k);
      stroke(0.85, ACC, 1.4); ctx.beginPath(); ctx.arc(x, y, 34, 0, Math.PI * 2 * ease(k)); ctx.stroke();
      stroke(0.5, ACC); ctx.beginPath(); ctx.arc(x, y, 54 + Math.sin(T * 3) * 6, 0, 7); ctx.stroke();
      stroke(0.9, ACC); cross(x, y, 12);
      label(`X ${(x / 10).toFixed(1)}  Y ${(-y / 10).toFixed(1)}`, x + 62, y - 10, `rgba(${ACC},${k})`);
      ctx.font = '800 120px Archivo, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = `rgba(255,168,119,${0.12 * k})`; ctx.fillText('?', 0, 40);
    },
  };
  figures.tool = figures.tools; figures.pub = figures.pubs;

  // ---------------------------------------------------------------- kare
  function frame(now: number) {
    if (W < 2 || H < 2) return;
    if (!cv.classList.contains('cizili')) cv.classList.add('cizili'); // durağan alt çizim (pages.css) yerini canlı çizime bırakır
    const T = (now - t0) / 1000;
    // Hız kare sayısından bağımsız: geçen süre 60 kare/sn adımına çevrilir
    const dt = onceki ? Math.min(4, (now - onceki) / 16.7) : 1; onceki = now;
    const k = still ? 1 : ease(T / 1.9);
    ctx!.clearRect(0, 0, W, H);
    pmx += (tmx - pmx) * 0.12; pmy += (tmy - pmy) * 0.12;
    // Noktalar ağı
    const D = 132;
    for (const p of pts) {
      if (!still) { p.x += p.vx * dt; p.y += p.vy * dt; if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10; if (p.y < -10) p.y = H + 10; if (p.y > H + 10) p.y = -10; }
      // İmlece hafifçe çekilsin
      const dx = mx - p.x, dy = my - p.y, dm = Math.hypot(dx, dy);
      if (dm < 200 && !still) { p.x += dx * 0.004 * dt; p.y += dy * 0.004 * dt; }
    }
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > D) continue;
        const near = Math.hypot((a.x + b.x) / 2 - mx, (a.y + b.y) / 2 - my) < 190;
        stroke((1 - d / D) * (near ? 0.55 : 0.16) * k, near ? ACC : LINE);
        line(a.x, a.y, b.x, b.y);
      }
    }
    for (const p of pts) {
      const near = Math.hypot(p.x - mx, p.y - my) < 190;
      stroke((near ? 0.9 : 0.35 + p.s * 0.25) * k, near ? ACC : LINE);
      cross(p.x, p.y, near ? 5 : 3);
    }
    // Ana figür: geniş ekranda sağda, dar ekranda arkada soluk
    const wide = W > 960;
    const S = wide ? Math.min(H * 0.58, W * 0.27) : Math.min(W * 0.75, H * 0.55);
    ctx!.save();
    ctx!.globalAlpha = wide ? 1 : 0.28;
    ctx!.translate((wide ? W * 0.76 : W * 0.72) + (pmx - 0.5) * -28, H * (wide ? 0.46 : 0.42) + (pmy - 0.5) * -18);
    figures[v]?.(S, k, T);
    ctx!.restore();
  }

  const dongu = cizim(frame, 30);
  const ro = new ResizeObserver(size); ro.observe(sec);
  size();
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !still) dongu.basla(); else dongu.dur(); });
  io.observe(sec);
  const mv = (e: PointerEvent) => { const r = sec.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; tmx = mx / r.width; tmy = my / r.height; };
  const out = () => { mx = my = -1e4; tmx = tmy = 0.5; };
  sec.addEventListener('pointermove', mv, { passive: true }); sec.addEventListener('pointerleave', out);
  if (!still) dongu.basla();
  return () => { dongu.dur(); ro.disconnect(); io.disconnect(); sec.removeEventListener('pointermove', mv); sec.removeEventListener('pointerleave', out); };
}
