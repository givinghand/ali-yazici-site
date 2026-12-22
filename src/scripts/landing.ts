// Ana sayfa kahramanı: kat kat yükselen bir yapı ve kule vinç, pafta çizimi.
// Bölüm her ekranda sabitlenir; yapının kat sayısı kaydırmaya bağlıdır (aşağı kaydırınca yükselir, yukarıda geri iner).
// Açılışta ilk katlar kendiliğinden kurulur; vinç her zaman çalışır. Sonda pencereler yanar.
// Hareket azaltıldığında sabitleme yok, yapı tamamlanmış çizilir ve içerik alt alta akar.
import { kaydirinca, simdi, degisken } from './kare';
type V3 = [number, number, number];

function tower(cv: HTMLCanvasElement, stage: HTMLElement | null) {
  const ctx = cv.getContext('2d')!;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const W = '#eaf2fb', ACC = '#5fe0d3', NUM = '#ffa877', DIM = '#7f9bb8', STEEL = '#b9d3ee', LIT = '#ffd166';
  // yapı: 4 × 3 aks, 16 kat; çekirdek ortada
  const BX = 4, BY = 3, NF = 16, FH = 0.5, CX = BX / 2, CY = BY / 2;
  const MAST: [number, number] = [BX + 1.3, CY + 0.2];
  const F0 = 0.8, FD = 0.42;
  const DONE = F0 + NF * FD + 1.2;
  let w = 0, h = 0, dpr = 1, s = 30, cx = 0, cy = 0, s0 = 30, s1 = 40, cx0 = 0, cx1 = 0, cy0 = 0, cy1 = 0;
  let yaw = -0.55, t0 = performance.now(), raf = 0, visible = true, mX = 0, bk = 0;
  // dar ekranda yapı yalnızca başlık ile panel arasındaki boş alana (stage) çizilir; kamera yapı yükseldikçe geri çekilir
  let wide = true, st = { x: 0, y: 0, w: 0, h: 0 }, fit = false;
  const size = () => {
    const r = cv.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    cv.width = w * dpr; cv.height = h * dpr;
    wide = w > 900;
    const sr = stage?.getBoundingClientRect();
    fit = !wide && !!sr && sr.height > 40;
    if (sr) st = { x: sr.left - r.left, y: sr.top - r.top, w: sr.width, h: sr.height };
    if (wide) { s0 = Math.min(h / 12, w * 0.032); s1 = Math.min(h / 10.5, w * 0.037); const rtl = document.documentElement.dir === 'rtl'; cx0 = w * (rtl ? 0.28 : 0.72); cx1 = w * (rtl ? 0.3 : 0.7); cy0 = h * 0.86; cy1 = h * 0.9; }
    else { s0 = s1 = Math.min(w / 11, h / 23); cx0 = cx1 = w * 0.47; cy0 = cy1 = h * 0.6; }
    s = s0; cx = cx0; cy = cy0;
  };
  const P = ([x, y, z]: V3): [number, number] => {
    const X = x - CX, Y = y - CY, c = Math.cos(yaw), sn = Math.sin(yaw);
    return [cx + (X * c - Y * sn) * s, cy + ((X * sn + Y * c) * 0.5 - z) * s];
  };
  const line = (a: V3, b: V3, col: string, lw = 1, al = 1) => {
    if (al <= 0.003) return;
    const [x1, y1] = P(a), [x2, y2] = P(b);
    ctx.globalAlpha = Math.min(1, al); ctx.strokeStyle = col; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  };
  const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const grow = (a: V3, b: V3, k: number, col: string, lw = 1, al = 1) => { if (k > 0) line(a, lerp3(a, b, Math.min(1, k)), col, lw, al); };
  const poly = (pts: V3[], fill: string, al: number) => {
    if (al <= 0.003) return;
    ctx.globalAlpha = al; ctx.fillStyle = fill; ctx.beginPath();
    pts.forEach((p, i) => { const [x, y] = P(p); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
    ctx.closePath(); ctx.fill();
  };
  const dot = (p: V3, r: number, col: string, al = 1) => {
    if (al <= 0.003) return;
    const [x, y] = P(p); ctx.globalAlpha = Math.min(1, al); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
  };
  const text = (str: string, x: number, y: number, col = DIM, al = 1, align: CanvasTextAlign = 'left') => {
    ctx.globalAlpha = al; ctx.fillStyle = col; ctx.font = `500 ${Math.max(10, Math.min(12.5, s * 0.36))}px "JetBrains Mono", monospace`;
    ctx.direction = 'ltr'; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(str, x, y);
  };
  const cl = (k: number) => Math.min(1, Math.max(0, k));
  const ease = (k: number) => 1 - Math.pow(1 - cl(k), 3);
  const io3 = (k: number) => { k = cl(k); return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
  // pencere ışıkları: her kat ve cephe gözü için sabit rastgele sıra
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const lights = Array.from({ length: NF }, () => Array.from({ length: BX + BY }, () => rnd()));

  // projeksiyonun s = 1, merkez 0 iken kapladığı alan: parsel, yapı, vinç gövdesi ve bomun salınım aralığı
  const bbox = (topv: number, mhv: number) => {
    const sv = s, xv = cx, yv = cy; s = 1; cx = 0; cy = 0;
    const [mx, my] = MAST;
    const pts: V3[] = [[-1.6, -1.4, 0], [BX + 2.6, -1.4, 0], [BX + 2.6, BY + 1.4, 0], [-1.6, BY + 1.4, 0], [0, 0, topv], [BX, 0, topv], [BX, BY, topv], [0, BY, topv], [mx, my, mhv + 1.1], [BX + 2.4, -0.5, topv], [-2.6, BY, topv]];
    for (const a of [2.45, 2.8, 3.15]) { pts.push([mx + Math.cos(a) * 6, my + Math.sin(a) * 6, mhv + 0.25], [mx - Math.cos(a) * 2, my - Math.sin(a) * 2, mhv + 0.25]); }
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const q of pts) { const [x, y] = P(q); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    s = sv; cx = xv; cy = yv;
    return { x0, x1, y0, y1 };
  };
  let fs = 0, fx = 0, fy = 0, topS = 0;

  function frame(now: number) {
    const hz = (cv as any).hz || 0;
    if (!fit) { const k = io3(hz / 0.7); s = s0 + (s1 - s0) * k; cx = cx0 + (cx1 - cx0) * k; cy = cy0 + (cy1 - cy0) * k; }
    // kurulum: açılışta ilk dört kat kendiliğinden, sonrası kaydırmayla (yumuşatılarak)
    const auto = ease((now - t0) / 2400) * 0.3;
    const want = reduce ? 1 : Math.max(auto, Math.min(1, 0.3 + hz * 0.82));
    bk += (want - bk) * (reduce ? 1 : 0.09);
    const T = F0 * 0.6 + bk * (DONE - F0 * 0.6);
    const lit = cl((hz - 0.82) / 0.16);
    if (fit) {
      // kamera: mevcut kat yüksekliğine göre çerçevele (en az 7 kat), alt kenar stage'in altına oturur
      const fl = Math.max(7, Math.min(NF, (T - F0) / FD + 1));
      topS = fl * FH;
      const b = bbox(topS, topS + 1.6);
      const ts = Math.min((st.w * 0.96) / (b.x1 - b.x0), (st.h * 0.94) / (b.y1 - b.y0));
      const tx = st.x + st.w / 2 - ts * (b.x0 + b.x1) / 2, ty = st.y + st.h - ts * b.y1;
      if (!fs) { fs = ts; fx = tx; fy = ty; }
      const q = reduce ? 1 : 0.08;
      fs += (ts - fs) * q; fx += (tx - fx) * q; fy += (ty - fy) * q;
      s = fs; cx = fx; cy = fy;
    }
    const fade = 1;
    yaw += ((-0.55 + mX + Math.sin(now / 9000) * 0.06) - yaw) * 0.04;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = 'round';

    // zemin: parsel sınırı, aks çizgileri, ölçü
    const site: V3[] = [[-1.6, -1.4, 0], [BX + 2.6, -1.4, 0], [BX + 2.6, BY + 1.4, 0], [-1.6, BY + 1.4, 0]];
    ctx.setLineDash([4, 5]);
    site.forEach((p, i) => line(p, site[(i + 1) % 4], DIM, 1, 0.45 * fade));
    ctx.setLineDash([]);
    for (let i = 0; i <= BX; i++) line([i, -0.9, 0], [i, BY + 0.9, 0], DIM, 0.6, 0.22 * fade);
    for (let j = 0; j <= BY; j++) line([-0.9, j, 0], [BX + 0.9, j, 0], DIM, 0.6, 0.22 * fade);
    // temel plağı
    const fk = ease(T / F0);
    poly([[-0.15, -0.15, 0], [BX + 0.15, -0.15, 0], [BX + 0.15, BY + 0.15, 0], [-0.15, BY + 0.15, 0]], '#1d4a74', 0.55 * fk * fade);
    for (const [a, b] of [[[-0.15, -0.15, 0], [BX + 0.15, -0.15, 0]], [[BX + 0.15, -0.15, 0], [BX + 0.15, BY + 0.15, 0]], [[BX + 0.15, BY + 0.15, 0], [-0.15, BY + 0.15, 0]], [[-0.15, BY + 0.15, 0], [-0.15, -0.15, 0]]] as [V3, V3][]) grow(a, b, fk * 1.2, ACC, 1.2, 0.8 * fade);

    // katlar: kolonlar yükselir, döşeme kenarları çizilir, cephe gözleri iki kat geriden gelir
    let top = 0;
    for (let f = 0; f < NF; f++) {
      const ts = F0 + f * FD, colK = ease((T - ts) / (FD * 0.7)), slabK = ease((T - ts - FD * 0.45) / (FD * 0.9));
      if (colK <= 0) break;
      const z0 = f * FH, z1 = z0 + FH;
      // kolonlar (dış akslar)
      for (let i = 0; i <= BX; i++) for (const j of [0, BY]) grow([i, j, z0], [i, j, z1], colK, STEEL, 1, 0.75 * fade);
      for (const i of [0, BX]) for (let j = 1; j < BY; j++) grow([i, j, z0], [i, j, z1], colK, STEEL, 1, 0.6 * fade);
      if (slabK > 0) {
        top = z1;
        const e: V3[] = [[0, 0, z1], [BX, 0, z1], [BX, BY, z1], [0, BY, z1]];
        poly(e, '#2a5d8f', 0.16 * slabK * fade);
        e.forEach((p, i) => grow(p, e[(i + 1) % 4], slabK, f === NF - 1 ? ACC : W, f === NF - 1 ? 1.6 : 1.1, 0.85 * fade));
      }
      // cephe: camlar ve ışıklar (iki kat gecikmeli)
      const gk = ease((T - ts - FD * 2.2) / 0.6);
      if (gk > 0) {
        poly([[0, 0, z0], [BX, 0, z0], [BX, 0, z1], [0, 0, z1]], '#5fe0d3', 0.05 * gk * fade);
        poly([[BX, 0, z0], [BX, BY, z0], [BX, BY, z1], [BX, 0, z1]], '#8fb6ff', 0.06 * gk * fade);
        for (let i = 0; i < BX; i++) line([i + 0.5, 0, z0 + 0.06], [i + 0.5, 0, z1 - 0.06], ACC, 0.6, 0.35 * gk * fade);
        for (let j = 0; j < BY; j++) line([BX, j + 0.5, z0 + 0.06], [BX, j + 0.5, z1 - 0.06], ACC, 0.6, 0.3 * gk * fade);
        // ışıklar: kaydırmanın sonunda pencereler tek tek yanar
        for (let i = 0; i < BX + BY; i++) {
          const lk = reduce ? 1 : cl((lit - lights[f][i] * 0.8) / 0.2);
          if (lk <= 0 || lights[f][(i + 3) % (BX + BY)] < 0.3) continue;
          const pts: V3[] = i < BX
            ? [[i + 0.12, 0, z0 + 0.1], [i + 0.88, 0, z0 + 0.1], [i + 0.88, 0, z1 - 0.12], [i + 0.12, 0, z1 - 0.12]]
            : [[BX, i - BX + 0.12, z0 + 0.1], [BX, i - BX + 0.88, z0 + 0.1], [BX, i - BX + 0.88, z1 - 0.12], [BX, i - BX + 0.12, z1 - 0.12]];
          poly(pts, LIT, (i < BX ? 0.5 : 0.36) * lk * fade);
        }
      }
    }
    // çekirdek (asansör kuyusu) bir kat önden gider
    const coreH = Math.min(NF * FH + 0.4, top + FH * 1.2);
    if (top > 0) for (const [x, y] of [[1.4, 1], [2.6, 1], [2.6, 2], [1.4, 2]]) line([x, y, 0], [x, y, coreH], NUM, 1, 0.5 * fade);
    if (top > 0) { const c: V3[] = [[1.4, 1, coreH], [2.6, 1, coreH], [2.6, 2, coreH], [1.4, 2, coreH]]; c.forEach((p, i) => line(p, c[(i + 1) % 4], NUM, 1, 0.55 * fade)); }

    // kule vinç: gövde yapıyla birlikte yükselir, bom yavaşça döner, kanca yük taşır
    const craneK = ease((T - 0.3) / 1);
    if (craneK > 0) {
      const mh = Math.max(top, FH * 3) + 1.6;
      const [mx, my] = MAST;
      const mA = 0.9 * craneK * fade;
      for (const [dx, dy] of [[-0.14, -0.14], [0.14, -0.14], [0.14, 0.14], [-0.14, 0.14]]) grow([mx + dx, my + dy, 0], [mx + dx, my + dy, mh], craneK, NUM, 1.2, mA);
      for (let z = 0, f = 0; z < mh - 0.3; z += 0.3, f ^= 1) line([mx - 0.14, my + (f ? 0.14 : -0.14), z], [mx - 0.14, my + (f ? -0.14 : 0.14), z + 0.3], NUM, 0.5, mA * 0.45);
      const done = T >= DONE - 0.3;
      const tt = now / 1000;
      const ang = 2.8 + Math.sin(tt * 0.45) * (done ? 0.1 : 0.3);
      const dx = Math.cos(ang), dy = Math.sin(ang);
      const tip: V3 = [mx + dx * 6, my + dy * 6, mh + 0.25], tail: V3 = [mx - dx * 2, my - dy * 2, mh + 0.25], cap: V3 = [mx, my, mh + 1.1];
      line([mx, my, mh + 0.25], tip, NUM, 1.6, mA); line([mx, my, mh + 0.25], tail, NUM, 1.6, mA);
      line(cap, tip, NUM, 0.7, mA * 0.6); line(cap, tail, NUM, 0.7, mA * 0.6); line([mx, my, mh], cap, NUM, 1.2, mA);
      // karşı ağırlık
      const cw = lerp3([mx, my, mh + 0.25], tail, 0.85);
      line([cw[0], cw[1], cw[2] - 0.2], [cw[0], cw[1], cw[2] + 0.1], NUM, 5, mA * 0.8);
      // araba + halat + yük
      const r = 2.8 + Math.sin(tt * 0.8) * (done ? 0.6 : 1.8);
      const tr: V3 = [mx + dx * r, my + dy * r, mh + 0.25];
      const hookZ = Math.max(top + 0.3, mh - 0.5 - (0.5 + 0.5 * Math.sin(tt * 1.2)) * Math.max(0.2, mh - top - 0.6));
      line(tr, [tr[0], tr[1], hookZ], W, 0.7, mA * 0.8);
      dot(tr, 2.2, W, mA);
      if (!done) {
        const b: V3 = [tr[0] - 0.22, tr[1] - 0.12, hookZ - 0.28];
        poly([[b[0], b[1], b[2]], [b[0] + 0.44, b[1], b[2]], [b[0] + 0.44, b[1], b[2] + 0.22], [b[0], b[1], b[2] + 0.22]], NUM, 0.75 * mA);
      }
      // uç ışığı
      dot(tip, 2.4, '#ff6b6b', mA * (Math.sin(now / 260) > 0 ? 1 : 0.25));
      // kot etiketi
      const fl = Math.round(top / FH);
      if (fl > 0) {
        // etiket yapının solunda: vinç gövdesi ve bomla çakışmaz
        const c = ([[0, 0, top], [0, BY, top], [BX, 0, top], [BX, BY, top]] as V3[]).map(P).sort((a, b) => a[0] - b[0])[0];
        ctx.setLineDash([2, 4]); ctx.globalAlpha = 0.6 * fade; ctx.strokeStyle = DIM; ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.moveTo(c[0] - 4, c[1]); ctx.lineTo(c[0] - 22, c[1]); ctx.stroke(); ctx.setLineDash([]);
        text(fit ? `+${(fl * 3.2).toFixed(1)} m` : `+${(fl * 3.2).toFixed(1)} m  ·  ${String(fl).padStart(2, '0')}/${NF}`, c[0] - 26, c[1], DIM, 0.9 * fade, 'right');
      }
    }
    ctx.globalAlpha = 1;
    if (visible && !reduce) raf = requestAnimationFrame(frame);
  }
  void DIM; const onMove = (e: PointerEvent) => { mX = (e.clientX / innerWidth - 0.5) * 0.18; };
  const ro = new ResizeObserver(() => { size(); if (reduce) frame(performance.now()); });
  ro.observe(cv); if (stage) ro.observe(stage);
  const ob = new IntersectionObserver(([e]) => { visible = e.isIntersecting; cancelAnimationFrame(raf); if (visible) raf = requestAnimationFrame(frame); });
  ob.observe(cv);
  addEventListener('pointermove', onMove, { passive: true });
  size(); frame(performance.now());
  return () => { cancelAnimationFrame(raf); ro.disconnect(); ob.disconnect(); removeEventListener('pointermove', onMove); };
}

// Sabitli kahraman: kaydırma ilerlemesi --lp (0 → 1) ve etkin aşama data-ph (0: giriş, 1–3: Hesapla, Öğren, Uygula)
function heroPin(hx: HTMLElement) {
  const cv = hx.querySelector<HTMLCanvasElement>('canvas');
  const stick = hx.querySelector<HTMLElement>('.lx-stick');
  const panes = [...hx.querySelectorAll<HTMLElement>('.lx-pane')];
  const pinned = () => !!stick && getComputedStyle(stick).position === 'sticky';
  let ph = -1;
  // --lp ve imleç konumu yalnız kullanan öğelere yazılır: bütün kahramanın stili her karede yenilenmez
  const lpEls = [...hx.querySelectorAll<HTMLElement>('.lx-a1, .lx-a2, .lx-cue')];
  const spot = hx.querySelector<HTMLElement>('.lx-spot');
  const hud = [...hx.querySelectorAll<HTMLElement>('.lx-hud li')].map((li) => ({ li, u: li.querySelector<HTMLElement>('u')! }));
  const setPh = (n: number) => {
    if (n === ph) return;
    ph = n; hx.dataset.ph = String(n);
    panes.forEach((el, i) => { const on = i === n; el.toggleAttribute('inert', !on); el.querySelectorAll('a').forEach((a) => a.removeAttribute('tabindex')); });
  };
  const f = () => {
    if (!pinned()) return () => { lpEls.forEach((el) => degisken(el, '--lp', '1')); if (cv) (cv as any).hz = 1; hx.dataset.ph = 'all'; panes.forEach((el) => el.removeAttribute('inert')); };
    const r = hx.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    return () => {
    lpEls.forEach((el) => degisken(el, '--lp', p.toFixed(4)));
    if (cv) (cv as any).hz = p;
    document.documentElement.classList.toggle('in-lx', r.bottom > innerHeight + 2);
    setPh(p < 0.1 ? 0 : p < 0.4 ? 1 : p < 0.7 ? 2 : 3);
    hud.forEach(({ li, u }, i) => {
      const k = Math.min(1, Math.max(0, (p - 0.1 - i * 0.3) / 0.3));
      const t = `scaleX(${k.toFixed(3)})`;
      if (u.style.transform !== t) u.style.transform = t;
      li.classList.toggle('on', ph === i + 1);
    });
    };
  };
  const mv = (e: PointerEvent) => { const r = hx.getBoundingClientRect(); spot?.style.setProperty('--mx', `${e.clientX - r.left}px`); spot?.style.setProperty('--my', `${e.clientY - r.top}px`); };
  simdi(f);
  const off = kaydirinca(f);
  hx.addEventListener('pointermove', mv, { passive: true });
  return () => { off(); hx.removeEventListener('pointermove', mv); document.documentElement.classList.remove('in-lx'); };
}

// Araç vitrini: masaüstünde bölüm sabitlenir, kartlar dikey kaydırmayla yana akar
function toolTrack(sec: HTMLElement) {
  const track = sec.querySelector<HTMLElement>('.lt-track');
  const cizgi = sec.querySelector<HTMLElement>('.lt-bar i');
  if (!track) return () => {};
  const f = () => {
    const wide = matchMedia('(min-width: 901px)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const over = Math.max(0, track.scrollWidth - track.clientWidth);
    if (!wide || !over) return () => { sec.style.removeProperty('--lt-h'); track.style.transform = ''; sec.classList.remove('pin'); };
    // İlk sabitlemede yükseklik değişir: önce yazılır, konum yeni yüksekliğe göre ölçülür
    if (!sec.classList.contains('pin')) sec.classList.add('pin');
    degisken(sec, '--lt-h', `${over}px`);
    const r = sec.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
    return () => {
      const t = `translate3d(${(document.documentElement.dir === 'rtl' ? 1 : -1) * p * over}px,0,0)`;
      if (track.style.transform !== t) track.style.transform = t;
      degisken(cizgi, '--ltp', p.toFixed(3));
    };
  };
  simdi(f);
  return kaydirinca(f);
}

export function landing(): () => void {
  const hx = document.querySelector<HTMLElement>('[data-lx]');
  if (!hx) return () => {};
  const out: (() => void)[] = [];
  const cv = hx.querySelector<HTMLCanvasElement>('#lx-cv');
  if (cv) out.push(tower(cv, hx.querySelector<HTMLElement>('.lx-stage')));
  out.push(heroPin(hx));
  const lt = document.querySelector<HTMLElement>('[data-lt]');
  if (lt) out.push(toolTrack(lt));
  return () => out.forEach((c) => c());
}
