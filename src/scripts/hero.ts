// Ana sayfa kahraman alanı: sıfırdan kurulan ve devreye giren otomatik depo (ASRS), pafta çizimi.
// İmalat sırası: zemin → çelik dikmeler → kirişler → raf ayırıcılar (çerçeve çaprazları, palet destekleri)
// → raylar → stacker crane'ler → çatı → elektrik (kablo tavası, aydınlatma, pano) → konveyörler → çalışma.
// Döngü: çalışma bittikten sonra kurulum hızla geri sarılır ve aynı noktadan yeniden başlar (kesintisiz).
type V3 = [number, number, number];

export function hero(cv: HTMLCanvasElement) {
  const ctx = cv.getContext('2d')!;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const W = '#eaf2fb', ACC = '#5fe0d3', NUM = '#ffa877', DIM = '#7f9bb8', STEEL = '#b9d3ee', ELEC = '#ffd166';
  const BOXC = ['#ff9a5c', '#5fe0d3', '#8fb6ff', '#ffd166', '#c792ea', '#7ee081', '#ff7aa2'];

  // geometri (birim: ~1,35 m göz aralığı)
  const BAYS = 8, LV = 6, LH = 0.55, RD = 0.55, AW = 0.62;
  const rows: [number, number][] = [[0, RD], [RD + AW, RD * 3 + AW], [RD * 3 + AW * 2, RD * 4 + AW * 2]]; // raf blokları (y0, y1)
  const aisles = [RD + AW / 2, RD * 3 + AW * 1.5]; // koridor ekseni
  const DEPTH = RD * 4 + AW * 2, CX = (BAYS - 3) / 2, CY = DEPTH / 2, CONV = -3.1;
  const TOP = LV * LH + 0.15, RH = TOP + 0.5, RX0 = -1, RX1 = BAYS + 0.35, RY0 = -0.45, RY1 = DEPTH + 0.45;
  // zaman çizelgesi (sn)
  const UP = 0.5, BEAM = 3.3, DIV = 6.1, RAIL = 8.3, BOT = 9.7, ROOF = 11.6, ELE = 14.2, CONVT = 16.2, RUN0 = 18.6;
  const CYCLE = 50, REW = 3.4, JOB = 2.1;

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
    if (w < 2 || h < 2) return; // düzen oturmadı: ölçü gelince ResizeObserver yeniden çağırır
    cv.width = w * dpr; cv.height = h * dpr;
    bl.forEach((b, i) => { b.width = Math.max(1, Math.round(cv.width / (2 << i))); b.height = Math.max(1, Math.round(cv.height / (2 << i))); });
    const wide = w > 900;
    if (center) {
      pin = h > innerHeight * 0.9 && w > 760;
      if (pin) {
        const copy = cv.parentElement?.querySelector('.hx-copy');
        const top0 = copy ? copy.getBoundingClientRect().bottom - r.top + 28 : h * 0.55;
        s0 = Math.max(28, Math.min((h - 28 - top0) / 9.6, w * 0.04));
        cy0 = h - 28 - 2.8 * s0;
        s1 = Math.min(h * 0.068, w * 0.044);
        cy1 = h * 0.55 + 1.72 * s1;
      } else { s0 = s1 = Math.max(4, Math.min(w * 0.075, h / 11.5, 54)); cy0 = cy1 = h - 2.6 * s0 - 26; }
      cx = w * 0.5; s = s0; cy = cy0;
      return;
    }
    s = Math.max(6, Math.min(wide ? w * 0.043 : w * 0.074, (h - 190) / 8.6, 62));
    cx = wide ? w * 0.68 : w * 0.5;
    cy = wide ? h - Math.max(210, h * 0.28) : h - 215;
  };
  // ışıma: sahne yarım, çeyrek, sekizde bir boyuta küçültülüp üstüne "lighter" ile geri çizilir
  const bl = [0, 1, 2].map(() => document.createElement('canvas'));
  const bx = bl.map((b) => b.getContext('2d')!);
  const bloom = () => {
    if (cv.width < 1 || cv.height < 1) return;
    bx[0].clearRect(0, 0, bl[0].width, bl[0].height); bx[0].drawImage(cv, 0, 0, bl[0].width, bl[0].height);
    for (let i = 1; i < bl.length; i++) { bx[i].clearRect(0, 0, bl[i].width, bl[i].height); bx[i].drawImage(bl[i - 1], 0, 0, bl[i].width, bl[i].height); }
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingEnabled = true;
    ctx.globalAlpha = 0.32; ctx.drawImage(bl[1], 0, 0, cv.width, cv.height);
    ctx.globalAlpha = 0.5; ctx.drawImage(bl[2], 0, 0, cv.width, cv.height);
    ctx.restore();
  };

  const P = ([x, y, z]: V3): [number, number] => {
    const X = x - CX, Y = y - CY, c = Math.cos(yaw), sn = Math.sin(yaw);
    return [cx + (X * c - Y * sn) * s, cy + ((X * sn + Y * c) * 0.52 - z) * s];
  };
  const line = (a: V3, b: V3, col: string, lw = 1, al = 1) => {
    if (al <= 0.003) return;
    const [x1, y1] = P(a), [x2, y2] = P(b);
    ctx.globalAlpha = Math.min(1, al); ctx.strokeStyle = col; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  };
  const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const grow = (a: V3, b: V3, k: number, col: string, lw = 1, al = 1) => { if (k > 0) line(a, lerp3(a, b, k), col, lw, al); };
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
  // palet + yük: renkli dolgu yüzleri, kenar çizgileri ve altta ahşap palet
  const box = (x: number, y: number, z: number, dx: number, dy: number, dz: number, col: string, al = 1) => {
    if (al <= 0.003) return;
    const pz = 0.07;
    // palet
    line([x, y, z], [x + dx, y, z], '#d9b98c', 1, 0.7 * al); line([x, y + dy, z], [x + dx, y + dy, z], '#d9b98c', 1, 0.5 * al);
    line([x, y, z + pz], [x + dx, y, z + pz], '#d9b98c', 1, 0.7 * al);
    z += pz;
    const a: V3 = [x, y, z], b: V3 = [x + dx, y, z], c: V3 = [x + dx, y + dy, z], d: V3 = [x, y + dy, z];
    const up = (p: V3): V3 => [p[0], p[1], p[2] + dz];
    poly([up(a), up(b), up(c), up(d)], shade(col, 1), 0.9 * al);
    poly([a, b, up(b), up(a)], shade(col, 0.62), 0.92 * al);
    poly([b, c, up(c), up(b)], shade(col, 0.42), 0.92 * al);
    for (const [p, q] of [[up(a), up(b)], [up(b), up(c)], [up(c), up(d)], [up(d), up(a)], [b, up(b)]] as [V3, V3][]) line(p, q, shade(col, 1.15), 0.8, 0.8 * al);
    // bant / etiket
    line([x + dx * 0.5, y, z + dz], [x + dx * 0.5, y + dy, z + dz], '#ffffff', 0.8, 0.35 * al);
  };
  const shc: Record<string, string> = {};
  const shade = (hex: string, f: number) => shc[hex + f] ||= `rgb(${[1, 3, 5].map((i) => Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * f))).join(',')})`;
  const text = (str: string, x: number, y: number, col = DIM, align: CanvasTextAlign = 'left', al = 1) => {
    ctx.globalAlpha = al; ctx.fillStyle = col; ctx.font = `500 ${Math.max(11, Math.min(13, s * 0.24))}px "JetBrains Mono", monospace`;
    ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(str, x, y);
  };
  const cl = (k: number) => Math.min(1, Math.max(0, k));
  const ease = (k: number) => 1 - Math.pow(1 - cl(k), 3);
  const io3 = (k: number) => { k = cl(k); return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };

  // Görevler: her koridorun 2 taraf × 8 göz × 6 seviye gözü karıştırılmış sırayla dolar (aynı göze iki palet konmaz)
  const rnd = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const jobs = aisles.map((_, ai) => {
    const r = rnd(7 + ai * 131);
    const all: { bay: number; lv: number; side: number; col: string; hz: number }[] = [];
    for (let bay = 0; bay < BAYS; bay++) for (let lv = 0; lv < LV; lv++) for (const side of [-1, 1]) all.push({ bay, lv, side, col: '', hz: 0 });
    for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
    all.forEach((j) => { j.col = BOXC[Math.floor(r() * BOXC.length)]; j.hz = 0.42 + r() * 0.3; });
    return all;
  });

  function frame(now: number) {
    if (w < 2 || h < 2) { if (visible && !reduce) raf = requestAnimationFrame(frame); return; }
    if (center) {
      const k = io3(((cv as any).hz || 0) / 0.6);
      s = s0 + (s1 - s0) * k; cy = cy0 + (cy1 - cy0) * k;
      // kaydırma kurulumu ileri sarar: depo, rakamlar gelirken tamamlanıp çalışmaya başlar (geri sarmaz)
      if (pin && !reduce && (cv as any).hz > 0.01) {
        const need = (RUN0 + 1) * io3((cv as any).hz / 0.75), cur = ((now - t0) / 1000) % CYCLE;
        if (need > cur && cur < RUN0 + 1) t0 = now - need * 1000;
      }
    }
    const T = reduce ? RUN0 + 14 : ((now - t0) / 1000) % CYCLE;
    // geri sarma: kurulum zamanı (B) sona doğru yumuşakça sıfıra iner
    const rw = cl((T - (CYCLE - REW)) / REW);
    const B = rw > 0 ? RUN0 * (1 - io3(rw)) : T;
    const boxA = rw > 0 ? cl(1 - rw * 3) : 1;
    const run = rw > 0 ? -1 : T - RUN0;
    yaw += (tYaw + mY - yaw) * 0.04;
    if (!reduce) tYaw = -0.92 + Math.sin((now - t0) / 1000 * 0.1) * 0.07;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = 'round';
    const k = (a: number, d: number) => ease((B - a) / d);

    // 00 zemin ızgarası ve döşeme sınırı
    const gK = ease(B / 1.2) || (reduce ? 1 : 0);
    for (let i = -4; i <= BAYS + 1; i++) line([i, -0.6, 0], [i, -0.6 + (DEPTH + 1.2) * gK, 0], W, 1, 0.08);
    for (let j = 0; j <= 4; j++) { const y = -0.6 + j * (DEPTH + 1.2) / 4; line([-4, y, 0], [-4 + (BAYS + 5) * gK, y, 0], W, 1, 0.08); }
    const slab: V3[] = [[RX0, RY0, 0], [RX1, RY0, 0], [RX1, RY1, 0], [RX0, RY1, 0]];
    for (let i = 0; i < 4; i++) grow(slab[i], slab[(i + 1) % 4], k(0.3 + i * 0.15, 0.6), ACC, 1, 0.35);

    // 01 çelik dikmeler: göz göz yükselir, tabanda ankraj plakası
    rows.forEach(([y0, y1], ri) => {
      for (let b = 0; b <= BAYS; b++) {
        const kk = k(UP + b * 0.27 + ri * 0.1, 0.75);
        if (kk <= 0) continue;
        for (const y of [y0, y1]) {
          const q = 0.06;
          line([b - q, y - q, 0], [b + q, y - q, 0], STEEL, 1, 0.6 * kk); line([b - q, y + q, 0], [b + q, y + q, 0], STEEL, 1, 0.6 * kk);
          line([b, y, 0], [b, y, TOP * kk], STEEL, b === 0 || b === BAYS ? 1.5 : 1.1, 0.62);
          if (kk < 1) dot([b, y, TOP * kk], 2.2, NUM, 1 - kk);
        }
      }
    });
    // ölçü: raf yüksekliği
    if (B > UP + 0.5) {
      const v1 = P([-0.4, -0.35, 0]), v2 = P([-0.4, -0.35, TOP]), a = cl((B - UP - 0.5) / 0.6) * 0.8;
      ctx.globalAlpha = a; ctx.strokeStyle = DIM; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(v1[0], v1[1]); ctx.lineTo(v2[0], v2[1]); ctx.moveTo(v2[0] - 5, v2[1]); ctx.lineTo(v2[0] + 5, v2[1]); ctx.stroke();
      text(`+${(cl((B - UP - 0.5) / 2.5) * 24).toFixed(1)} m`, v2[0] - 8, v2[1] - 12, DIM, 'right', a);
    }

    // 02 kirişler: seviye seviye, iki yüzde çift hat (kutu kesit)
    for (let l = 1; l <= LV; l++) {
      const kk = k(BEAM + (l - 1) * 0.4, 0.85);
      if (kk <= 0) continue;
      const col = kk < 1 ? NUM : ACC, al = kk < 1 ? 1 : 0.42;
      for (const [y0, y1] of rows) for (const y of [y0, y1]) {
        line([0, y, l * LH], [BAYS * kk, y, l * LH], col, 1.3, al);
        line([0, y, l * LH - 0.06], [BAYS * kk, y, l * LH - 0.06], col, 0.7, al * 0.45);
      }
    }

    // 03 raf ayırıcılar: yan çerçeve çaprazları (zikzak) ve her gözde palet destek çubukları
    rows.forEach(([y0, y1], ri) => {
      for (let b = 0; b <= BAYS; b++) {
        const kk = k(DIV + b * 0.13 + ri * 0.08, 0.9);
        if (kk <= 0) continue;
        const seg = LV * 2, upto = kk * seg;
        for (let i = 0; i < seg && i < upto; i++) {
          const z0 = (i / seg) * TOP, z1 = ((i + 1) / seg) * TOP;
          const a: V3 = [b, i % 2 ? y1 : y0, z0], c: V3 = [b, i % 2 ? y0 : y1, z1];
          grow(a, c, cl(upto - i), STEEL, 0.6, 0.22);
        }
        if (b < BAYS) for (let l = 1; l <= LV; l++) {
          const al = cl((kk - l / (LV + 2)) * 3) * 0.2;
          for (const x of [b + 0.3, b + 0.7]) line([x, y0, l * LH - 0.03], [x, y1, l * LH - 0.03], W, 0.6, al);
        }
      }
    });

    // 04 raylar: koridor zemin rayı (çift hat + ankrajlar) ve üst kılavuz ray
    aisles.forEach((ay, ai) => {
      const kk = k(RAIL + ai * 0.3, 1.1);
      if (kk <= 0) return;
      const x0 = -0.95, x1 = x0 + (BAYS + 1.25) * kk;
      for (const dy of [-0.05, 0.05]) line([x0, ay + dy, 0.01], [x1, ay + dy, 0.01], ACC, 1.6, 0.85);
      for (let x = x0; x < x1; x += 0.5) line([x, ay - 0.12, 0], [x, ay + 0.12, 0], ACC, 0.8, 0.3);
      line([x0 + 0.3, ay, TOP + 0.08], [x0 + 0.3 + (BAYS + 0.95) * k(RAIL + 0.5 + ai * 0.3, 1), ay, TOP + 0.08], W, 1.2, 0.55);
      if (kk < 1) dot([x1, ay, 0.01], 2.6, ACC, 1);
    });

    // 05 çatı: kolonlar yükselir, kafes makaslar ve mahya hattı, saydam kaplama
    const cols: V3[] = [];
    for (let i = 0; i <= 4; i++) { const x = RX0 + (RX1 - RX0) * i / 4; cols.push([x, RY0, 0], [x, RY1, 0]); }
    const cK = k(ROOF, 0.9);
    cols.forEach((c, i) => { const kk = ease((B - ROOF - (i >> 1) * 0.12) / 0.8); if (kk > 0) line(c, [c[0], c[1], RH * kk], W, 1.1, 0.42); });
    const NT = 9, PK = RH + 0.38;
    for (let i = 0; i < NT; i++) {
      const kk = k(ROOF + 0.8 + i * 0.16, 0.6);
      if (kk <= 0) continue;
      const x = RX0 + (RX1 - RX0) * i / (NT - 1), ym = (RY0 + RY1) / 2;
      const a: V3 = [x, RY0, RH], m: V3 = [x, ym, PK], e: V3 = [x, RY1, RH];
      grow(a, m, kk, W, 1, 0.5); grow(e, m, kk, W, 1, 0.5); grow(a, e, kk, W, 0.7, 0.3);
      for (let j = 1; j < 6; j++) { const f = j / 6, y = RY0 + (RY1 - RY0) * f, zt = RH + (PK - RH) * (1 - Math.abs(f - 0.5) * 2); line([x, y, RH], [x, y, RH + (zt - RH) * kk], W, 0.5, 0.22); }
    }
    const rK = k(ROOF + 1.4, 1.3);
    if (rK > 0) {
      const xe = RX0 + (RX1 - RX0) * rK, ym = (RY0 + RY1) / 2;
      for (const y of [RY0, RY1]) line([RX0, y, RH], [xe, y, RH], W, 1.1, 0.5);
      line([RX0, ym, PK], [xe, ym, PK], ACC, 1.2, 0.6);
      poly([[RX0, RY0, RH], [xe, RY0, RH], [xe, ym, PK], [RX0, ym, PK]], '#8fd8ff', 0.05 * rK);
      poly([[RX0, RY1, RH], [xe, RY1, RH], [xe, ym, PK], [RX0, ym, PK]], '#8fd8ff', 0.035 * rK);
      // çatı panel hatları
      for (let x = RX0 + 0.5; x < xe; x += 0.5) { line([x, RY0, RH], [x, ym, PK], W, 0.5, 0.1); line([x, RY1, RH], [x, ym, PK], W, 0.5, 0.08); }
    }
    void cK;

    // 06 elektrik: raf üstü kablo tavaları, panoya iniş, aydınlatma armatürleri
    const eK = k(ELE, 1.2);
    if (eK > 0) {
      ctx.setLineDash([4, 3]);
      rows.forEach(([y0, y1], ri) => { const ym = (y0 + y1) / 2, kk = k(ELE + ri * 0.2, 1); grow([BAYS, ym, TOP + 0.12], [-0.7, ym, TOP + 0.12], kk, ELEC, 1.1, 0.75); });
      ctx.setLineDash([]);
      const cab: V3 = [-1.75, RY1 - 0.15, 0];
      grow([-0.7, rows[2][0], TOP + 0.12], [-1.55, RY1 - 0.15, TOP + 0.12], k(ELE + 0.6, 0.4), ELEC, 1, 0.7);
      grow([-1.55, RY1 - 0.15, TOP + 0.12], [-1.55, RY1 - 0.15, 0.9], k(ELE + 0.9, 0.4), ELEC, 1, 0.7);
      const pk = k(ELE + 0.5, 0.6);
      if (pk > 0) {
        box(cab[0], cab[1] - 0.15, 0, 0.4, 0.3, 0.85 * pk, '#3a5a7a', 1);
        if (pk >= 1) for (let i = 0; i < 3; i++) dot([cab[0] + 0.1 + i * 0.1, cab[1] - 0.15, 0.75], 1.8, i === 1 ? NUM : ACC, 0.5 + 0.5 * Math.sin(now / 300 + i * 2));
      }
      for (let i = 0; i < 4; i++) for (const ay of aisles) {
        const lk = k(ELE + 0.6 + i * 0.18, 0.3);
        if (lk <= 0) continue;
        const p: V3 = [0.6 + i * 2.1, ay, RH - 0.08];
        line([p[0], ay, RH], p, W, 0.6, 0.4);
        line([p[0] - 0.2, ay, p[2]], [p[0] + 0.2, ay, p[2]], ELEC, 2, lk);
        const [px, py] = P([p[0], ay, p[2] - 0.05]);
        const g = ctx.createRadialGradient(px, py, 0, px, py, s * 1.1);
        g.addColorStop(0, 'rgba(255,225,150,.22)'); g.addColorStop(1, 'rgba(255,225,150,0)');
        ctx.globalAlpha = lk; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, s * 1.1, 0, 6.283); ctx.fill();
      }
    }

    // 07 konveyörler: koridor başına besleme hattı, toplayıcı hat, ayaklar, okuyucu kapı
    const vK = k(CONVT, 1.6);
    if (vK > 0) {
      for (const ay of aisles) {
        const x1 = CONV + (-0.75 - CONV) * vK;
        for (const dy of [-0.22, 0.22]) line([CONV, ay + dy, 0.28], [x1, ay + dy, 0.28], W, 1.3, 0.85);
        for (let x = CONV; x < x1; x += 0.4) for (const dy of [-0.22, 0.22]) line([x, ay + dy, 0], [x, ay + dy, 0.28], W, 0.6, 0.28);
        // okuyucu kapı (barkod / profil kontrol)
        const gk = k(CONVT + 1, 0.5);
        if (gk > 0) {
          const gx = -1.8;
          for (const dy of [-0.3, 0.3]) line([gx, ay + dy, 0], [gx, ay + dy, 0.9 * gk], ACC, 1.2, 0.8);
          line([gx, ay - 0.3, 0.9 * gk], [gx, ay + 0.3, 0.9 * gk], ACC, 1.2, 0.8);
        }
      }
      const ys = aisles[0] - 0.5, ye = aisles[1] + 0.5;
      for (const dx of [-0.22, 0.22]) line([CONV + dx, ys, 0.28], [CONV + dx, ys + (ye - ys) * vK, 0.28], W, 1.3, 0.85);
      // makaralar: akış yönünde kayan çizgiler
      const off = run > -1 ? ((now - t0) / 1000 * 1.2) % 0.2 : 0;
      for (const ay of aisles) for (let x = CONV + off; x < CONV + (-0.75 - CONV) * vK; x += 0.2) line([x, ay - 0.22, 0.28], [x, ay + 0.22, 0.28], ACC, 0.7, run > -1 ? 0.4 : 0.18);
      for (let y = ys + off; y < ys + (ye - ys) * vK; y += 0.2) line([CONV - 0.22, y, 0.28], [CONV + 0.22, y, 0.28], ACC, 0.7, run > -1 ? 0.35 : 0.15);
    }

    // 08 çalışma: rafa yerleşen renkli paletler, konveyör kuyruğu, crane çevrimleri
    aisles.forEach((ay, ai) => {
      const J = jobs[ai];
      const cur = run > 0 ? Math.floor(run / JOB) : 0;
      const p = run > 0 ? (run % JOB) / JOB : 0;
      const placed = run > 0 ? cur + (p > 0.53 ? 1 : 0) : 0;
      const slotY = (side: number) => (side < 0 ? ay - AW / 2 - RD + 0.06 : ay + AW / 2 + 0.06);
      for (let i = 0; i < Math.min(placed, J.length); i++) {
        const j = J[i];
        const fresh = i === placed - 1 ? ease((p > 0.53 ? p - 0.53 : p + 1 - 0.53) * 6) : 1;
        box(j.bay + 0.14, slotY(j.side), j.lv * LH + 0.01, 0.72, RD - 0.12, LH * j.hz, j.col, boxA * (0.75 + 0.25 * fresh));
        if (fresh < 1) dot([j.bay + 0.5, slotY(j.side) + (RD - 0.12) / 2, j.lv * LH + LH * j.hz + 0.15], 3 * (1 - fresh) + 1, '#ffffff', 1 - fresh);
      }
      // konveyör kuyruğu
      if (run > -1 && boxA > 0) {
        const q0 = run > 0 ? (p < 0.1 ? cur : cur + 1) : 0;
        for (let kq = 0; kq < 3; kq++) {
          const j = J[(q0 + kq) % J.length];
          let x = -1.15 - kq * 0.75;
          if (run > 0 && p < 0.1 && kq === 0) x += 0.6 * io3(p / 0.1);
          else if (run > 0 && p >= 0.1) x -= (1 - io3((p - 0.1) / 0.4)) * 0.75;
          if (x > CONV) box(x - 0.3, ay - 0.2, 0.28, 0.6, 0.4, 0.34, j.col, (kq === 0 ? 1 : 0.75) * boxA * cl((x - CONV) / 0.4));
        }
      }

      // stacker crane: 05'te yukarıdan iner, 08'de çevrim yapar
      const dropK = k(BOT + ai * 0.5, 1.4);
      if (dropK <= 0) return;
      let x = -0.55, z = 0.3, fork = 0, carry = false, side = 1;
      const j = J[cur % J.length];
      if (run > 0) {
        const tx = j.bay + 0.5, tz = j.lv * LH + 0.05;
        side = j.side;
        if (p < 0.1) { carry = p > 0.07; }
        else if (p < 0.45) { const q = io3((p - 0.1) / 0.35); x = -0.55 + (tx + 0.55) * q; z = 0.3 + (tz - 0.3) * q; carry = true; }
        else if (p < 0.62) { x = tx; z = tz; fork = Math.sin(((p - 0.45) / 0.17) * Math.PI); carry = p < 0.53; }
        else if (p < 0.95) { const q = io3((p - 0.62) / 0.33); x = tx + (-0.55 - tx) * q; z = tz + (0.3 - tz) * q; }
      }
      const zOff = (1 - dropK) * 3.2, al = 0.35 + 0.65 * dropK;
      const col = run > 0 ? ACC : NUM;
      const m0: V3 = [x - 0.16, ay, zOff], m1: V3 = [x + 0.16, ay, zOff];
      // direkler + kafes, üst kılavuz arabası, alt şasi ve tekerler
      line(m0, [m0[0], ay, TOP + zOff], col, 2, al); line(m1, [m1[0], ay, TOP + zOff], col, 2, al);
      for (let zz = 0.3, f = 0; zz < TOP - 0.2; zz += 0.36, f ^= 1) line([f ? x - 0.16 : x + 0.16, ay, zz + zOff], [f ? x + 0.16 : x - 0.16, ay, zz + 0.36 + zOff], col, 0.7, al * 0.4);
      line([x - 0.34, ay, zOff + 0.06], [x + 0.34, ay, zOff + 0.06], col, 3.4, al);
      line([x - 0.26, ay, TOP + zOff], [x + 0.26, ay, TOP + zOff], col, 2.2, al);
      dot([x - 0.26, ay, zOff + 0.02], 2.2, W, al); dot([x + 0.26, ay, zOff + 0.02], 2.2, W, al);
      if (run > 0) dot([x, ay, TOP + zOff + 0.12], 2.6, NUM, 0.35 + 0.65 * (Math.sin(now / 180) > 0 ? 1 : 0.2));
      // kaldırma arabası + çatal
      const cz = z + zOff;
      line([x - 0.3, ay, cz], [x + 0.3, ay, cz], NUM, 2.6, al);
      line([x - 0.3, ay, cz + 0.12], [x + 0.3, ay, cz + 0.12], NUM, 1, al * 0.6);
      const fy = ay + side * fork * (AW / 2 + RD * 0.6);
      line([x - 0.2, ay, cz], [x - 0.2, fy, cz], NUM, 1.5, al); line([x + 0.2, ay, cz], [x + 0.2, fy, cz], NUM, 1.5, al);
      if (carry) box(x - 0.3, fy - 0.2, cz + 0.02, 0.6, 0.4, 0.34, j.col, boxA);
      // hedef göz işareti
      if (run > 0 && p > 0.12 && p < 0.53) {
        const tz = j.lv * LH + 0.05, ty = slotY(j.side);
        const pa = Math.sin(cl((p - 0.12) / 0.41) * Math.PI) * 0.7;
        ctx.setLineDash([3, 3]);
        for (const [a, b] of [[[j.bay + 0.1, ty, tz], [j.bay + 0.9, ty, tz]], [[j.bay + 0.1, ty, tz + LH * 0.85], [j.bay + 0.9, ty, tz + LH * 0.85]], [[j.bay + 0.1, ty, tz], [j.bay + 0.1, ty, tz + LH * 0.85]], [[j.bay + 0.9, ty, tz], [j.bay + 0.9, ty, tz + LH * 0.85]]] as [V3, V3][]) line(a, b, j.col, 1, pa);
        ctx.setLineDash([]);
      }
    });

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
