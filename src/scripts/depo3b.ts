// ASRS aracındaki depo şeması: tuvalde ortografik 3B sahne, yavaşça 360° döner.
// Bir döngüde depo kurulur: zemin, raflar, raylar ve istif makineleri, cephe çeliği, konveyörler, çatı çeliği,
// cephe ve çatı kaplaması. Sonra yakın cepheler ve çatı saydamlaşır; istif makineleri çalışır, konveyörde kutular
// akar, uzun hattın ucundaki iki rampaya tırlar yanaşır: biri mal indirir, biri mal alır.
// Kutular eksene paralel; çizim sırası ayırıcı eksen ve topolojik sırayla bulunur.
// Renkler sitenin açık ya da koyu temasına göre. Hız: yalnız ekrandayken, kare.ts cizim() ile ve en çok 30 kare/sn;
// hareket azaltma tercihinde çalışan depo tek kare olarak çizilir.
import { cizim } from './kare';

export type Sahne = {
  L: number; W: number; H: number; Hr: number; K: number; d: number; goz: number;
  bloklar: number[][]; koridorlar: number[]; a: number; y0: number;
  etiket: { L: string; W: string; H: string };
};
type V3 = [number, number, number];
type Kutu = { min: V3; max: V3; tur: string; renk?: string; alfa?: number; yuz?: (f: number, c: CanvasRenderingContext2D) => void };

const EPS = 1e-6;
const DONGU = 64; // saniye: 29 sn kurulum, 31 sn çalışma, 4 sn kaybolma
const kis = (v: number) => Math.min(1, Math.max(0, v));
const yum = (v: number) => 1 - (1 - kis(v)) ** 3;
const sek = (v: number) => { const p = kis(v), c = 1.70158; return 1 + (c + 1) * (p - 1) ** 3 + c * (p - 1) ** 2; }; // hafif sekerek oturma
const ara = (tc: number, a: number, b: number) => kis((tc - a) / (b - a));

