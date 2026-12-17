// Ana sayfa kahraman alanı: kat kat yükselen betonarme karkas + kule vinç (canvas, pafta çizimi)
type V3 = [number, number, number];

export function hero(cv: HTMLCanvasElement) {
  const ctx = cv.getContext('2d')!;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NX = 4, NY = 3, FL = 9, BAY = 1, H = 0.72;
  const W = '#eaf2fb', RED = '#5fe0d3', NUM = '#ffa877', DIM = '#7f9bb8';
  let w = 0, h = 0, dpr = 1, s = 40, cx = 0, cy = 0;
  let yaw = -0.62, tYaw = -0.62, mY = 0, t0 = performance.now(), raf = 0, visible = true, scrollY = 0;
  const per = 0.95; // saniye / kat

  const size = () => {
    const r = cv.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    cv.width = w * dpr; cv.height = h * dpr;
    const wide = w > 900;
    s = Math.min(wide ? w * 0.058 : w * 0.085, (h - 170) / 10.5, 76);
    cx = wide ? w * 0.68 : w * 0.42;
    cy = wide ? h - Math.max(190, h * 0.25) : h - 150;
  };

  const P = ([x, y, z]: V3): [number, number] => {
    const X = x - NX / 2, Y = y - NY / 2;
    const c = Math.cos(yaw), sn = Math.sin(yaw);
    const rx = X * c - Y * sn, d = X * sn + Y * c;
    return [cx + rx * s, cy + (d * 0.52 - z) * s + scrollY * 0.12];
  };
  const line = (a: V3, b: V3, col: string, lw = 1, alpha = 1) => {
    const [x1, y1] = P(a), [x2, y2] = P(b);
    ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
  };
  const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const quad = (pts: V3[], fill: string, alpha: number) => {
    ctx.globalAlpha = alpha; ctx.fillStyle = fill; ctx.beginPath();
    pts.forEach((p, i) => { const [x, y] = P(p); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
    ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  };
  const text = (str: string, x: number, y: number, col = DIM, align: CanvasTextAlign = 'center') => {
    ctx.fillStyle = col; ctx.font = `500 ${Math.max(11, s * 0.2)}px "JetBrains Mono", monospace`;
    ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(str, x, y);
  };
  const ease = (k: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 3);

  function frame(now: number) {
    const t = reduce ? 999 : (now - t0) / 1000;
    yaw += (tYaw + mY - yaw) * 0.04;
    scrollY += (window.scrollY - scrollY) * 0.15;
    if (!reduce) tYaw = -0.62 + Math.sin(t * 0.12) * 0.08;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = 'round';

    // zemin: aks ızgarası ve kesik çizgili oturum alanı
    for (let i = -1; i <= NX + 1; i++) line([i, -1, 0], [i, NY + 1, 0], W, 1, i < 0 || i > NX ? 0.06 : 0.16);
    for (let j = -1; j <= NY + 1; j++) line([-1, j, 0], [NX + 1, j, 0], W, 1, j < 0 || j > NY ? 0.06 : 0.16);
    // aks balonları
    for (let i = 0; i <= NX; i++) { const [x, y] = P([i, NY + 1.35, 0]); ctx.strokeStyle = DIM; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, s * 0.2, 0, 7); ctx.stroke(); text(String.fromCharCode(65 + i), x, y + 0.5, DIM); }
    for (let j = 0; j <= NY; j++) { const [x, y] = P([NX + 1.35, j, 0]); ctx.strokeStyle = DIM; ctx.beginPath(); ctx.arc(x, y, s * 0.2, 0, 7); ctx.stroke(); text(String(j + 1), x, y + 0.5, DIM); }

    const built = t / per;
    for (let f = 0; f < FL; f++) {
      const k = built - f;
      if (k <= 0) break;
      const z0 = f * H, z1 = (f + 1) * H;
      const active = k < 1;
      const col = active ? RED : W;
      const cK = ease(k / 0.45), bK = ease((k - 0.45) / 0.3), sK = ease((k - 0.75) / 0.25);
      // döşeme (alt)
      // kolonlar
      for (let i = 0; i <= NX; i++) for (let j = 0; j <= NY; j++) {
        const edge = i === 0 || j === 0 || i === NX || j === NY;
        line([i, j, z0], [i, j, z0 + (z1 - z0) * cK], col, edge ? 1.6 : 1, edge ? 0.95 : 0.45);
      }
      // kirişler
      if (bK > 0) {
        for (let j = 0; j <= NY; j++) for (let i = 0; i < NX; i++) line([i, j, z1], lerp3([i, j, z1], [i + 1, j, z1], bK), col, 1.2, 0.8);
        for (let i = 0; i <= NX; i++) for (let j = 0; j < NY; j++) line([i, j, z1], lerp3([i, j, z1], [i, j + 1, z1], bK), col, 1.2, 0.8);
      }
      // döşeme dolgusu
      if (sK > 0) {
        const ex = NX * sK;
        quad([[0, 0, z1], [ex, 0, z1], [ex, NY, z1], [0, NY, z1]], active ? RED : W, active ? 0.22 : 0.07);
      }
      // camlar: tamamlanan katlarda cephe bölümleri
      if (!active && f < FL - 1) {
        for (let i = 0; i < NX; i++) {
          const lit = ((i * 7 + f * 3) % 5 === 0) && built > FL + 1;
          quad([[i + 0.12, 0, z0 + 0.12], [i + 0.88, 0, z0 + 0.12], [i + 0.88, 0, z1 - 0.1], [i + 0.12, 0, z1 - 0.1]], lit ? '#9ff0e6' : W, lit ? 0.28 : 0.05);
        }
      }
    }

    // ölçü çizgileri
    const done = Math.min(FL, Math.floor(built));
    const hz = Math.min(built, FL) * H;
    const a = P([0, -0.7, 0]), b = P([NX, -0.7, 0]);
    ctx.strokeStyle = DIM; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    for (let i = 0; i <= NX; i++) { const p = P([i, -0.7, 0]); ctx.beginPath(); ctx.moveTo(p[0] - 4, p[1] + 4); ctx.lineTo(p[0] + 4, p[1] - 4); ctx.stroke(); }
    const m = P([NX / 2, -1.15, 0]); text(`${NX} × 7.50 m`, m[0], m[1]);
    const v1 = P([-0.7, 0, 0]), v2 = P([-0.7, 0, hz]);
    ctx.beginPath(); ctx.moveTo(v1[0], v1[1]); ctx.lineTo(v2[0], v2[1]); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(v2[0] - 5, v2[1]); ctx.lineTo(v2[0] + 5, v2[1]); ctx.stroke();
    text(`+${(hz / H * 3.2).toFixed(2)}`, v2[0] - 10, v2[1] - 12, done >= FL ? W : NUM, 'right');

    // kule vinç
    const mx = NX + 1.4, my = NY + 0.6, top = FL * H + 1.2;
    for (let z = 0; z < top; z += 0.4) {
      line([mx - .15, my, z], [mx - .15, my, z + .4], W, 1, .7); line([mx + .15, my, z], [mx + .15, my, z + .4], W, 1, .7);
      line([mx - .15, my, z], [mx + .15, my, z + .4], W, .8, .35);
    }
    const ang = reduce ? 2.6 : 2.6 + Math.sin(t * 0.22) * 0.55;
    const jl = 4.6, cl = 1.4;
    const tip: V3 = [mx + Math.cos(ang) * jl, my + Math.sin(ang) * jl, top];
    const back: V3 = [mx - Math.cos(ang) * cl, my - Math.sin(ang) * cl, top];
    const peak: V3 = [mx, my, top + 0.9];
    line(back, tip, W, 2, .95); line(peak, tip, W, 1, .6); line(peak, back, W, 1, .6);
    line([back[0], back[1], top], [back[0], back[1], top - 0.35], W, 4, .8);
    const tr = 0.45 + (Math.sin(t * 0.5) * 0.5 + 0.5) * 0.45;
    const trolley: V3 = [mx + Math.cos(ang) * jl * tr, my + Math.sin(ang) * jl * tr, top];
    const hookZ = Math.max(hz + 0.6, top - 1.2 - (Math.sin(t * 0.7) * 0.5 + 0.5) * (top - hz - 1.4));
    line(trolley, [trolley[0], trolley[1], hookZ], RED, 1, .9);
    const hk = P([trolley[0], trolley[1], hookZ]);
    ctx.fillStyle = RED; ctx.fillRect(hk[0] - 4, hk[1], 8, 7);
    // yük: palet
    ctx.strokeStyle = RED; ctx.strokeRect(hk[0] - s * 0.22, hk[1] + 9, s * 0.44, s * 0.16);

    // etiket: aktif kat
    if (built < FL) {
      const lab = P([NX + 0.15, 0, (done + 0.5) * H]);
      text(`${done + 1}. kat · ${['kolon', 'kiriş', 'döşeme'][Math.min(2, Math.floor((built - done) / 0.4))]}`, lab[0] + 8, lab[1], RED, 'left');
    }

    if (visible && !reduce) raf = requestAnimationFrame(frame);
  }

  const onMove = (e: PointerEvent) => { mY = (e.clientX / innerWidth - 0.5) * 0.35; };
  const onScroll = () => { if (reduce) return; };
  const ro = new ResizeObserver(() => { size(); if (reduce) frame(performance.now()); });
  ro.observe(cv);
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    cancelAnimationFrame(raf);
    if (visible) raf = requestAnimationFrame(frame);
  });
  io.observe(cv);
  addEventListener('pointermove', onMove, { passive: true });
  addEventListener('scroll', onScroll, { passive: true });
  size(); frame(performance.now());
  return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener('pointermove', onMove); removeEventListener('scroll', onScroll); };
}
