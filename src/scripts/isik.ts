// Zemindeki bulanık ışıklar (.amb, .lx-bg, .hx-bg, .ozx-bg, .ct-i). CSS filter: blur() ile çizilince ya her
// karede ya da sayfa açılırken ekran kartına büyük bir iş yığılır ve ilk saniyeler takılır. Burada aynı
// bulanık biçim küçük bir tuvale (1/12 ölçek) bir kez hesaplanır; tarayıcı onu yalnız büyütüp kaydırır.
// Renk CSS'teki color değerinden gelir, tema değişince yeniden boyanır.
type Bicim = { s: string; kose?: number[]; son?: number };
const ISIK: Bicim[] = [
  // kose: border-radius yüzdeleri (yatay ×4, dikey ×4), son: ışınsal geçişin bittiği yarıçap / genişlik
  { s: '.amb .a1', kose: [58, 42, 63, 37, 41, 55, 45, 59] },
  { s: '.amb .a2', kose: [39, 61, 44, 56, 60, 38, 62, 40] },
  { s: '.amb .a3', kose: [47, 53, 36, 64, 52, 61, 39, 48] },
  { s: '.hx-a1, .hx-a2, .lx-a1', son: 0.62 * Math.SQRT1_2 },
  { s: '.hx-a3, .lx-a2', son: 0.6 * Math.SQRT1_2 },
  { s: '.ozx-bg i', son: 0.65 * Math.SQRT1_2 },
  { s: '.ct-i', kose: [50, 50, 50, 50, 50, 50, 50, 50] },
];
const OLCEK = 12;

// Öğenin bulanıklaşmamış örtüsü (0–1), kenarları yumuşatılmış
function ortu(f: Bicim, w: number, h: number, x: number, y: number) {
  if (f.son) return Math.max(0, 1 - Math.hypot(x - w / 2, y - h / 2) / (f.son * w));
  if (x < 0 || y < 0 || x > w || y > h) return 0;
  const k = f.kose!;
  for (let i = 0; i < 4; i++) {
    const rx = (k[i] / 100) * w, ry = (k[i + 4] / 100) * h, sag = i === 1 || i === 2, alt = i > 1;
    const dx = sag ? x - (w - rx) : rx - x, dy = alt ? y - (h - ry) : ry - y;
    if (dx > 0 && dy > 0 && (dx / rx) ** 2 + (dy / ry) ** 2 > 1) return 0;
  }
  return 1;
}

// Bulanık alfa haritası: ölçekli ızgarada ayrık Gauss (yatay, sonra dikey)
function harita(f: Bicim, w: number, h: number, b: number) {
  const pay = b * 3, W = Math.ceil((w + pay * 2) / OLCEK), H = Math.ceil((h + pay * 2) / OLCEK);
  const sx = (w + pay * 2) / W, sy = (h + pay * 2) / H, a = new Float32Array(W * H), t = new Float32Array(W * H), N = 2;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    let s = 0;
    for (let v = 0; v < N; v++) for (let u = 0; u < N; u++) s += ortu(f, w, h, (i + (u + 0.5) / N) * sx - pay, (j + (v + 0.5) / N) * sy - pay);
    a[j * W + i] = s / (N * N);
  }
  const cek = (adim: number) => {
    const sg = b / adim, r = Math.ceil(sg * 3), k = Array.from({ length: r * 2 + 1 }, (_, i) => Math.exp(-((i - r) ** 2) / (2 * sg * sg))), top = k.reduce((p, q) => p + q);
    return { r, k: k.map((q) => q / top) };
  };
  const kx = cek(sx), ky = cek(sy);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { let s = 0; for (let n = Math.max(-kx.r, -i); n <= Math.min(kx.r, W - 1 - i); n++) s += a[j * W + i + n] * kx.k[n + kx.r]; t[j * W + i] = s; }
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { let s = 0; for (let n = Math.max(-ky.r, -j); n <= Math.min(ky.r, H - 1 - j); n++) s += t[(j + n) * W + i] * ky.k[n + ky.r]; a[j * W + i] = s; }
  return { W, H, a };
}

const renk = (c: string) => {
  const n = (c.match(/-?[\d.]+(?:e-?\d+)?/g) || []).map(Number), k = c.startsWith('color(') ? 255 : 1;
  return [n[0] * k, n[1] * k, n[2] * k, n[3] ?? 1];
};

type Kayit = { olcu: string; h: ReturnType<typeof harita>; renk: string };
const kayitlar = new WeakMap<HTMLCanvasElement, Kayit>();
export function isik() {
  // Önce bütün ölçüler ve renkler okunur, sonra tuvaller yazılır
  // Bulanıklık CSS'teki --bl değeridir; site ölçüleri rem olduğundan px karşılığı kök yazı boyuyla bulunur
  const kok = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const px = (v: string) => (parseFloat(v) || 0) * (v.trim().endsWith('rem') ? kok : 1);
  const is = ISIK.flatMap((f) => [...document.querySelectorAll<HTMLElement>(f.s)].map((el) => { const cs = getComputedStyle(el); return { f, el, w: el.offsetWidth, h: el.offsetHeight, c: cs.color, b: px(cs.getPropertyValue('--bl')) }; }));
  is.forEach(({ f, el, w, h, c, b: bl }) => {
    if (!w || !h || !bl) return;
    let cv = el.querySelector('canvas');
    const eski = cv && kayitlar.get(cv), olcu = `${Math.round(w / 8)}x${Math.round(h / 8)}/${Math.round(bl)}`;
    if (eski && eski.olcu === olcu && eski.renk === c) return;
    const m = eski?.olcu === olcu ? eski.h : harita(f, w, h, bl);
    if (!cv) { cv = document.createElement('canvas'); el.append(cv); }
    if (cv.width !== m.W || cv.height !== m.H) { cv.width = m.W; cv.height = m.H; }
    const x = cv.getContext('2d', { willReadFrequently: true });
    if (!x) return;
    const im = x.createImageData(m.W, m.H), [r, g, b, al] = renk(c);
    for (let i = 0; i < m.a.length; i++) { im.data[i * 4] = r; im.data[i * 4 + 1] = g; im.data[i * 4 + 2] = b; im.data[i * 4 + 3] = Math.round(m.a[i] * al * 255); }
    x.putImageData(im, 0, 0);
    kayitlar.set(cv, { olcu, h: m, renk: c });
  });
}

// Bir kez kurulur: ilk açılış, sayfa geçişi (yeni sayfanın görüntüsü alınmadan önce), tema ve boyut değişimi
export function isikKur() {
  let id = 0;
  isik();
  document.addEventListener('astro:after-swap', isik);
  addEventListener('resize', () => { clearTimeout(id); id = window.setTimeout(isik, 200); });
  new MutationObserver(isik).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', isik);
}