const PALET = ['#ff922b', '#20c997', '#f06595', '#4dabf7', '#fab005', '#845ef7', '#51cf66'];
const TEMA = {
  koyu: {
    bg: ['#070b1d', '#0b1d33', '#14102e'], isik: ['34,211,238', '240,101,149'], isikA: 0.2, cizgi: 'rgba(255,255,255,.025)',
    zemin: 'rgba(14,30,54,.92)', zKenar: 'rgba(103,232,249,.55)', izgara: 'rgba(103,232,249,.13)', serit: 'rgba(34,211,238,.16)', seritC: 'rgba(103,232,249,.7)',
    raf: ['#24418f', '#1c3474', '#2f56b8'], rafK: 'rgba(122,162,255,.9)', kiris: '#ff9f1c', dikme: '#7aa2ff',
    ray: ['#22d3ee', '#0ea5c6', '#67e8f9'], srm: ['#ffd43b', '#f59f00', '#ffe066'], ara: ['#ff6b6b', '#e03131', '#ff8787'],
    kon: ['#3a465c', '#2b3445', '#4a5873'], konRulo: 'rgba(103,232,249,.55)', celik: ['#9aa7bd', '#7d8aa3', '#b8c3d6'], kap: ['#5677a8', '#466592', '#6a8cc0'], kapCizgi: 'rgba(200,225,255,.4)',
    tir: ['#e9ecef', '#ced4da', '#f8f9fa'], kabin: ['#e03131', '#c92a2a', '#ff6b6b'], yazi: '#ffd43b', yaziK: 'rgba(7,11,29,.9)', hat: '34,211,238', zerre: true,
  },
  acik: {
    bg: ['#fff7ea', '#eaf6ff', '#f4ecff'], isik: ['255,146,43', '32,201,151'], isikA: 0.22, cizgi: 'rgba(15,23,42,.018)',
    zemin: 'rgba(255,255,255,.88)', zKenar: 'rgba(15,118,110,.5)', izgara: 'rgba(100,116,139,.18)', serit: 'rgba(32,201,151,.16)', seritC: 'rgba(15,118,110,.6)',
    raf: ['#6b8ee0', '#5577cc', '#86a6f0'], rafK: 'rgba(37,64,140,.75)', kiris: '#f76707', dikme: '#3b5bdb',
    ray: ['#15aabf', '#0c8599', '#3bc9db'], srm: ['#fcc419', '#f08c00', '#ffd43b'], ara: ['#fa5252', '#e03131', '#ff8787'],
    kon: ['#dee2e6', '#ced4da', '#f1f3f5'], konRulo: 'rgba(15,118,110,.55)', celik: ['#868e96', '#6c757d', '#adb5bd'], kap: ['#d0dcef', '#bccbe4', '#e3ebf7'], kapCizgi: 'rgba(60,80,120,.25)',
    tir: ['#ffffff', '#e9ecef', '#f8f9fa'], kabin: ['#1c7ed6', '#1971c2', '#4dabf7'], yazi: '#0f766e', yaziK: 'rgba(255,255,255,.92)', hat: '21,170,191', zerre: false,
  },
};
const temaKoyu = () => (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';

export function depo3b(cv: HTMLCanvasElement) {
  const ctx = cv.getContext('2d')!;
  const az = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let S: Sahne | null = null, gorunur = false, W = 0, Hc = 0, dpr = 1, t0 = performance.now(), koyu = temaKoyu();
  // Havada yükselen ışık zerreleri (yalnız koyu temada)
  const ZER = Array.from({ length: 40 }, (_, i) => { const r = (k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); }; return [r(1), r(2), r(3), 0.4 + r(4) * 0.9, r(5)]; });

  let olc = 0;
  function ciz(now: number) {
    if (!S || !W) return;
    const s = S, T = koyu ? TEMA.koyu : TEMA.acik, t = (performance.now() - t0) / 1000; void now;
    const tc = az ? 40 : t % DONGU; // döngüdeki an
    (window as any).__d3tc = tc;
    const isliyor = tc >= 29, gA = 1 - ara(tc, 60, 63.5); // çalışma ve döngü sonu kayboluşu
    const th = az ? -0.62 : -0.62 + (t * 2 * Math.PI) / 60, ep = 0.95; // 60 sn'de bir tur, ~54° yükseklik
    const st = Math.sin(th), ct = Math.cos(th), se = Math.sin(ep), ce = Math.cos(ep);
    const cam: V3 = [-st * ce, -ct * ce, se]; // sahneden kameraya
    const Lf = Math.min(18, Math.max(6, s.L * 0.1)); // bina önünde konveyör alanı (cephenin içinde)
    const D = Math.max(22, s.W * 0.6), xE = -Lf - D, cyD = s.W / 2, Ty = Math.max(9, s.W * 0.32); // uzun hat ve rampa kolu
    const Hb = s.H, xb0 = -Lf; // bina kabuğu: [−Lf, L] × [0, W] × [0, H]
    const cx = (s.L + xE - 16) / 2, cy = s.W / 2, cz = s.H / 2;
    const ham = (p: V3) => { const x = p[0] - cx, y = p[1] - cy, z = p[2] - cz; return [x * ct - y * st, -(x * st * se + y * ct * se + z * ce)]; };
    // Ölçek o açıdaki izdüşümden (yumuşatılmış): sahne boyuna bakarken yaklaşır
    const ks: number[][] = []; for (const x of [xE - 17, s.L]) for (const y of [Math.min(0, cyD - Ty - 2), Math.max(s.W, cyD + Ty + 2)]) for (const z of [0, s.H + 1.5]) ks.push(ham([x, y, z]));
    const bx = [Math.min(...ks.map((q) => q[0])), Math.max(...ks.map((q) => q[0]))], by = [Math.min(...ks.map((q) => q[1])), Math.max(...ks.map((q) => q[1]))];
    const hedef = Math.min((W - 26) / (bx[1] - bx[0]), (Hc - 36) / (by[1] - by[0]));
    olc = olc && !az ? olc + (hedef - olc) * 0.08 : hedef;
    const sc = olc, ox = W / 2 - ((bx[0] + bx[1]) / 2) * sc, oy = Hc / 2 + 2 - ((by[0] + by[1]) / 2) * sc;
    const pr = (p: V3) => { const q = ham(p); return [ox + q[0] * sc, oy + q[1] * sc]; };
    const poli = (q: number[][]) => { ctx.beginPath(); q.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
    const cizgi = (a: V3, b: V3) => { const p = pr(a), q = pr(b); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); };
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // arka plan: temaya göre degrade, yavaş gezen iki renkli ışık, ince tarama çizgileri
    const bg = ctx.createLinearGradient(0, 0, W, Hc); T.bg.forEach((c, i) => bg.addColorStop(i / 2, c));
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, Hc);
    ctx.globalCompositeOperation = koyu ? 'lighter' : 'source-over';
    for (const [fx, fy, rr, c] of [[0.3 + 0.15 * Math.sin(t / 7), 0.35 + 0.1 * Math.cos(t / 9), 0.7, T.isik[0]], [0.75 + 0.1 * Math.cos(t / 8), 0.7 + 0.1 * Math.sin(t / 6), 0.6, T.isik[1]]] as [number, number, number, string][]) {
      const g = ctx.createRadialGradient(fx * W, fy * Hc, 0, fx * W, fy * Hc, rr * Math.max(W, Hc)); g.addColorStop(0, `rgba(${c},${T.isikA})`); g.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, Hc);
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = T.cizgi; for (let y = (t * 12) % 4; y < Hc; y += 4) ctx.fillRect(0, y, W, 1);

    // zemin, ızgara ve koridor şeritleri (kurulumun başında belirir)
    const zA = yum(tc / 1.5) * gA + (1 - gA) * 0.6;
    ctx.globalAlpha = zA;
    poli([[xb0, 0], [s.L, 0], [s.L, s.W], [xb0, s.W]].map(([x, y]) => pr([x, y, 0]))); ctx.fillStyle = T.zemin; ctx.fill(); ctx.strokeStyle = T.zKenar; ctx.lineWidth = 1; ctx.stroke();
    poli([[xE - 17, cyD - Ty - 3], [xb0, cyD - Ty - 3], [xb0, cyD + Ty + 3], [xE - 17, cyD + Ty + 3]].map(([x, y]) => pr([x, y, 0]))); ctx.fillStyle = T.zemin; ctx.globalAlpha = zA * 0.55; ctx.fill(); ctx.globalAlpha = zA;
    ctx.beginPath(); ctx.strokeStyle = T.izgara; ctx.lineWidth = 0.5;
    for (let x = xb0; x < s.L; x += 5) cizgi([x, 0, 0], [x, s.W, 0]);
    for (let y = 5; y < s.W; y += 5) cizgi([xb0, y, 0], [s.L, y, 0]);
    ctx.stroke();
    s.koridorlar.forEach((yc) => {
      poli([pr([-Lf * 0.3, yc - s.a / 2, 0]), pr([s.L, yc - s.a / 2, 0]), pr([s.L, yc + s.a / 2, 0]), pr([-Lf * 0.3, yc + s.a / 2, 0])]); ctx.fillStyle = T.serit; ctx.fill();
      ctx.beginPath(); cizgi([-Lf * 0.3, yc, 0.02], [s.L, yc, 0.02]); ctx.setLineDash([5, 6]); ctx.lineDashOffset = isliyor && !az ? -t * 14 : 0; ctx.strokeStyle = T.seritC; ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
    });
    ctx.globalAlpha = 1;

    const K: Kutu[] = [];
    const kat = Math.max(1, s.K), adimK = Math.max(1, Math.ceil(kat / 24));
    // 1) raflar: bloklar sırayla yerden yükselir (1,5–7,8 sn)
    const nb = s.bloklar.length;
    s.bloklar.forEach(([ya, yb], bi) => {
      const h = yum(ara(tc, 1.5 + (bi * 4.2) / Math.max(1, nb), 3.6 + (bi * 4.2) / Math.max(1, nb)));
      if (h <= 0.01) return;
      const Hr = s.Hr * h;
      K.push({ min: [0, ya, 0], max: [s.L, yb, Hr], tur: 'raf', alfa: 0.9, yuz: (f, c) => {
        c.beginPath();
        if (f === 0 || f === 1) { // uzun yüz: dikmeler ve kat kirişleri
          const y = f === 0 ? ya : yb, gs = Math.max(s.goz, s.goz * Math.ceil(3 / Math.max(0.01, s.goz * sc)));
          for (let x = gs; x < s.L - 0.1; x += gs) { const a = pr([x, y, 0]), b = pr([x, y, Hr]); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); }
          c.strokeStyle = T.dikme; c.globalAlpha = 0.55; c.lineWidth = 0.5; c.stroke(); c.beginPath();
          for (let k = adimK; k < kat; k += adimK) { const z = (s.Hr * k) / kat; if (z > Hr) break; const a = pr([0, y, z]), b = pr([s.L, y, z]); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); }
          c.strokeStyle = T.kiris; c.globalAlpha = 0.8; c.lineWidth = 0.6; c.stroke(); c.globalAlpha = 1;
        } else if (f === 2 || f === 3) { // uç yüz: hücreler ve renkli paletler
          const x = f === 2 ? 0 : s.L, cw = (yb - ya) / s.d; let n = 0;
          for (let j = 0; j < s.d; j++) for (let k = 0; k < kat; k += adimK) {
            const z0 = (s.Hr * k) / kat, z1 = (s.Hr * Math.min(kat, k + adimK)) / kat; if (z1 > Hr + 0.01) break;
            if ((bi * 7 + j * 13 + k * 29 + (f === 3 ? 5 : 0)) % 23 > 2) {
              const ia = ya + j * cw + cw * 0.12, ib = ya + (j + 1) * cw - cw * 0.12, zz = z0 + (z1 - z0) * 0.12, zt = z0 + (z1 - z0) * 0.72;
              const q = [pr([x, ia, zz]), pr([x, ib, zz]), pr([x, ib, zt]), pr([x, ia, zt])];
              c.beginPath(); c.moveTo(q[0][0], q[0][1]); q.slice(1).forEach((p) => c.lineTo(p[0], p[1])); c.closePath(); c.fillStyle = PALET[(n++ * 5 + bi * 3) % PALET.length]; c.fill();
            }
          }
        } else if (f === 5 && h > 0.98) { // üst: en üst kattaki paletler ve göz çizgileri
          const gs = Math.max(s.goz, s.goz * Math.ceil(4 / Math.max(0.01, s.goz * sc))), m = Math.min(0.35, gs * 0.12), cw = (yb - ya) / s.d;
          let n = 0;
          for (let x = 0; x < s.L - gs * 0.5; x += gs) for (let j = 0; j < s.d; j++, n++) {
            if ((n * 7 + bi * 11) % 9 === 0) continue;
            const q = [pr([x + m, ya + j * cw + m, Hr]), pr([x + gs - m, ya + j * cw + m, Hr]), pr([x + gs - m, ya + (j + 1) * cw - m, Hr]), pr([x + m, ya + (j + 1) * cw - m, Hr])];
            c.beginPath(); c.moveTo(q[0][0], q[0][1]); q.slice(1).forEach((p) => c.lineTo(p[0], p[1])); c.closePath(); c.fillStyle = PALET[(n * 3 + bi) % PALET.length]; c.globalAlpha = 0.75; c.fill(); c.globalAlpha = 1;
          }
        }
      } });
    });

    // 2) raylar (8–10 sn) ve istif makineleri (10–12 sn, yukarıdan iner); çalışırken koridorda gidip gelir
    const isik: number[][] = [];
    s.koridorlar.forEach((yc, i) => {
      const rp = yum(ara(tc, 8 + i * 0.15, 9.6 + i * 0.15));
      const hw = Math.max(0.08, s.a * 0.08);
      if (rp > 0.01) { K.push({ min: [0, yc - hw, s.Hr], max: [s.L * rp, yc + hw, s.Hr + 0.25], tur: 'ray' }); K.push({ min: [0, yc - hw, 0], max: [s.L * rp, yc + hw, 0.15], tur: 'ray' }); }
      const mp = sek(ara(tc, 10 + i * 0.2, 11.4 + i * 0.2));
      if (mp <= 0.01) return;
      const dz = (1 - mp) * s.H * 0.8;
      const Tm = 16 + (i % 3) * 4.5, ph = i * 1.7, tt = isliyor ? t : 0;
      const u = az ? 0.15 + 0.12 * (i % 4) : isliyor ? 0.5 - 0.5 * Math.cos((2 * Math.PI * tt) / Tm + ph) : 0.03;
      const xs = 1.2 + u * (s.L - 2.4);
      const v = az ? 0.3 + 0.12 * (i % 3) : isliyor ? 0.5 - 0.5 * Math.cos((2 * Math.PI * tt) / (Tm * 0.55) + ph * 1.3) : 0;
      const mw = Math.max(0.25, s.a * 0.22), bw = s.a * 0.44, zc = 0.7 + v * (s.Hr - 2.2) + dz, ch = Math.max(0.5, Math.min(1.1, (s.Hr / kat) * 0.4));
      if (isliyor) isik.push([xs + 0.7, yc, zc + 0.2, s.Hr + 0.5, i]);
      K.push({ min: [xs - 1.8, yc - bw, dz], max: [xs + 1.8, yc + bw, 0.8 + dz], tur: 'srm' });
      K.push({ min: [xs - 0.45, yc - mw, 0.55 + dz], max: [xs - 0.45 + 2 * mw, yc + mw, s.Hr + dz], tur: 'srm' });
      K.push({ min: [xs - 1.2, yc - bw, s.Hr + dz], max: [xs + 1.2, yc + bw, s.Hr + 0.5 + dz], tur: 'srm' });
      K.push({ min: [xs - 0.05, yc - bw * 1.05, zc], max: [xs + 1.4, yc + bw * 1.05, zc + 0.35], tur: 'ara' });
      if (isliyor && (Math.sin((2 * Math.PI * tt) / (Tm * 0.55) + ph * 1.3) > -0.2 || az)) K.push({ min: [xs + 0.1, yc - bw * 0.85, zc + 0.35], max: [xs + 1.3, yc + bw * 0.85, zc + 0.35 + Math.max(ch, 1.1)], tur: 'kut', renk: PALET[(i * 3 + Math.floor(tt / Tm)) % PALET.length] });
    });

    // 3) cephe çeliği: kolonlar çevre boyunca sırayla yükselir (12–15 sn), ardından yatay kuşaklar (14,5–15,5 sn)
    const kolAra = 7.5, cevre: [number, number][] = [];
    for (let x = xb0; x <= s.L + 0.01; x += (s.L - xb0) / Math.max(1, Math.round((s.L - xb0) / kolAra))) cevre.push([x, 0]);
    for (let y = s.W / Math.max(1, Math.round(s.W / kolAra)); y <= s.W + 0.01; y += s.W / Math.max(1, Math.round(s.W / kolAra))) cevre.push([s.L, y]);
    for (let x = s.L - (s.L - xb0) / Math.max(1, Math.round((s.L - xb0) / kolAra)); x >= xb0 - 0.01; x -= (s.L - xb0) / Math.max(1, Math.round((s.L - xb0) / kolAra))) cevre.push([x, s.W]);
    for (let y = s.W - s.W / Math.max(1, Math.round(s.W / kolAra)); y > 0.01; y -= s.W / Math.max(1, Math.round(s.W / kolAra))) cevre.push([xb0, y]);
    const kw = 0.35;
    cevre.forEach(([x, y], i) => {
      const p = yum(ara(tc, 12 + (i / cevre.length) * 2.4, 12.6 + (i / cevre.length) * 2.4)); if (p <= 0.01) return;
      K.push({ min: [x - kw, y - kw, 0], max: [x + kw, y + kw, Hb * p], tur: 'celik' });
    });
    const kus = yum(ara(tc, 14.5, 15.5));
    if (kus > 0.01) for (const z of [Hb / 3, (2 * Hb) / 3]) {
      K.push({ min: [xb0, -0.15, z], max: [xb0 + (s.L - xb0) * kus, 0.15, z + 0.3], tur: 'celik' }); K.push({ min: [xb0, s.W - 0.15, z], max: [xb0 + (s.L - xb0) * kus, s.W + 0.15, z + 0.3], tur: 'celik' });
      K.push({ min: [xb0 - 0.15, 0, z], max: [xb0 + 0.15, s.W * kus, z + 0.3], tur: 'celik' }); K.push({ min: [s.L - 0.15, 0, z], max: [s.L + 0.15, s.W * kus, z + 0.3], tur: 'celik' });
    }

    // 4) konveyörler (15,5–18 sn): bina önünde iki enine şerit ve koridor kolları; uzun hat ve iki rampaya kol
    const kh = 0.85, x1 = -Lf * 0.86, x2 = -Lf * 0.58, x3 = -Lf * 0.3, ys = Math.max(0.5, s.y0), ye = s.W - ys;
    const kp = yum(ara(tc, 15.5, 17)), hp = yum(ara(tc, 16.5, 18));
    const rulo = (yon: 0 | 1, hiz: number) => (f: number, c: CanvasRenderingContext2D, b?: Kutu) => { // üst yüzde akan makara çizgileri
      if (f !== 5 || !b) return;
      const [a0, a1] = yon ? [b.min[1], b.max[1]] : [b.min[0], b.max[0]], off = isliyor && !az ? (((t * hiz) % 0.9) + 0.9) % 0.9 : 0;
      c.beginPath();
      for (let v = a0 + off; v < a1; v += 0.9) { const p = yon ? [pr([b.min[0], v, b.max[2]]), pr([b.max[0], v, b.max[2]])] : [pr([v, b.min[1], b.max[2]]), pr([v, b.max[1], b.max[2]])]; c.moveTo(p[0][0], p[0][1]); c.lineTo(p[1][0], p[1][1]); }
      c.strokeStyle = T.konRulo; c.lineWidth = 0.6; c.stroke();
    };
    const kon = (min: V3, max: V3, yon: 0 | 1, hiz: number) => { const b: Kutu = { min, max, tur: 'kon' }; const r = rulo(yon, hiz); b.yuz = (f, c) => r(f, c, b); K.push(b); };
    if (s.koridorlar.length && kp > 0.01) {
      kon([x1, ys, 0], [x2, ys + (ye - ys) * kp, kh], 1, 2.4);
      kon([x2 + 0.25, ye - (ye - ys) * kp, 0], [x3, ye, kh], 1, -2.4);
      s.koridorlar.forEach((yc) => kon([x3 + 0.25, yc - s.a * 0.3, 0], [x3 + 0.25 + (-0.2 - x3 - 0.25) * kp, yc + s.a * 0.3, kh], 0, 2));
    }
    // uzun hat iki şerit: içeri giden (y−) ve dışarı giden (y+); ucunda rampalara enine kollar
    const yIn = cyD - 0.95, yOut = cyD + 0.95, sw = 0.75;
    if (hp > 0.01) {
      kon([x1 - (x1 - xE) * hp, yIn - sw, 0], [x1, yIn + sw, kh], 0, 3);
      kon([x1 - (x1 - xE) * hp, yOut - sw, 0], [x1, yOut + sw, kh], 0, -3);
      if (hp > 0.6) { const q = yum((hp - 0.6) / 0.4); kon([xE - sw, cyD - 0.95 - (Ty - 0.95) * q, 0], [xE + sw, yIn - sw, kh], 1, 3); kon([xE - sw, yOut + sw, 0], [xE + sw, cyD + 0.95 + (Ty - 0.95) * q, kh], 1, 3); }
      // rampa platformları
      K.push({ min: [xE - 2.4, cyD - Ty - 1.6, 0], max: [xE + 1.2, cyD - Ty + 1.6, 1.2 * hp], tur: 'celik' });
      K.push({ min: [xE - 2.4, cyD + Ty - 1.6, 0], max: [xE + 1.2, cyD + Ty + 1.6, 1.2 * hp], tur: 'celik' });
    }

    // 5) çatı çeliği (18–21,5 sn): makaslar boy boyunca tek tek oturur, sonra aşıklar
    const nm = Math.max(4, Math.round((s.L - xb0) / kolAra));
    for (let i = 0; i <= nm; i++) {
      const p = sek(ara(tc, 18 + (i / nm) * 2.6, 18.5 + (i / nm) * 2.6)); if (p <= 0.01) continue;
      const x = xb0 + ((s.L - xb0) * i) / nm, dz = (1 - p) * 6;
      K.push({ min: [x - 0.2, 0, Hb + dz], max: [x + 0.2, s.W, Hb + 0.9 + dz], tur: 'celik' });
    }
    const ap = yum(ara(tc, 20.6, 21.6));
    if (ap > 0.01) for (let y = s.W / 6; y < s.W - 0.1; y += s.W / 6) K.push({ min: [xb0, y - 0.12, Hb + 0.9], max: [xb0 + (s.L - xb0) * ap, y + 0.12, Hb + 1.05], tur: 'celik' });

    // 6) kaplama: cepheler aşağıdan yukarı (21,5–24,5 sn), çatı boy boyunca (24,5–27 sn); 27–29 sn yakın cepheler ve çatı saydamlaşır
    const cp = yum(ara(tc, 21.5, 24.5)), rp = yum(ara(tc, 24.5, 27)), sey = ara(tc, 27, 29);
    const panel = (b: Kutu, yatay: boolean) => { b.yuz = (f, c) => {
      c.beginPath();
      if (f === 4 || f === 5) { if (!yatay) return; for (let x = b.min[0]; x < b.max[0]; x += 2.5) { const a = pr([x, b.min[1], b.max[2]]), q = pr([x, b.max[1], b.max[2]]); c.moveTo(a[0], a[1]); c.lineTo(q[0], q[1]); } }
      else if (f === 0 || f === 1) { const y = f === 0 ? b.min[1] : b.max[1]; for (let x = b.min[0]; x < b.max[0]; x += 2) { const a = pr([x, y, b.min[2]]), q = pr([x, y, b.max[2]]); c.moveTo(a[0], a[1]); c.lineTo(q[0], q[1]); } }
      else { const x = f === 2 ? b.min[0] : b.max[0]; for (let y = b.min[1]; y < b.max[1]; y += 2) { const a = pr([x, y, b.min[2]]), q = pr([x, y, b.max[2]]); c.moveTo(a[0], a[1]); c.lineTo(q[0], q[1]); } }
      c.strokeStyle = T.kapCizgi; c.lineWidth = 0.5; c.stroke();
    }; return b; };
    const yakinA = (n: V3) => (n[0] * cam[0] + n[1] * cam[1] > 0 ? 1 - 0.9 * sey : 1 - 0.25 * sey);
    if (cp > 0.01) {
      const zt = Hb * cp, kt = 0.3;
      const kap = (min: V3, max: V3, n: V3) => { const a = yakinA(n); if (a > 0.04) K.push(panel({ min, max, tur: 'kap', alfa: a }, false)); };
      kap([xb0, -kt - 0.4, 0], [s.L, -0.4, zt], [0, -1, 0]); kap([xb0, s.W + 0.4, 0], [s.L, s.W + kt + 0.4, zt], [0, 1, 0]);
      kap([s.L + 0.4, 0, 0], [s.L + kt + 0.4, s.W, zt], [1, 0, 0]);
      // ön cephede uzun hattın geçtiği açıklık
      kap([xb0 - kt - 0.4, 0, 0], [xb0 - 0.4, yIn - 1.4, zt], [-1, 0, 0]); kap([xb0 - kt - 0.4, yOut + 1.4, 0], [xb0 - 0.4, s.W, zt], [-1, 0, 0]);
      kap([xb0 - kt - 0.4, yIn - 1.4, Math.min(zt, 3.2)], [xb0 - 0.4, yOut + 1.4, zt], [-1, 0, 0]);
    }
    if (rp > 0.01) { const a = 1 - 0.82 * sey; K.push(panel({ min: [xb0 - 0.4, -0.4, Hb + 1.05], max: [xb0 + (s.L - xb0 + 0.8) * rp - 0.4, s.W + 0.4, Hb + 1.4], tur: 'kap', alfa: a }, true)); }

    // 7) çalışma: tırlar iki rampaya sırayla yanaşır (biri indirir, biri yükler); kutular hatta akar
    if (isliyor) {
      const P = 20, park = (tt: number, o: number) => { const u = (((tt - o) % P) + P) % P; return u < 4 ? -(1 - yum(u / 4)) : u < 16 ? 0 : -yum((u - 16) / 4); }; // 0 rampada, −1 uzakta
      const tir = (o: number, yRampa: number, dolu: boolean) => {
        const k = park(t, o), dx = k * 45, al = 1 - yum(-k * 1.4), x0 = xE - 2.6 + dx, yR = yRampa;
        if (al < 0.04) return;
        K.push({ min: [x0 - 13.6, yR - 1.25, 1.1], max: [x0, yR + 1.25, 4.6], tur: 'tir', alfa: al });
        K.push({ min: [x0 - 16.4, yR - 1.25, 0.3], max: [x0 - 13.9, yR + 1.25, 3.6], tur: 'kabin', alfa: al });
        for (const xw of [x0 - 1.5, x0 - 3.2, x0 - 12, x0 - 15.6]) K.push({ min: [xw - 0.5, yR - 1.3, 0], max: [xw + 0.5, yR + 1.3, 1.0], tur: 'teker', alfa: al });
        if (dolu && k === 0) for (let j = 0; j < 4; j++) K.push({ min: [x0 - 2 - j * 1.5, yR - 0.6, 4.6], max: [x0 - 0.9 - j * 1.5, yR + 0.6, 5.5], tur: 'kut', renk: PALET[j % PALET.length], alfa: al });
      };
      tir(0, cyD - Ty, true); tir(P / 2, cyD + Ty, false);
      // hat üzerindeki kutular: içeri (A rampası park hâlindeyken çıkar), dışarı (B rampasına ulaşırken B park hâlinde)
      const Lin = (x1 - xE) + (Ty - 0.95), v = 3, n = Math.max(6, Math.round(Lin / 4.5));
      const yol = (u: number, ic: boolean): V3 => {
        const d = u * Lin, seg = Ty - 0.95;
        if (ic) return d < seg ? [xE, cyD - Ty + d, kh] : [xE + (d - seg), yIn, kh];
        return d < x1 - xE ? [x1 - d, yOut, kh] : [xE, yOut + (d - (x1 - xE)), kh];
      };
      for (let j = 0; j < n; j++) for (const ic of [true, false]) {
        const u = (((t * v) / Lin + j / n + (ic ? 0 : 0.5 / n)) % 1 + 1) % 1, ts = t - (u * Lin) / v, tv = ts + Lin / v;
        if (ic ? park(ts, 0) !== 0 : park(tv, P / 2) !== 0) continue;
        const p = yol(u, ic), h = 0.55;
        K.push({ min: [p[0] - h, p[1] - h, kh], max: [p[0] + h, p[1] + h, kh + 1], tur: 'kut', renk: PALET[(j + (ic ? 0 : 3)) % PALET.length] });
      }
      // bina önündeki şeritlerde kutular zıt yönde
      const boy = ye - ys, nn = Math.max(3, Math.round(boy / 5)), hz = az ? 0 : 2.4;
      for (let j = 0; j < nn; j++) {
        const p1 = ((j / nn) * boy + t * hz) % boy, p2 = ((((j / nn + 0.5 / nn) * boy - t * hz) % boy) + boy) % boy;
        const w1 = (x2 - x1) * 0.62, w2 = (x3 - x2 - 0.25) * 0.62;
        if (ys + p1 < ye - 1.3) K.push({ min: [(x1 + x2) / 2 - w1 / 2, ys + p1, kh], max: [(x1 + x2) / 2 + w1 / 2, ys + p1 + 1.2, kh + 1], tur: 'kut', renk: PALET[j % PALET.length] });
        if (ys + p2 < ye - 1.3) K.push({ min: [(x2 + 0.25 + x3) / 2 - w2 / 2, ys + p2, kh], max: [(x2 + 0.25 + x3) / 2 + w2 / 2, ys + p2 + 1.2, kh + 1], tur: 'kut', renk: PALET[(j + 3) % PALET.length] });
      }
    }

    // sıralama: ayırıcı eksen + topolojik sıra
    const kose = (b: Kutu) => { const p: number[][] = []; for (const x of [b.min[0], b.max[0]]) for (const y of [b.min[1], b.max[1]]) for (const z of [b.min[2], b.max[2]]) p.push(pr([x, y, z])); return p; };
    const bb = K.map((b) => { const p = kose(b); return [Math.min(...p.map((q) => q[0])), Math.min(...p.map((q) => q[1])), Math.max(...p.map((q) => q[0])), Math.max(...p.map((q) => q[1]))]; });
    const once = (A: Kutu, B: Kutu) => {
      for (let k = 0; k < 3; k++) {
        if (A.max[k] <= B.min[k] + EPS) return cam[k] > 0 ? 1 : -1;
        if (B.max[k] <= A.min[k] + EPS) return cam[k] > 0 ? -1 : 1;
      }
      const da = (A.min[0] + A.max[0]) * cam[0] + (A.min[1] + A.max[1]) * cam[1] + (A.min[2] + A.max[2]) * cam[2];
      const db = (B.min[0] + B.max[0]) * cam[0] + (B.min[1] + B.max[1]) * cam[1] + (B.min[2] + B.max[2]) * cam[2];
      return da < db ? 1 : -1;
    };
    const n = K.length, gir = new Array(n).fill(0), cik: number[][] = K.map(() => []);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const a = bb[i], b = bb[j];
      if (a[2] < b[0] || b[2] < a[0] || a[3] < b[1] || b[3] < a[1]) continue;
      if (once(K[i], K[j]) > 0) { cik[i].push(j); gir[j]++; } else { cik[j].push(i); gir[i]++; }
    }
    const sira: number[] = [], kuyruk = gir.map((g, i) => (g ? -1 : i)).filter((i) => i >= 0);
    while (kuyruk.length) { const i = kuyruk.shift()!; sira.push(i); for (const j of cik[i]) if (--gir[j] === 0) kuyruk.push(j); }
    if (sira.length < n) { const v = new Set(sira); for (let i = 0; i < n; i++) if (!v.has(i)) sira.push(i); }
    const N: V3[] = [[0, -1, 0], [0, 1, 0], [-1, 0, 0], [1, 0, 0], [0, 0, -1], [0, 0, 1]];
    const RENK: Record<string, string[]> = { raf: T.raf, ray: T.ray, srm: T.srm, ara: T.ara, kon: T.kon, celik: T.celik, kap: T.kap, tir: T.tir, kabin: T.kabin, teker: ['#212529', '#343a40', '#495057'] };
    const KENAR: Record<string, string> = { raf: T.rafK, kon: T.konRulo, kap: T.kapCizgi, celik: 'rgba(0,0,0,.25)' };
    for (const i of sira) {
      const b = K[i], [x0, y0, z0] = b.min, [x1b, y1, z1] = b.max, rr = RENK[b.tur];
      const Y: V3[][] = [
        [[x0, y0, z0], [x1b, y0, z0], [x1b, y0, z1], [x0, y0, z1]], [[x0, y1, z0], [x1b, y1, z0], [x1b, y1, z1], [x0, y1, z1]],
        [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [[x1b, y0, z0], [x1b, y1, z0], [x1b, y1, z1], [x1b, y0, z1]],
        [[x0, y0, z0], [x1b, y0, z0], [x1b, y1, z0], [x0, y1, z0]], [[x0, y0, z1], [x1b, y0, z1], [x1b, y1, z1], [x0, y1, z1]],
      ];
      ctx.globalAlpha = (b.alfa ?? 1) * gA;
      for (let f = 0; f < 6; f++) {
        const nn = N[f]; if (nn[0] * cam[0] + nn[1] * cam[1] + nn[2] * cam[2] <= 0) continue;
        poli(Y[f].map(pr));
        const ii = f === 5 ? 0 : Math.abs(nn[0] * 0.8 + nn[1] * -0.6) > 0.5 ? 1 : 2;
        ctx.fillStyle = b.renk || (rr ? rr[ii] : PALET[0]); ctx.fill();
        ctx.strokeStyle = KENAR[b.tur] || 'rgba(0,0,0,.3)'; ctx.lineWidth = b.tur === 'raf' ? 0.8 : 0.45; ctx.stroke();
        if (b.yuz) { const a = ctx.globalAlpha; b.yuz(f, ctx); ctx.globalAlpha = a; }
      }
    }
    ctx.globalAlpha = 1;

    // ışık: koridor hatları, makine ışıması ve tepe lambası, zerreler (çalışırken)
    if (isliyor || az) {
      const gA2 = gA * (az ? 1 : ara(tc, 29, 30.5));
      ctx.globalCompositeOperation = koyu ? 'lighter' : 'source-over';
      s.koridorlar.forEach((yc, i) => {
        ctx.beginPath(); cizgi([0, yc, s.Hr + 0.4], [s.L, yc, s.Hr + 0.4]);
        ctx.strokeStyle = `rgba(${T.hat},${(0.45 + (az ? 0.2 : 0.25 * Math.sin(t * 2.2 + i))) * gA2})`; ctx.lineWidth = 2; ctx.stroke();
      });
      const rg = Math.max(6, sc * 3.2);
      for (const [x, y, z, zt, i] of isik) {
        const p = pr([x, y, z]), g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], rg);
        g.addColorStop(0, `rgba(255,212,59,${(koyu ? 0.75 : 0.5) * gA2})`); g.addColorStop(1, 'rgba(255,212,59,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - rg, p[1] - rg, 2 * rg, 2 * rg);
        const yan = az ? 1 : 0.5 + 0.5 * Math.sin(t * 5 + i * 1.3), b = pr([x - 0.7, y, zt + 0.15]), r2 = rg * 0.55;
        const g2 = ctx.createRadialGradient(b[0], b[1], 0, b[0], b[1], r2); g2.addColorStop(0, `rgba(255,80,80,${0.9 * yan * gA2})`); g2.addColorStop(1, 'rgba(255,80,80,0)'); ctx.fillStyle = g2; ctx.fillRect(b[0] - r2, b[1] - r2, 2 * r2, 2 * r2);
      }
      if (T.zerre) for (const [zx, zy, zz, hz, ph] of ZER) {
        const z = (zz * (s.H + 8) + t * hz * 1.6) % (s.H + 8), p = pr([xE + zx * (s.L - xE), zy * s.W, z]), a = (0.35 + 0.35 * Math.sin(t * 2 + ph * 6)) * gA2;
        ctx.fillStyle = ph > 0.5 ? `rgba(103,232,249,${a})` : `rgba(240,101,149,${a})`; ctx.fillRect(p[0], p[1], 1.6, 1.6);
      }
      ctx.globalCompositeOperation = 'source-over';
    }

    // koridor numaraları (cephe kapanırken gizli) ve ölçüler
    ctx.font = '700 10px ui-monospace, SFMono-Regular, Menlo, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const numA = (1 - ara(tc, 21, 22)) + (isliyor ? ara(tc, 29, 30) : 0);
    if (numA > 0.02) {
      ctx.globalAlpha = Math.min(1, numA) * gA; let onceki: number[] | null = null;
      s.koridorlar.forEach((yc, i) => {
        const p = pr([-Lf * 0.15, yc, 0]); if (onceki && Math.hypot(p[0] - onceki[0], p[1] - onceki[1]) < 15 && i < s.koridorlar.length - 1) return; onceki = p;
        ctx.fillStyle = T.yaziK; ctx.beginPath(); ctx.arc(p[0], p[1], 7, 0, 7); ctx.fill(); ctx.strokeStyle = `rgb(${T.hat})`; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = T.yazi; ctx.fillText(String(i + 1), p[0], p[1] + 0.5);
      });
      ctx.globalAlpha = 1;
    }
    const yazi = (p0: number[], m: string) => { const hw = ctx.measureText(m).width / 2 + 4, p = [Math.min(W - hw, Math.max(hw, p0[0])), Math.min(Hc - 8, Math.max(8, p0[1]))]; ctx.lineWidth = 3; ctx.strokeStyle = T.yaziK; ctx.strokeText(m, p[0], p[1]); ctx.fillStyle = T.yazi; ctx.fillText(m, p[0], p[1]); };
    const yN = cam[1] > 0 ? s.W : 0, xN = cam[0] > 0 ? s.L : xb0, dy = cam[1] > 0 ? 3 : -3, dx = cam[0] > 0 ? 3 : -3;
    yazi(pr([(s.L + xb0) / 2, yN + dy, 0]), s.etiket.L);
    yazi(pr([xN + dx, s.W / 2, 0]), s.etiket.W);
    const hk = pr([cam[0] > 0 ? xb0 : s.L, cam[1] > 0 ? s.W : 0, s.H * 0.6]); yazi([hk[0] + (hk[0] < W / 2 ? -22 : 22), hk[1]], s.etiket.H);
  }

  let son = 0;
  const dongu = cizim((now) => { if (now - son < 31) return; son = now; const a0 = performance.now(); ciz(now); (window as any).__d3ms = performance.now() - a0; });
  const boyut = () => { const r = cv.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W = r.width; Hc = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(Hc * dpr); if (!gorunur || az) ciz(performance.now()); };
  new ResizeObserver(boyut).observe(cv);
  new IntersectionObserver(([e]) => { gorunur = e.isIntersecting; if (gorunur && !az && S) dongu.basla(); else dongu.dur(); }).observe(cv);
  const temaDegisti = () => { koyu = temaKoyu(); if (S) ciz(performance.now()); };
  new MutationObserver(temaDegisti).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', temaDegisti);
  return {
    guncelle(s: Sahne | null) {
      const yeni = !S && s;
      S = s;
      if (!s) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); dongu.dur(); return; }
      if (yeni) t0 = performance.now(); // ilk çizimde kurulum baştan başlar
      ciz(performance.now());
      if (gorunur && !az) dongu.basla();
    },
  };
}
