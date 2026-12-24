// ASRS aracındaki depo şeması: tuvalde ortografik 3B sahne. Yavaşça 360° döner, koridorlarda istif makineleri
// gidip gelir, önde açık alandaki konveyörde kutular iki yöne akar. Kutular eksene paralel; çizim sırası
// ayırıcı eksenle bulunur (ekranda çakışan iki kutudan kameraya yakın olanı sonra çizilir).
// Hız: yalnız ekrandayken ve kare.ts cizim() ile döner; hareket azaltma tercihinde tek kare çizilir.
import { cizim } from './kare';

export type Sahne = {
  L: number; W: number; H: number; Hr: number; K: number; d: number; goz: number;
  bloklar: number[][]; koridorlar: number[]; a: number; y0: number;
  etiket: { L: string; W: string; H: string };
};
type V3 = [number, number, number];
type Kutu = { min: V3; max: V3; tur: string; renk?: string; yuz?: (f: number, c: CanvasRenderingContext2D, pr: (p: V3) => number[]) => void };

const EPS = 1e-6;

export function depo3b(cv: HTMLCanvasElement) {
  const ctx = cv.getContext('2d')!;
  const az = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let S: Sahne | null = null, gorunur = false, W = 0, Hc = 0, dpr = 1, t0 = performance.now();

  // Sabit, koyu sahne paleti: tema ne olursa olsun koyu zemin üstünde canlı renkler
  const PAL = {
    raf: ['#24418f', '#1c3474', '#2f56b8'], kiris: '#ff9f1c', dikme: '#7aa2ff',
    ray: ['#22d3ee', '#0ea5c6', '#67e8f9'], srm: ['#ffd43b', '#f59f00', '#ffe066'], ara: ['#ff6b6b', '#e03131', '#ff8787'],
    kon: ['#2b3445', '#1f2633', '#3a465c'], palet: ['#ff922b', '#20c997', '#f06595', '#4dabf7', '#fab005', '#845ef7', '#51cf66'],
  };
  // Havada yükselen ışık zerreleri: konumlar bir kez üretilir
  const ZER = Array.from({ length: 46 }, (_, i) => { const r = (k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); }; return [r(1), r(2), r(3), 0.4 + r(4) * 0.9, r(5)]; });

  let olc = 0;
  function ciz(now: number) {
    if (!S || !W) return;
    const s = S, t = (now - t0) / 1000;
    const th = az ? -0.62 : -0.62 + (t * 2 * Math.PI) / 60, ep = 0.95; // yaw (60 sn'de bir tur), yükseklik açısı (~54°): koridorların içi görünsün
    const st = Math.sin(th), ct = Math.cos(th), se = Math.sin(ep), ce = Math.cos(ep);
    const cam: V3 = [-st * ce, -ct * ce, se]; // sahneden kameraya
    const Lf = Math.min(18, Math.max(6, s.L * 0.1)); // önde açık alan (konveyör)
    const cx = (s.L - Lf) / 2, cy = s.W / 2, cz = s.H / 2;
    // Ölçek her karede o açıdaki izdüşüme göre: bina boyuna bakarken yaklaşır, yandan bakarken uzaklaşır (yumuşatılmış)
    const ham = (p: V3) => { const x = p[0] - cx, y = p[1] - cy, z = p[2] - cz; return [x * ct - y * st, -(x * st * se + y * ct * se + z * ce)]; };
    const ks: number[][] = []; for (const x of [-Lf, s.L]) for (const y of [0, s.W]) for (const z of [0, s.H]) ks.push(ham([x, y, z]));
    const bx = [Math.min(...ks.map((q) => q[0])), Math.max(...ks.map((q) => q[0]))], by = [Math.min(...ks.map((q) => q[1])), Math.max(...ks.map((q) => q[1]))];
    const hedef = Math.min((W - 30) / (bx[1] - bx[0]), (Hc - 40) / (by[1] - by[0]));
    olc = olc && !az ? olc + (hedef - olc) * 0.08 : hedef;
    const sc = olc, ox = W / 2 - ((bx[0] + bx[1]) / 2) * sc, oy = Hc / 2 + 2 - ((by[0] + by[1]) / 2) * sc;
    const pr = (p: V3) => { const q = ham(p); return [ox + q[0] * sc, oy + q[1] * sc]; };
    const poli = (q: number[][]) => { ctx.beginPath(); q.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // arka plan: gece mavisi degrade, yavaş gezen iki renkli ışık, ince tarama çizgileri
    const bg = ctx.createLinearGradient(0, 0, W, Hc); bg.addColorStop(0, '#070b1d'); bg.addColorStop(0.55, '#0b1d33'); bg.addColorStop(1, '#14102e');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, Hc);
    ctx.globalCompositeOperation = 'lighter';
    for (const [fx, fy, rr, c] of [[0.3 + 0.15 * Math.sin(t / 7), 0.35 + 0.1 * Math.cos(t / 9), 0.7, '34,211,238'], [0.75 + 0.1 * Math.cos(t / 8), 0.7 + 0.1 * Math.sin(t / 6), 0.6, '240,101,149']] as [number, number, number, string][]) {
      const g = ctx.createRadialGradient(fx * W, fy * Hc, 0, fx * W, fy * Hc, rr * Math.max(W, Hc)); g.addColorStop(0, `rgba(${c},.20)`); g.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, Hc);
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(255,255,255,.025)'; for (let y = (t * 12) % 4; y < Hc; y += 4) ctx.fillRect(0, y, W, 1);
    // zemin: koyu döşeme, camgöbeği ızgara, koridor şeritleri ve numaraları
    const zem = [[-Lf, 0], [s.L, 0], [s.L, s.W], [-Lf, s.W]].map(([x, y]) => pr([x, y, 0]));
    poli(zem); ctx.fillStyle = 'rgba(14,30,54,.92)'; ctx.fill(); ctx.strokeStyle = 'rgba(103,232,249,.55)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.beginPath(); ctx.strokeStyle = 'rgba(103,232,249,.13)'; ctx.lineWidth = 0.5;
    for (let x = 0; x < s.L; x += 5) { const a = pr([x, 0, 0]), b = pr([x, s.W, 0]); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
    for (let y = 5; y < s.W; y += 5) { const a = pr([-Lf, y, 0]), b = pr([s.L, y, 0]); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
    ctx.stroke();
    s.koridorlar.forEach((yc) => {
      poli([pr([-Lf * 0.3, yc - s.a / 2, 0]), pr([s.L, yc - s.a / 2, 0]), pr([s.L, yc + s.a / 2, 0]), pr([-Lf * 0.3, yc + s.a / 2, 0])]);
      ctx.fillStyle = 'rgba(34,211,238,.16)'; ctx.fill();
      const a = pr([-Lf * 0.3, yc, 0.02]), b = pr([s.L, yc, 0.02]);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.setLineDash([5, 6]); ctx.lineDashOffset = az ? 0 : -t * 14; ctx.strokeStyle = 'rgba(103,232,249,.7)'; ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
    });

    // kutular
    const K: Kutu[] = [];
    const kat = Math.max(1, s.K), adimK = Math.max(1, Math.ceil(kat / 24));
    s.bloklar.forEach(([ya, yb], bi) => {
      K.push({ min: [0, ya, 0], max: [s.L, yb, s.Hr], tur: 'raf', yuz: (f, c) => {
        c.beginPath();
        if (f === 0 || f === 1) { // uzun yüz (y−, y+): katlar ve göz dikmeleri
          const y = f === 0 ? ya : yb;
          const gs = Math.max(s.goz, s.goz * Math.ceil(3 / Math.max(0.01, s.goz * sc)));
          for (let x = gs; x < s.L - 0.1; x += gs) { const a = pr([x, y, 0]), b = pr([x, y, s.Hr]); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); }
          c.strokeStyle = PAL.dikme; c.globalAlpha = 0.55; c.lineWidth = 0.5; c.stroke();
          c.beginPath();
          for (let k = adimK; k < kat; k += adimK) { const z = (s.Hr * k) / kat, a = pr([0, y, z]), b = pr([s.L, y, z]); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); }
          c.strokeStyle = PAL.kiris; c.globalAlpha = 0.8; c.lineWidth = 0.6; c.stroke(); c.globalAlpha = 1;
        } else if (f === 2 || f === 3) { // uç yüz (x−, x+): hücreler ve paletler
          const x = f === 2 ? 0 : s.L, cw = (yb - ya) / s.d;
          const pal: number[][][] = [];
          for (let j = 0; j < s.d; j++) for (let k = 0; k < kat; k += adimK) {
            const z0 = (s.Hr * k) / kat, z1 = (s.Hr * Math.min(kat, k + adimK)) / kat;
            if ((bi * 7 + j * 13 + k * 29 + (f === 3 ? 5 : 0)) % 23 > 2) { const ia = ya + j * cw + cw * 0.12, ib = ya + (j + 1) * cw - cw * 0.12, zz = z0 + (z1 - z0) * 0.12, zt = z0 + (z1 - z0) * 0.72; pal.push([pr([x, ia, zz]), pr([x, ib, zz]), pr([x, ib, zt]), pr([x, ia, zt])]); }
            if (k) { const a = pr([x, ya, z0]), b = pr([x, yb, z0]); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); }
          }
          for (let j = 1; j < s.d; j++) { const a = pr([x, ya + j * cw, 0]), b = pr([x, ya + j * cw, s.Hr]); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); }
          c.strokeStyle = PAL.kiris; c.lineWidth = 0.5; c.stroke();
          pal.forEach((q, n) => { c.beginPath(); c.moveTo(q[0][0], q[0][1]); c.lineTo(q[1][0], q[1][1]); c.lineTo(q[2][0], q[2][1]); c.lineTo(q[3][0], q[3][1]); c.closePath(); c.fillStyle = PAL.palet[(n * 5 + bi * 3) % PAL.palet.length]; c.fill(); });
        } else if (f === 5) { // üst: en üst kattaki renkli paletler ve göz çizgileri
          const gs = Math.max(s.goz, s.goz * Math.ceil(4 / Math.max(0.01, s.goz * sc))), m = Math.min(0.35, gs * 0.12), cw = (yb - ya) / s.d;
          let n = 0;
          for (let x = 0; x < s.L - gs * 0.5; x += gs) for (let j = 0; j < s.d; j++, n++) {
            if ((n * 7 + bi * 11) % 9 === 0) continue;
            const q = [pr([x + m, ya + j * cw + m, s.Hr]), pr([x + gs - m, ya + j * cw + m, s.Hr]), pr([x + gs - m, ya + (j + 1) * cw - m, s.Hr]), pr([x + m, ya + (j + 1) * cw - m, s.Hr])];
            c.beginPath(); c.moveTo(q[0][0], q[0][1]); q.slice(1).forEach((p) => c.lineTo(p[0], p[1])); c.closePath(); c.fillStyle = PAL.palet[(n * 3 + bi) % PAL.palet.length]; c.globalAlpha = 0.75; c.fill(); c.globalAlpha = 1;
          }
          c.beginPath();
          for (let x = gs; x < s.L - 0.1; x += gs) { const a = pr([x, ya, s.Hr]), b = pr([x, yb, s.Hr]); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); }
          c.strokeStyle = 'rgba(255,159,28,.45)'; c.lineWidth = 0.45; c.stroke();
        }
      } });
    });
    // koridor: tavan kılavuz rayı ve istif makinesi
    const isik: number[][] = []; // [x, y, z] taşıyıcı konumları: ışıma efekti için
    s.koridorlar.forEach((yc, i) => {
      const hw = Math.max(0.08, s.a * 0.08);
      K.push({ min: [0, yc - hw, s.Hr], max: [s.L, yc + hw, s.Hr + 0.25], tur: 'ray' });
      const T = 16 + (i % 3) * 4.5, ph = i * 1.7;
      const u = az ? 0.15 + 0.12 * (i % 4) : 0.5 - 0.5 * Math.cos((2 * Math.PI * t) / T + ph);
      const xs = 1.2 + u * (s.L - 2.4);
      const v = az ? 0.3 + 0.12 * (i % 3) : 0.5 - 0.5 * Math.cos((2 * Math.PI * t) / (T * 0.55) + ph * 1.3);
      isik.push([xs + 0.7, yc, 0.7 + v * (s.Hr - 2.2) + 0.2, s.Hr + 0.5, i]);
      const mw = Math.max(0.25, s.a * 0.22), bw = s.a * 0.44, zc = 0.7 + v * (s.Hr - 2.2), ch = Math.max(0.5, Math.min(1.1, s.Hr / kat * 0.4));
      K.push({ min: [xs - 1.8, yc - bw, 0], max: [xs + 1.8, yc + bw, 0.8], tur: 'srm' });
      K.push({ min: [xs - 0.45, yc - mw, 0.55], max: [xs - 0.45 + 2 * mw, yc + mw, s.Hr], tur: 'srm' });
      K.push({ min: [xs - 1.2, yc - bw, s.Hr], max: [xs + 1.2, yc + bw, s.Hr + 0.5], tur: 'srm' });
      K.push({ min: [xs - 0.05, yc - bw * 1.05, zc], max: [xs + 1.4, yc + bw * 1.05, zc + 0.35], tur: 'ara' });
      if (Math.sin((2 * Math.PI * t) / (T * 0.55) + ph * 1.3) > -0.2 || az) K.push({ min: [xs + 0.1, yc - bw * 0.85, zc + 0.35], max: [xs + 1.3, yc + bw * 0.85, zc + 0.35 + Math.max(ch, 1.1)], tur: 'yuk', renk: PAL.palet[(i * 3 + Math.floor(t / T)) % PAL.palet.length] });
    });
    // önde konveyör: enine iki şerit (kutular zıt yönde) ve her koridora besleme kolu
    const kh = 0.85, x1 = -Lf * 0.86, x2 = -Lf * 0.58, x3 = -Lf * 0.3, ys = Math.max(0.5, s.y0), ye = s.W - ys;
    if (s.koridorlar.length) {
      K.push({ min: [x1, ys, 0], max: [x2, ye, kh], tur: 'kon' });
      K.push({ min: [x2 + 0.25, ys, 0], max: [x3, ye, kh], tur: 'kon' });
      s.koridorlar.forEach((yc) => K.push({ min: [x3 + 0.25, yc - s.a * 0.3, 0], max: [-0.2, yc + s.a * 0.3, kh], tur: 'kon' }));
      const boy = ye - ys, n = Math.max(3, Math.round(boy / 6)), hz = az ? 0 : 2.4;
      for (let j = 0; j < n; j++) {
        const p1 = ((j / n) * boy + t * hz) % boy, p2 = ((j / n + 0.5 / n) * boy - t * hz) % boy;
        const ya1 = ys + p1, ya2 = ys + ((p2 % boy) + boy) % boy, w1 = (x2 - x1) * 0.62, w2 = (x3 - x2 - 0.25) * 0.62;
        if (ya1 < ye - 1.3) K.push({ min: [(x1 + x2) / 2 - w1 / 2, ya1, kh], max: [(x1 + x2) / 2 + w1 / 2, ya1 + 1.2, kh + 1], tur: 'kut', renk: PAL.palet[j % PAL.palet.length] });
        if (ya2 < ye - 1.3) K.push({ min: [(x2 + 0.25 + x3) / 2 - w2 / 2, ya2, kh], max: [(x2 + 0.25 + x3) / 2 + w2 / 2, ya2 + 1.2, kh + 1], tur: 'kut', renk: PAL.palet[(j + 3) % PAL.palet.length] });
      }
    }
    // ekran sınırları ve sıralama (ayırıcı eksen + topolojik sıra)
    const kose = (b: Kutu) => { const p: number[][] = []; for (const x of [b.min[0], b.max[0]]) for (const y of [b.min[1], b.max[1]]) for (const z of [b.min[2], b.max[2]]) p.push(pr([x, y, z])); return p; };
    const bb = K.map((b) => { const p = kose(b); return [Math.min(...p.map((q) => q[0])), Math.min(...p.map((q) => q[1])), Math.max(...p.map((q) => q[0])), Math.max(...p.map((q) => q[1]))]; });
    const once = (A: Kutu, B: Kutu) => { // A, B'den önce çizilmeli mi (A uzakta mı)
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
    if (sira.length < n) for (let i = 0; i < n; i++) if (!sira.includes(i)) sira.push(i); // döngü olursa kalanlar
    // yüzler: 0 y−, 1 y+, 2 x−, 3 x+, 4 z−, 5 z+
    const N: V3[] = [[0, -1, 0], [0, 1, 0], [-1, 0, 0], [1, 0, 0], [0, 0, -1], [0, 0, 1]];
    for (const i of sira) {
      const b = K[i], [x0, y0, z0] = b.min, [x1b, y1, z1] = b.max, rr = (PAL as any)[b.tur === 'yuk' || b.tur === 'kut' ? 'palet' : b.tur] as string[];
      const Y: V3[][] = [
        [[x0, y0, z0], [x1b, y0, z0], [x1b, y0, z1], [x0, y0, z1]], [[x0, y1, z0], [x1b, y1, z0], [x1b, y1, z1], [x0, y1, z1]],
        [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [[x1b, y0, z0], [x1b, y1, z0], [x1b, y1, z1], [x1b, y0, z1]],
        [[x0, y0, z0], [x1b, y0, z0], [x1b, y1, z0], [x0, y1, z0]], [[x0, y0, z1], [x1b, y0, z1], [x1b, y1, z1], [x0, y1, z1]],
      ];
      for (let f = 0; f < 6; f++) {
        const nn = N[f]; if (nn[0] * cam[0] + nn[1] * cam[1] + nn[2] * cam[2] <= 0) continue;
        const q = Y[f].map(pr);
        ctx.beginPath(); q.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
        const isik = f === 5 ? 0 : Math.abs(nn[0] * 0.8 + nn[1] * -0.6) > 0.5 ? 1 : 2;
        ctx.fillStyle = b.renk || rr[isik]; if (b.tur === 'raf') ctx.globalAlpha = 0.88; ctx.fill(); ctx.globalAlpha = 1;
        ctx.strokeStyle = b.tur === 'raf' ? 'rgba(122,162,255,.9)' : b.tur === 'kon' ? 'rgba(103,232,249,.35)' : 'rgba(0,0,0,.35)'; ctx.lineWidth = b.tur === 'raf' ? 0.8 : 0.45; ctx.stroke();
        if (b.yuz) b.yuz(f, ctx, pr);
      }
    }
    // ışık efektleri: tarama düzlemi, makine ışıması ve tepe lambaları, yükselen zerreler
    ctx.globalCompositeOperation = 'lighter';
    if (!az) {
      const xs = ((t * 9) % (s.L + Lf + 20)) - Lf - 10;
      const q = [pr([xs, 0, 0]), pr([xs, s.W, 0]), pr([xs, s.W, s.Hr + 1]), pr([xs, 0, s.Hr + 1])];
      poli(q); ctx.fillStyle = 'rgba(103,232,249,.09)'; ctx.fill(); ctx.strokeStyle = 'rgba(103,232,249,.5)'; ctx.lineWidth = 1; ctx.stroke();
    }
    s.koridorlar.forEach((yc, i) => { // koridor ekseninde, rafların üstünde nabız gibi atan ışık hattı
      const a = pr([0, yc, s.Hr + 0.4]), b = pr([s.L, yc, s.Hr + 0.4]);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.strokeStyle = `rgba(34,211,238,${0.45 + (az ? 0.2 : 0.25 * Math.sin(t * 2.2 + i))})`; ctx.lineWidth = 2.2; ctx.stroke();
    });
    const rg = Math.max(6, sc * 3.2);
    for (const [x, y, z, zt, i] of isik) {
      const p = pr([x, y, z]), g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], rg);
      g.addColorStop(0, 'rgba(255,212,59,.75)'); g.addColorStop(1, 'rgba(255,212,59,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - rg, p[1] - rg, 2 * rg, 2 * rg);
      const yan = az ? 1 : 0.5 + 0.5 * Math.sin(t * 5 + i * 1.3), b = pr([x - 0.7, y, zt + 0.15]), r2 = rg * 0.55;
      const g2 = ctx.createRadialGradient(b[0], b[1], 0, b[0], b[1], r2); g2.addColorStop(0, `rgba(255,80,80,${0.9 * yan})`); g2.addColorStop(1, 'rgba(255,80,80,0)'); ctx.fillStyle = g2; ctx.fillRect(b[0] - r2, b[1] - r2, 2 * r2, 2 * r2);
    }
    for (const [zx, zy, zz, hz, ph] of ZER) {
      const z = ((zz * (s.H + 8) + t * hz * 1.6) % (s.H + 8)), p = pr([-Lf + zx * (s.L + Lf), zy * s.W, z]), a = 0.35 + 0.35 * Math.sin(t * 2 + ph * 6);
      ctx.fillStyle = ph > 0.5 ? `rgba(103,232,249,${a})` : `rgba(240,101,149,${a})`; ctx.fillRect(p[0], p[1], 1.6, 1.6);
    }
    ctx.globalCompositeOperation = 'source-over';
    // koridor numaraları: önde açık alanda
    ctx.font = '700 10px ui-monospace, SFMono-Regular, Menlo, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    let onceki: number[] | null = null;
    s.koridorlar.forEach((yc, i) => { const p = pr([-Lf * 0.15, yc, 0]); if (onceki && Math.hypot(p[0] - onceki[0], p[1] - onceki[1]) < 15 && i < s.koridorlar.length - 1) return; onceki = p; ctx.fillStyle = 'rgba(7,11,29,.75)'; ctx.beginPath(); ctx.arc(p[0], p[1], 7, 0, 7); ctx.fill(); ctx.strokeStyle = '#67e8f9'; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = '#e0fbff'; ctx.fillText(String(i + 1), p[0], p[1] + 0.5); });
    // ölçüler: kameraya yakın zemin kenarlarında
    ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const yazi = (p0: number[], m: string) => { const hw = ctx.measureText(m).width / 2 + 4, p = [Math.min(W - hw, Math.max(hw, p0[0])), Math.min(Hc - 8, Math.max(8, p0[1]))]; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(7,11,29,.9)'; ctx.strokeText(m, p[0], p[1]); ctx.fillStyle = '#ffd43b'; ctx.fillText(m, p[0], p[1]); };
    const yN = cam[1] > 0 ? s.W : 0, xN = cam[0] > 0 ? s.L : -Lf, dy = cam[1] > 0 ? 3 : -3, dx = cam[0] > 0 ? 3 : -3;
    yazi(pr([(s.L - Lf) / 2, yN + dy, 0]), s.etiket.L);
    yazi(pr([xN + dx, s.W / 2, 0]), s.etiket.W);
    const hk = pr([cam[0] > 0 ? -Lf : s.L, cam[1] > 0 ? s.W : 0, s.H * 0.6]); yazi([hk[0] + (hk[0] < W / 2 ? -22 : 22), hk[1]], s.etiket.H);
  }

  let son = 0;
  const dongu = cizim((now) => { if (now - son < 31) return; son = now; const a0 = performance.now(); ciz(now); (window as any).__d3ms = performance.now() - a0; });
  const boyut = () => { const r = cv.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W = r.width; Hc = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(Hc * dpr); if (!gorunur || az) ciz(performance.now()); };
  new ResizeObserver(boyut).observe(cv);
  new IntersectionObserver(([e]) => { gorunur = e.isIntersecting; if (gorunur && !az && S) dongu.basla(); else dongu.dur(); }).observe(cv);
  return {
    guncelle(s: Sahne | null) {
      S = s;
      if (!s) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); dongu.dur(); return; }
      ciz(performance.now());
      if (gorunur && !az) dongu.basla();
    },
  };
}
