// Ana sayfa kahraman alanı: sıfırdan kurulan ve devreye giren otomatik depo (ASRS), pafta çizimi.
// Döngü: zemin + ray → dikmeler → kirişler → stacker crane → konveyörler → çalışma → sönüp baştan.
type V3 = [number, number, number];

export function hero(cv: HTMLCanvasElement) {
  const ctx = cv.getContext('2d')!;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const en = document.documentElement.lang !== 'tr';
  const W = '#eaf2fb', ACC = '#5fe0d3', NUM = '#ffa877', DIM = '#7f9bb8';

  // geometri (birim: ~1,35 m göz aralığı)
  const BAYS = 8, LV = 6, LH = 0.55, RD = 0.55, AW = 0.62;
  const rows: [number, number][] = [[0, RD], [RD + AW, RD * 3 + AW], [RD * 3 + AW * 2, RD * 4 + AW * 2]]; // raf blokları (y0, y1)
  const aisles = [RD + AW / 2, RD * 3 + AW * 1.5]; // koridor ekseni
  const DEPTH = RD * 4 + AW * 2, CX = (BAYS - 3) / 2, CY = DEPTH / 2, CONV = -3;
  const TOP = LV * LH + 0.15;
  const CYCLE = 30; // sn

  let w = 0, h = 0, dpr = 1, s = 40, cx = 0, cy = 0;
  let yaw = -0.92, tYaw = -0.92, mY = 0, t0 = performance.now(), raf = 0, visible = true;

  // Yerleşim: "center" (ana sayfa lansman sahnesi) ya da eski sağa yaslı pafta. Merkez modda sabitli
  // sahnede kaydırma ilerlemesi (cv.hz, site.ts) depoyu metnin altından ekran ortasına büyüterek taşır.
  const center = cv.dataset.mode === 'center';
  let s0 = 40, s1 = 60, cy0 = 0, cy1 = 0, pin = false;
  const size = () => {
    const r = cv.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    cv.width = w * dpr; cv.height = h * dpr;
    bl.forEach((b, i) => { b.width = Math.max(1, Math.round(cv.width / (2 << i))); b.height = Math.max(1, Math.round(cv.height / (2 << i))); });
    const wide = w > 900;
    if (center) {
      pin = h > innerHeight * 0.9 && w > 760;
      if (pin) {
        const copy = cv.parentElement?.querySelector('.hx-copy');
        const top0 = copy ? copy.getBoundingClientRect().bottom - r.top + 28 : h * 0.55;
        s0 = Math.max(28, Math.min((h - 28 - top0) / 9.1, w * 0.04));
        cy0 = h - 28 - 2.8 * s0;
        s1 = Math.min(h * 0.072, w * 0.046);
        cy1 = h * 0.53 + 1.72 * s1;
      } else { s0 = s1 = Math.min(w * 0.085, h / 10, 56); cy0 = cy1 = h - 2.8 * s0 - 34; }
      cx = w * 0.5; s = s0; cy = cy0;
      return;
    }
    s = Math.min(wide ? w * 0.043 : w * 0.074, (h - 190) / 8.6, 62);
    cx = wide ? w * 0.68 : w * 0.5;
    cy = wide ? h - Math.max(210, h * 0.28) : h - 215;
  };
  // ışıma: sahne yarım, çeyrek, sekizde bir boyuta küçültülüp üstüne "lighter" ile geri çizilir
  const bl = [0, 1, 2].map(() => document.createElement('canvas'));
  const bx = bl.map((b) => b.getContext('2d')!);
  const bloom = () => {
    bx[0].clearRect(0, 0, bl[0].width, bl[0].height); bx[0].drawImage(cv, 0, 0, bl[0].width, bl[0].height);
    for (let i = 1; i < bl.length; i++) { bx[i].clearRect(0, 0, bl[i].width, bl[i].height); bx[i].drawImage(bl[i - 1], 0, 0, bl[i].width, bl[i].height); }
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingEnabled = true;
    ctx.globalAlpha = 0.5; ctx.drawImage(bl[1], 0, 0, cv.width, cv.height);
    ctx.globalAlpha = 0.65; ctx.drawImage(bl[2], 0, 0, cv.width, cv.height);
    ctx.restore();
  };

  const P = ([x, y, z]: V3): [number, number] => {
    const X = x - CX, Y = y - CY, c = Math.cos(yaw), sn = Math.sin(yaw);
    return [cx + (X * c - Y * sn) * s, cy + ((X * sn + Y * c) * 0.52 - z) * s];
  };
  const line = (a: V3, b: V3, col: string, lw = 1, al = 1) => {
    if (al <= 0) return;
    const [x1, y1] = P(a), [x2, y2] = P(b);
    ctx.globalAlpha = al * G; ctx.strokeStyle = col; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  };
  const poly = (pts: V3[], fill: string, al: number) => {
    ctx.globalAlpha = al * G; ctx.fillStyle = fill; ctx.beginPath();
    pts.forEach((p, i) => { const [x, y] = P(p); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
    ctx.closePath(); ctx.fill();
  };
  // palet + yük: dolgu yüzleri ve kenar çizgileri
  const box = (x: number, y: number, z: number, dx: number, dy: number, dz: number, col: string, al = 1) => {
    const a: V3 = [x, y, z], b: V3 = [x + dx, y, z], c: V3 = [x + dx, y + dy, z], d: V3 = [x, y + dy, z];
    const up = (p: V3): V3 => [p[0], p[1], p[2] + dz];
    poly([up(a), up(b), up(c), up(d)], col, 0.32 * al);
    poly([a, b, up(b), up(a)], col, 0.18 * al);
    poly([b, c, up(c), up(b)], col, 0.12 * al);
    for (const [p, q] of [[a, b], [b, c], [up(a), up(b)], [up(b), up(c)], [up(c), up(d)], [up(d), up(a)], [a, up(a)], [b, up(b)], [c, up(c)]] as [V3, V3][]) line(p, q, col, 1, 0.85 * al);
  };
  const text = (str: string, x: number, y: number, col = DIM, align: CanvasTextAlign = 'left', al = 1) => {
    ctx.globalAlpha = al * G; ctx.fillStyle = col; ctx.font = `500 ${Math.max(11, Math.min(13, s * 0.24))}px "JetBrains Mono", monospace`;
    ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(str, x, y);
  };
  const cl = (k: number) => Math.min(1, Math.max(0, k));
  const ease = (k: number) => 1 - Math.pow(1 - cl(k), 3);
  const io3 = (k: number) => { k = cl(k); return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
  let G = 1;

  // görev listesi: her koridor için deterministik (göz, seviye, taraf) sırası
  const jobs = aisles.map((_, ai) => Array.from({ length: 40 }, (_, i) => {
    const r = Math.sin((i + 1) * 12.9898 + ai * 78.233) * 43758.5453;
    const f = r - Math.floor(r);
    return { bay: Math.floor(f * BAYS), lv: Math.floor((f * 97) % 1 * LV), side: (Math.floor(f * 1000) % 2) ? 1 : -1 };
  }));
  const RUN0 = 16, JOB = 3.2; // çalışma başlangıcı (sn) ve bir çevrim süresi

  const ds = cv.dataset;
  const phases: string[] = ds.phases ? JSON.parse(ds.phases) : en
    ? ['01 · floor slab & rails', '02 · rack uprights', '03 · beams & levels', '04 · stacker cranes', '05 · conveyors', '06 · commissioning · live']
    : ['01 · zemin ve raylar', '02 · raf dikmeleri', '03 · kirişler ve seviyeler', '04 · stacker crane', '05 · konveyörler', '06 · devreye alma · çalışıyor'];

  function frame(now: number) {
    if (document.documentElement.classList.contains('intro-go')) t0 = now; // perde kalkınca baştan başlar
    if (center) {
      const k = io3(((cv as any).hz || 0) / 0.6);
      s = s0 + (s1 - s0) * k; cy = cy0 + (cy1 - cy0) * k;
      // kaydırma kurulumu ileri sarar: depo, rakamlar gelirken tamamlanıp çalışmaya başlar (geri sarmaz)
      if (pin && !reduce && (cv as any).hz > 0.01) {
        const need = (RUN0 + 1) * io3((cv as any).hz / 0.75), cur = ((now - t0) / 1000) % CYCLE;
        if (need > cur && cur < RUN0 + 1) t0 = now - need * 1000;
      }
    }
    const T = reduce ? 26 : ((now - t0) / 1000) % CYCLE;
    yaw += (tYaw + mY - yaw) * 0.04;
    if (!reduce) tYaw = -0.92 + Math.sin((now - t0) / 1000 * 0.1) * 0.07;
    G = T < 0.6 ? T / 0.6 : T > CYCLE - 1.6 ? cl((CYCLE - T) / 1.6) : 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = 'round';

    // 01 zemin ızgarası + koridor rayları
    const gK = ease(T / 1.6);
    for (let i = -4; i <= BAYS + 1; i++) line([i, -0.6, 0], [i, -0.6 + (DEPTH + 1.2) * gK, 0], W, 1, 0.09);
    for (let j = 0; j <= 4; j++) { const y = -0.6 + j * (DEPTH + 1.2) / 4; line([-4, y, 0], [-4 + (BAYS + 5) * gK, y, 0], W, 1, 0.09); }
    const rK = ease((T - 1) / 2);
    for (const ay of aisles) {
      line([-0.6, ay, 0], [-0.6 + (BAYS + 1) * rK, ay, 0], ACC, 2, 0.8);
      if (T > 8) line([-0.6, ay, TOP + 0.08], [-0.6 + (BAYS + 1) * ease((T - 8) / 1.5), ay, TOP + 0.08], W, 1, 0.5);
    }

    // 02 dikmeler: göz göz yükselir
    for (let b = 0; b <= BAYS; b++) for (const [y0, y1] of rows) {
      const k = ease((T - 2.2 - b * 0.28) / 0.8);
      if (k <= 0) continue;
      for (const y of [y0, y1]) line([b, y, 0], [b, y, TOP * k], W, b === 0 || b === BAYS ? 1.5 : 1.1, 0.85);
      // çapraz bağ (yan çerçeve)
      if (k >= 1) for (let l = 0; l < LV; l += 2) line([b, y0, l * LH], [b, y1, (l + 1) * LH], W, 0.7, 0.3);
    }
    // 03 kirişler: seviye seviye
    for (let l = 1; l <= LV; l++) {
      const k = ease((T - 5.2 - l * 0.4) / 0.9);
      if (k <= 0) continue;
      for (const [y0, y1] of rows) for (const y of [y0, y1]) line([0, y, l * LH], [BAYS * k, y, l * LH], k < 1 ? NUM : ACC, 1.2, k < 1 ? 1 : 0.55);
    }

    // 05 konveyörler: koridor başına besleme + toplayıcı hat
    const cK = ease((T - 11.5) / 1.6);
    if (cK > 0) {
      for (const ay of aisles) {
        const x1 = CONV + (-0.7 - CONV) * cK;
        for (const dy of [-0.22, 0.22]) line([CONV, ay + dy, 0.28], [x1, ay + dy, 0.28], W, 1.2, 0.8);
        for (let x = CONV; x < x1; x += 0.25) line([x, ay - 0.22, 0], [x, ay - 0.22, 0.28], W, 0.6, 0.25);
      }
      const ys = aisles[0] - 0.5, ye = aisles[1] + 0.5;
      for (const dx of [-0.22, 0.22]) line([CONV + dx, ys, 0.28], [CONV + dx, ys + (ye - ys) * cK, 0.28], W, 1.2, 0.8);
      // makaralar: akış yönünde kayan çizgiler
      if (T > RUN0 - 1) {
        const off = ((now - t0) / 1000 * 1.2) % 0.2;
        for (const ay of aisles) for (let x = CONV + off; x < -0.7; x += 0.2) line([x, ay - 0.22, 0.28], [x, ay + 0.22, 0.28], ACC, 0.8, 0.35);
      }
    }

    // 06 çalışma: dolu hücreler, konveyörde paletler, crane çevrimleri
    const run = T - RUN0;
    aisles.forEach((ay, ai) => {
      const done = run > 0 ? Math.floor(run / JOB) : 0;
      for (let i = 0; i < done; i++) {
        const j = jobs[ai][i];
        const y = j.side < 0 ? ay - AW / 2 - RD + 0.05 : ay + AW / 2 + 0.05;
        box(j.bay + 0.15, y, j.lv * LH + 0.02, 0.7, RD - 0.1, LH * 0.62, W, 0.55);
      }
      // konveyörde bekleyen paletler
      if (run > -1) {
        const flow = ((run > 0 ? run : 0) % JOB) / JOB;
        for (let k = 0; k < 3; k++) {
          const x = -1.15 - k * 0.75 - (1 - io3(flow * 2)) * 0.75 * (run > 0 ? 1 : 0);
          if (x > CONV - 0.1) box(x - 0.3, ay - 0.2, 0.28, 0.6, 0.4, 0.34, NUM, k === 0 ? 1 : 0.7);
        }
      }

      // stacker crane: 04'te yukarıdan iner, 06'da çevrim yapar
      const dropK = ease((T - 9.6 - ai * 0.5) / 1.4);
      if (dropK <= 0) return;
      let x = -0.55, z = 0.3, fork = 0, carry = false, side = 1, lvlZ = 0.3;
      if (run > 0) {
        const j = jobs[ai][Math.floor(run / JOB) % jobs[ai].length];
        const p = (run % JOB) / JOB, tx = j.bay + 0.5, tz = j.lv * LH + 0.05;
        side = j.side; lvlZ = tz;
        if (p < 0.12) { carry = p > 0.06; }
        else if (p < 0.45) { const k = io3((p - 0.12) / 0.33); x = -0.55 + (tx + 0.55) * k; z = 0.3 + (tz - 0.3) * k; carry = true; }
        else if (p < 0.6) { x = tx; z = tz; fork = Math.sin(((p - 0.45) / 0.15) * Math.PI); carry = p < 0.52; }
        else if (p < 0.93) { const k = io3((p - 0.6) / 0.33); x = tx + (-0.55 - tx) * k; z = tz + (0.3 - tz) * k; }
      }
      const zOff = (1 - dropK) * 3;
      const m0: V3 = [x - 0.18, ay, zOff], m1: V3 = [x + 0.18, ay, zOff];
      const col = run > 0 ? ACC : NUM;
      // direk, üst kılavuz, alt şasi
      line(m0, [m0[0], ay, TOP + zOff], col, 2, 0.95); line(m1, [m1[0], ay, TOP + zOff], col, 2, 0.95);
      line([x - 0.3, ay, zOff + 0.05], [x + 0.3, ay, zOff + 0.05], col, 3, 0.9);
      line([x - 0.25, ay, TOP + zOff], [x + 0.25, ay, TOP + zOff], col, 2, 0.9);
      for (let zz = 0.4; zz < TOP - 0.2; zz += 0.5) line([x - 0.18, ay, zz + zOff], [x + 0.18, ay, zz + 0.5 + zOff], col, 0.7, 0.35);
      // kaldırma arabası + çatal
      const cz = z + zOff;
      line([x - 0.3, ay, cz], [x + 0.3, ay, cz], NUM, 2.4, 1);
      const fy = ay + side * fork * (AW / 2 + RD * 0.6);
      line([x - 0.2, ay, cz], [x - 0.2, fy, cz], NUM, 1.4, 1); line([x + 0.2, ay, cz], [x + 0.2, fy, cz], NUM, 1.4, 1);
      if (carry) box(x - 0.3, fy - 0.2, cz + 0.02, 0.6, 0.4, 0.34, NUM, 1);
      // seviye göstergesi
      if (run > 0 && fork > 0.2) { const [px, py] = P([x, ay, lvlZ + LH * 0.8]); ctx.globalAlpha = G * fork; ctx.fillStyle = NUM; ctx.beginPath(); ctx.arc(px, py, 3, 0, 7); ctx.fill(); }
    });

    // durum etiketi ve sayaç
    const ph = T < 2.2 ? 0 : T < 5.4 ? 1 : T < 9.6 ? 2 : T < 11.5 ? 3 : T < RUN0 ? 4 : 5;
    const [lx, ly0] = P([BAYS, 0, TOP]);
    const wide = w > 900;
    let tx = wide ? Math.min(lx + 20, w - 16) : w - 20, ly = wide ? Math.max(90, ly0 - 64) : h - 132, la = 1;
    if (center) { tx = w - Math.max(20, w * 0.05); ly = pin ? h - 62 : h - 26; la = pin ? cl(1 - ((cv as any).hz || 0) * 5) : 1; }
    text(phases[ph], tx, ly, ph === 5 ? ACC : NUM, 'right', la);
    if (run > 0 && wide && la > 0 && (!center || pin)) {
      const n = aisles.length * Math.floor(run / JOB);
      text(ds.stock ? ds.stock.replace('{n}', String(n)).replace('{m}', String(LV * BAYS * 6)) : en ? `${n} pallets stored · ${LV * BAYS * 6} slots` : `${n} palet stoklandı · ${LV * BAYS * 6} göz`, tx, ly + 20, DIM, 'right', la);
    }
    // ölçü: raf yüksekliği
    const v1 = P([-0.4, -0.35, 0]), v2 = P([-0.4, -0.35, TOP]);
    if (T > 3) {
      ctx.globalAlpha = G * 0.8; ctx.strokeStyle = DIM; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(v1[0], v1[1]); ctx.lineTo(v2[0], v2[1]); ctx.moveTo(v2[0] - 5, v2[1]); ctx.lineTo(v2[0] + 5, v2[1]); ctx.stroke();
      text(`+${(Math.min(1, (T - 3) / 3) * 24).toFixed(1)} m`, v2[0] - 8, v2[1] - 12, DIM, 'right');
    }
    ctx.globalAlpha = 1;
    if (center) bloom();
    if (visible && !reduce) raf = requestAnimationFrame(frame);
  }

  const onMove = (e: PointerEvent) => { mY = (e.clientX / innerWidth - 0.5) * 0.3; };
  const ro = new ResizeObserver(() => { size(); if (reduce) frame(performance.now()); });
  ro.observe(cv);
  const ob = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    cancelAnimationFrame(raf);
    if (visible) raf = requestAnimationFrame(frame);
  });
  ob.observe(cv);
  addEventListener('pointermove', onMove, { passive: true });
  size(); frame(performance.now());
  return () => { cancelAnimationFrame(raf); ro.disconnect(); ob.disconnect(); removeEventListener('pointermove', onMove); };
}
