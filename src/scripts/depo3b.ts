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
const rgb = (el: HTMLElement, v: string) => { const t = document.createElement('i'); t.style.color = v; el.appendChild(t); const c = getComputedStyle(t).color; t.remove(); const m = c.match(/[\d.]+/g) || ['0', '0', '0']; return [+m[0], +m[1], +m[2]]; };
const karis = (a: number[], b: number[], t: number) => `rgb(${Math.round(a[0] + (b[0] - a[0]) * t)},${Math.round(a[1] + (b[1] - a[1]) * t)},${Math.round(a[2] + (b[2] - a[2]) * t)})`;

export function depo3b(cv: HTMLCanvasElement) {
  const ctx = cv.getContext('2d')!;
  const az = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let S: Sahne | null = null, gorunur = false, W = 0, Hc = 0, dpr = 1, t0 = performance.now();
  let renk: Record<string, number[]> = {};
  const renkAl = () => { const f = cv.parentElement!; renk = { ink: rgb(f, 'var(--ink)'), paper: rgb(f, 'var(--paper-2)'), acc: rgb(f, 'var(--acc)'), ink2: rgb(f, 'var(--ink-2)') }; };

  function ciz(now: number) {
    if (!S || !W) return;
    const s = S, t = (now - t0) / 1000;
    const th = az ? -0.62 : -0.62 + (t * 2 * Math.PI) / 60, ep = 0.62; // yaw (60 sn'de bir tur), yükseklik açısı (~36°)
    const st = Math.sin(th), ct = Math.cos(th), se = Math.sin(ep), ce = Math.cos(ep);
    const cam: V3 = [-st * ce, -ct * ce, se]; // sahneden kameraya
    const Lf = Math.min(18, Math.max(6, s.L * 0.1)); // önde açık alan (konveyör)
    const cx = (s.L - Lf) / 2, cy = s.W / 2, cz = s.H / 2;
    const R = Math.hypot(s.L + Lf, s.W) / 2;
    const sc = Math.min((W - 24) / (2 * R), (Hc - 34) / (2 * R * se + s.H * ce));
    const ox = W / 2, oy = Hc / 2 + 2;
    const pr = (p: V3) => { const x = p[0] - cx, y = p[1] - cy, z = p[2] - cz; return [ox + (x * ct - y * st) * sc, oy - (x * st * se + y * ct * se + z * ce) * sc]; };
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, Hc);
    const { ink, paper, acc, ink2 } = renk;
    const yuzRenk: Record<string, string[]> = {
      raf: [karis(paper, ink, 0.07), karis(paper, ink, 0.16), karis(paper, ink, 0.24)],
      ray: [karis(acc, paper, 0.45), karis(acc, paper, 0.35), karis(acc, paper, 0.3)],
      srm: [karis(acc, paper, 0.0), karis(acc, ink, 0.12), karis(acc, ink, 0.3)],
      ara: [karis(ink, paper, 0.25), karis(ink, paper, 0.1), ink.length ? karis(ink, paper, 0) : '#000'],
      yuk: [karis(acc, paper, 0.55), karis(acc, paper, 0.4), karis(acc, paper, 0.28)],
      kon: [karis(paper, ink, 0.22), karis(paper, ink, 0.32), karis(paper, ink, 0.42)],
      kut: [karis(acc, paper, 0.35), karis(acc, paper, 0.18), karis(acc, ink, 0.05)],
    };
    // zemin
    const zem = [[-Lf, 0], [s.L, 0], [s.L, s.W], [-Lf, s.W]].map(([x, y]) => pr([x, y, 0]));
    ctx.beginPath(); zem.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath();
    ctx.fillStyle = karis(paper, ink, 0.05); ctx.fill(); ctx.strokeStyle = karis(paper, ink, 0.3); ctx.lineWidth = 0.6; ctx.stroke();
    ctx.beginPath(); ctx.strokeStyle = karis(paper, ink, 0.12); ctx.lineWidth = 0.5;
    for (let x = 10; x < s.L; x += 10) { const a = pr([x, 0, 0]), b = pr([x, s.W, 0]); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
    ctx.stroke();

    // kutular
    const K: Kutu[] = [];
    const kat = Math.max(1, s.K), adimK = Math.max(1, Math.ceil(kat / 24));
    s.bloklar.forEach(([ya, yb], bi) => {
      K.push({ min: [0, ya, 0], max: [s.L, yb, s.Hr], tur: 'raf', yuz: (f, c) => {
        c.beginPath();
        if (f === 0 || f === 1) { // uzun yüz (y−, y+): katlar ve göz dikmeleri
          const y = f === 0 ? ya : yb;
          for (let k = adimK; k < kat; k += adimK) { const z = (s.Hr * k) / kat, a = pr([0, y, z]), b = pr([s.L, y, z]); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); }
          const gs = Math.max(s.goz, s.goz * Math.ceil(3 / Math.max(0.01, s.goz * sc)));
          for (let x = gs; x < s.L - 0.1; x += gs) { const a = pr([x, y, 0]), b = pr([x, y, s.Hr]); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); }
          c.strokeStyle = karis(paper, ink, 0.4); c.lineWidth = 0.45; c.stroke();
        } else if (f === 2 || f === 3) { // uç yüz (x−, x+): hücreler ve paletler
          const x = f === 2 ? 0 : s.L, cw = (yb - ya) / s.d;
          const pal: number[][][] = [];
          for (let j = 0; j < s.d; j++) for (let k = 0; k < kat; k += adimK) {
            const z0 = (s.Hr * k) / kat, z1 = (s.Hr * Math.min(kat, k + adimK)) / kat;
            if ((bi * 7 + j * 13 + k * 29 + (f === 3 ? 5 : 0)) % 23 > 2) { const ia = ya + j * cw + cw * 0.12, ib = ya + (j + 1) * cw - cw * 0.12, zz = z0 + (z1 - z0) * 0.12, zt = z0 + (z1 - z0) * 0.72; pal.push([pr([x, ia, zz]), pr([x, ib, zz]), pr([x, ib, zt]), pr([x, ia, zt])]); }
            if (k) { const a = pr([x, ya, z0]), b = pr([x, yb, z0]); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); }
          }
          for (let j = 1; j < s.d; j++) { const a = pr([x, ya + j * cw, 0]), b = pr([x, ya + j * cw, s.Hr]); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); }
          c.strokeStyle = karis(paper, ink, 0.45); c.lineWidth = 0.45; c.stroke();
          c.beginPath(); for (const q of pal) { c.moveTo(q[0][0], q[0][1]); c.lineTo(q[1][0], q[1][1]); c.lineTo(q[2][0], q[2][1]); c.lineTo(q[3][0], q[3][1]); c.closePath(); }
          c.fillStyle = karis(acc, paper, 0.6); c.fill();
        } else if (f === 5) { // üst: göz çizgileri
          const gs = Math.max(s.goz, s.goz * Math.ceil(4 / Math.max(0.01, s.goz * sc)));
          for (let x = gs; x < s.L - 0.1; x += gs) { const a = pr([x, ya, s.Hr]), b = pr([x, yb, s.Hr]); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); }
          c.strokeStyle = karis(paper, ink, 0.28); c.lineWidth = 0.4; c.stroke();
        }
      } });
    });
    // koridor: tavan kılavuz rayı ve istif makinesi
    s.koridorlar.forEach((yc, i) => {
      const hw = Math.max(0.08, s.a * 0.08);
      K.push({ min: [0, yc - hw, s.Hr], max: [s.L, yc + hw, s.Hr + 0.25], tur: 'ray' });
      const T = 16 + (i % 3) * 4.5, ph = i * 1.7;
      const u = az ? 0.15 + 0.12 * (i % 4) : 0.5 - 0.5 * Math.cos((2 * Math.PI * t) / T + ph);
      const xs = 1.2 + u * (s.L - 2.4);
      const v = az ? 0.3 + 0.12 * (i % 3) : 0.5 - 0.5 * Math.cos((2 * Math.PI * t) / (T * 0.55) + ph * 1.3);
      const mw = Math.max(0.25, s.a * 0.22), bw = s.a * 0.44, zc = 0.7 + v * (s.Hr - 2.2), ch = Math.max(0.5, Math.min(1.1, s.Hr / kat * 0.4));
      K.push({ min: [xs - 1.8, yc - bw, 0], max: [xs + 1.8, yc + bw, 0.8], tur: 'srm' });
      K.push({ min: [xs - 0.45, yc - mw, 0.55], max: [xs - 0.45 + 2 * mw, yc + mw, s.Hr], tur: 'srm' });
      K.push({ min: [xs - 1.2, yc - bw, s.Hr], max: [xs + 1.2, yc + bw, s.Hr + 0.5], tur: 'srm' });
      K.push({ min: [xs - 0.05, yc - bw * 1.05, zc], max: [xs + 1.4, yc + bw * 1.05, zc + 0.35], tur: 'ara' });
      if (Math.sin((2 * Math.PI * t) / (T * 0.55) + ph * 1.3) > -0.2 || az) K.push({ min: [xs + 0.1, yc - bw * 0.85, zc + 0.35], max: [xs + 1.3, yc + bw * 0.85, zc + 0.35 + Math.max(ch, 1.1)], tur: 'yuk' });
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
        if (ya1 < ye - 1.3) K.push({ min: [(x1 + x2) / 2 - w1 / 2, ya1, kh], max: [(x1 + x2) / 2 + w1 / 2, ya1 + 1.2, kh + 1], tur: 'kut' });
        if (ya2 < ye - 1.3) K.push({ min: [(x2 + 0.25 + x3) / 2 - w2 / 2, ya2, kh], max: [(x2 + 0.25 + x3) / 2 + w2 / 2, ya2 + 1.2, kh + 1], tur: 'kut' });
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
      const b = K[i], [x0, y0, z0] = b.min, [x1b, y1, z1] = b.max, rr = yuzRenk[b.tur];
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
        ctx.fillStyle = rr[isik]; ctx.fill();
        ctx.strokeStyle = b.tur === 'raf' || b.tur === 'kon' ? karis(paper, ink, 0.7) : karis(acc, ink, 0.45); ctx.lineWidth = b.tur === 'raf' ? 0.7 : 0.4; ctx.stroke();
        if (b.yuz) b.yuz(f, ctx, pr);
      }
    }
    // ölçüler: kameraya yakın zemin kenarlarında
    ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const yazi = (p0: number[], m: string) => { const hw = ctx.measureText(m).width / 2 + 4, p = [Math.min(W - hw, Math.max(hw, p0[0])), Math.min(Hc - 8, Math.max(8, p0[1]))]; ctx.lineWidth = 3; ctx.strokeStyle = karis(paper, paper, 0); ctx.strokeText(m, p[0], p[1]); ctx.fillStyle = karis(acc, ink, 0.35); ctx.fillText(m, p[0], p[1]); };
    const yN = cam[1] > 0 ? s.W : 0, xN = cam[0] > 0 ? s.L : -Lf, dy = cam[1] > 0 ? 3 : -3, dx = cam[0] > 0 ? 3 : -3;
    yazi(pr([(s.L - Lf) / 2, yN + dy, 0]), s.etiket.L);
    yazi(pr([xN + dx, s.W / 2, 0]), s.etiket.W);
    const hk = pr([cam[0] > 0 ? -Lf : s.L, cam[1] > 0 ? s.W : 0, s.H * 0.6]); yazi([hk[0] + (hk[0] < W / 2 ? -22 : 22), hk[1]], s.etiket.H);
    void ink2;
  }

  let son = 0;
  const dongu = cizim((now) => { if (now - son < 31) return; son = now; const a0 = performance.now(); ciz(now); (window as any).__d3ms = performance.now() - a0; });
  const boyut = () => { const r = cv.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W = r.width; Hc = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(Hc * dpr); if (!gorunur || az) ciz(performance.now()); };
  new ResizeObserver(boyut).observe(cv);
  new IntersectionObserver(([e]) => { gorunur = e.isIntersecting; if (gorunur && !az && S) dongu.basla(); else dongu.dur(); }).observe(cv);
  return {
    guncelle(s: Sahne | null) {
      S = s; renkAl();
      if (!s) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); dongu.dur(); return; }
      ciz(performance.now());
      if (gorunur && !az) dongu.basla();
    },
  };
}
