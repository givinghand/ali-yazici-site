// Sıvı cam imleç. Boşta küçük bir cam damla; tıklanabilir bir öğeye değince öğeye yapışır, yayılır ve
// onu saran cam hapa dönüşür (yapışma). Fare uzaklaşırken hap dil verir, boyun incelir ve direnir
// (tutunma); sınır aşılınca boyun kopar, damla fareye fırlar, hap geri toplanıp söner (kopma).
//
// Biçim: hap(lar) + damla + boyun, yumuşak birleşimli uzaklık alanı (SDF). Aynı alan iki yerde
// hesaplanır: WebGL ışığı, kenarı ve gölgeyi çizer; JS konturu çıkarıp arka planı kıran katmanı keser.
// Hareket: her kenar ayrı bir yay; sabit adımlı bütünleme, kare hızından bağımsız.

type V4 = [number, number, number, number];
interface Cell { e: V4; v: V4; r: number }
interface Spec { el: HTMLElement; box: HTMLElement; mode: 'lines' | 'text' | 'box'; off: V4; px: number; py: number; rad: number; big: boolean; txt: boolean }
interface Drop { x: number; y: number; vx: number; vy: number; r: number; e: number; ve: number; a: number }
interface Link { ax: number; ay: number; bx: number; by: number; r0: number; rm: number; r1: number }
interface Group {
  cells: Cell[]; spec: Spec | null; ox: number; oy: number;
  drop: Drop | null; link: Link | null; stub: { x: number; y: number; r: number; l: number } | null;
  sat: { x: number; y: number; vx: number; vy: number; r: number } | null;
  rip: { x: number; y: number; t: number; a: number }; alpha: number; age: number; dark: number; dkT: number; layer: Layer;
}
interface Layer { el: HTMLElement; set: (b: V4, lens: V4 | null, r: number, k: number) => void; busy: boolean }

const bekle = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const HIT = 'a[href], button:not(:disabled), summary, select, [role=button], input:not([type=hidden]):not([type=range]):not(:disabled), textarea, label:has(input[type=checkbox], input[type=radio], input[type=file]), [data-act], [data-pm], .listen-on .ls-blk';
const TXT = 'input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]):not([type=reset]):not([type=file]):not([type=color]), textarea';
const DARK = '.bp, .foot, .nav.open, .nav.on-bp, [data-nav-dark], .stage-dark, .ph, .cs-stage';
const R = 11;            // boştaki damla yarıçapı
const K = 9;             // birleşim yumuşaklığı
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// ------------------------------------------------------------------ uzaklık alanı (JS; gölgelendiricideki ile aynı)
const smin = (a: number, b: number, k: number) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
function field(g: Group, x: number, y: number) {
  let d = 1e5;
  for (const c of g.cells) {
    const [l, t, r, b] = c.e, hw = (r - l) / 2, hh = (b - t) / 2, qx = Math.abs(x - l - hw) - hw + c.r, qy = Math.abs(y - t - hh) - hh + c.r;
    d = smin(d, Math.min(Math.max(qx, qy), 0) + Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) - c.r, K);
  }
  const p = g.drop;
  if (p) {
    const c = Math.cos(p.a), s = Math.sin(p.a), dx = x - p.x, dy = y - p.y, k = 1 + p.e;
    d = smin(d, (Math.hypot((dx * c + dy * s) / k, (dy * c - dx * s) * k) - p.r) * Math.min(k, 1 / k), K);
  }
  const n = g.link;
  if (n) {
    const bx = n.bx - n.ax, by = n.by - n.ay, h = clamp(((x - n.ax) * bx + (y - n.ay) * by) / (bx * bx + by * by + 1e-4), 0, 1);
    const c2 = 2 * (n.r0 + n.r1) - 4 * n.rm;
    d = smin(d, Math.hypot(x - n.ax - bx * h, y - n.ay - by * h) - (n.r0 + (n.r1 - n.r0 - c2) * h + c2 * h * h), 5);
  }
  if (g.sat) d = smin(d, Math.hypot(x - g.sat.x, y - g.sat.y) - g.sat.r, 4);
  const w = g.rip;
  if (w.a > 0.02) { const q = Math.hypot(x - w.x, y - w.y); d += w.a * Math.sin(q * 0.11 - w.t * 34) * Math.exp(-q * 0.007) * smooth(q - 40, q + 10, w.t * 1100); }
  return d;
}

function bounds(g: Group): V4 {
  let l = 1e5, t = 1e5, r = -1e5, b = -1e5;
  const add = (x0: number, y0: number, x1: number, y1: number) => { l = Math.min(l, x0); t = Math.min(t, y0); r = Math.max(r, x1); b = Math.max(b, y1); };
  g.cells.forEach((c) => add(...c.e));
  if (g.drop) { const p = g.drop, q = p.r * (1 + Math.abs(p.e)) + 2; add(p.x - q, p.y - q, p.x + q, p.y + q); }
  if (g.link) { const n = g.link, q = Math.max(n.r0, n.r1); add(Math.min(n.ax, n.bx) - q, Math.min(n.ay, n.by) - q, Math.max(n.ax, n.bx) + q, Math.max(n.ay, n.by) + q); }
  if (g.sat) add(g.sat.x - 5, g.sat.y - 5, g.sat.x + 5, g.sat.y + 5);
  return [Math.floor(l) - 6, Math.floor(t) - 6, Math.ceil(r) + 6, Math.ceil(b) + 6];
}

// Alanın konturu (marching squares), kutunun sol üstüne göre SVG yolu
function contour(g: Group, b: V4) {
  const w = b[2] - b[0], h = b[3] - b[1], s = clamp(Math.max(w, h) / 80, 2, 7), nx = Math.ceil(w / s) + 1, ny = Math.ceil(h / s) + 1;
  const f = new Float32Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) f[j * nx + i] = field(g, b[0] + i * s, b[1] + j * s) + 0.5;
  // Kenar kimliği: yatay = 2*k, dikey = 2*k+1. Her doğru parçası, içi solda kalacak yönde bağlanır.
  const next = new Map<number, number>();
  const E = (i: number, j: number, k: number) => (k === 0 ? 2 * (j * nx + i) : k === 1 ? 2 * (j * nx + i + 1) + 1 : k === 2 ? 2 * ((j + 1) * nx + i) : 2 * (j * nx + i) + 1);
  const T: Record<number, number[]> = { 1: [3, 0], 2: [0, 1], 3: [3, 1], 4: [1, 2], 5: [3, 2, 1, 0], 6: [0, 2], 7: [3, 2], 8: [2, 3], 9: [2, 0], 10: [0, 3, 2, 1], 11: [2, 1], 12: [1, 3], 13: [1, 0], 14: [0, 3] };
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const k = j * nx + i, m = (f[k] < 0 ? 1 : 0) | (f[k + 1] < 0 ? 2 : 0) | (f[k + nx + 1] < 0 ? 4 : 0) | (f[k + nx] < 0 ? 8 : 0), t = T[m];
    if (t) for (let q = 0; q < t.length; q += 2) next.set(E(i, j, t[q]), E(i, j, t[q + 1]));
  }
  const at = (e: number) => {
    const k = e >> 1, i = k % nx, j = (k / nx) | 0, a = f[k], c = e & 1 ? f[k + nx] : f[k + 1], t = a / (a - c);
    return e & 1 ? [i * s, (j + t) * s] : [(i + t) * s, j * s];
  };
  let out = '';
  while (next.size) {
    const first = next.keys().next().value as number, pts: number[][] = [];
    let e: number | undefined = first;
    while (e !== undefined && next.has(e)) { pts.push(at(e)); const n: number = next.get(e)!; next.delete(e); e = n; }
    if (pts.length < 3) continue;
    // Köşeleri orta noktalardan geçen ikinci derece eğrilerle yumuşat
    const mid = (a: number[], c: number[]) => `${((a[0] + c[0]) / 2).toFixed(1)} ${((a[1] + c[1]) / 2).toFixed(1)}`;
    out += `M${mid(pts[pts.length - 1], pts[0])}`;
    pts.forEach((p, i) => { out += `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${mid(p, pts[(i + 1) % pts.length])}`; });
    out += 'Z';
  }
  return out;
}

// ------------------------------------------------------------------ ışık (WebGL)
const FS = `precision highp float;
uniform vec4 uC[3]; uniform float uR[3]; uniform vec4 uD; uniform vec2 uDa; uniform vec4 uN; uniform vec3 uNr; uniform vec3 uS; uniform vec4 uW;
uniform vec2 uP; uniform float uH, uDpr, uAl, uDk, uPg; uniform vec3 uA;
float sm(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }
float F(vec2 p) {
  float d = 1e5;
  for (int i = 0; i < 3; i++) if (uR[i] >= 0.) {
    vec2 h = (uC[i].zw - uC[i].xy) * .5, q = abs(p - uC[i].xy - h) - h + uR[i];
    d = sm(d, min(max(q.x, q.y), 0.) + length(max(q, 0.)) - uR[i], ${K}.);
  }
  if (uD.z > 0.) {
    vec2 v = p - uD.xy; float k = 1. + uD.w;
    v = vec2(v.x * uDa.x + v.y * uDa.y, v.y * uDa.x - v.x * uDa.y);
    d = sm(d, (length(vec2(v.x / k, v.y * k)) - uD.z) * min(k, 1. / k), ${K}.);
  }
  if (uNr.x > 0.) {
    vec2 b = uN.zw - uN.xy; float h = clamp(dot(p - uN.xy, b) / (dot(b, b) + 1e-4), 0., 1.), c = 2. * (uNr.x + uNr.z) - 4. * uNr.y;
    d = sm(d, length(p - uN.xy - b * h) - (uNr.x + (uNr.z - uNr.x - c) * h + c * h * h), 5.);
  }
  if (uS.z > 0.) d = sm(d, length(p - uS.xy) - uS.z, 4.);
  if (uW.w > .02) { float q = length(p - uW.xy); d += uW.w * sin(q * .11 - uW.z * 34.) * exp(-q * .007) * smoothstep(q - 40., q + 10., uW.z * 1100.); }
  return d;
}
void over(inout vec4 c, vec3 rgb, float a) { a = clamp(a, 0., 1.); c = vec4(rgb * a, a) + c * (1. - a); }
void main() {
  vec2 p = vec2(gl_FragCoord.x, uH - gl_FragCoord.y) / uDpr;
  float d = F(p);
  if (d > 30.) discard;
  float sh = F(p - vec2(0., 5.));
  vec2 g = vec2(F(p + vec2(.7, 0.)) - F(p - vec2(.7, 0.)), F(p + vec2(0., .7)) - F(p - vec2(0., .7))) / 1.4;
  float gl = max(length(g), .2); vec2 n = g / gl;
  float cov = clamp(.5 - d / gl * uDpr, 0., 1.), t = clamp(-d / 10., 0., 1.), rim = 1. - t;
  vec4 c = vec4(0.);
  // Gövde: çok ince renk; kenara doğru koyulaşan cam kalınlığı
  over(c, mix(uA, vec3(.78, .94, 1.), uDk * .55), mix(.055, .085, uDk) + rim * rim * mix(.15, .13, uDk));
  // Farenin altında camın içinde gezen ışık
  float pd = length(p - uP);
  over(c, mix(mix(uA, vec3(1.), .25), vec3(.8, 1., .97), uDk), uPg * exp(-pd * pd / 3400.) * mix(.10, .15, uDk));
  // Kenar çizgisi: ince, ışığa bakan yanda beyaz, gölgede renkli
  float lk = dot(n, normalize(vec2(-.5, -.86)));
  float ln = exp(-(d + .9) * (d + .9) / .8);
  over(c, mix(uA * .85, vec3(.72, .97, .95), uDk), ln * mix(.55, .5, uDk));
  // Renk ayrışması: kenarda ince sıcak / soğuk saçak
  over(c, vec3(1., .62, .42), exp(-(d + 2.3) * (d + 2.3) / .7) * pow(max(-lk, 0.), 2.) * .30);
  over(c, vec3(.35, .72, 1.), exp(-(d + 4.) * (d + 4.) / 1.4) * pow(abs(lk), 1.5) * .26);
  // Ana ışık ve karşı kenardan dönen ışık
  float band = exp(-(d + 2.5) * (d + 2.5) / 2.2);
  over(c, vec3(1.), band * pow(max(lk, 0.), 2.2) * .95);
  over(c, vec3(1.), band * pow(max(-lk, 0.), 3.) * .72);
  // Camın içinden geçip karşı kenarda toplanan ışık
  over(c, mix(vec3(1.), vec3(.75, 1., .96), uDk), exp(-(d + 8.) * (d + 8.) / 14.) * pow(max(-lk, 0.), 1.4) * mix(.45, .2, uDk));
  // Üst yarıda geniş, yumuşak parlama
  over(c, vec3(1.), exp(-(d + 6.) * (d + 6.) / 10.) * pow(max(lk, 0.), 1.2) * mix(.42, .16, uDk));
  c *= cov;
  float s = exp(-max(sh, 0.) / 6.5) * mix(.17, .38, uDk) * (1. - cov) * smoothstep(30., 12., d);
  c += vec4(mix(uA * .35, vec3(0.), uDk) * s, s);
  gl_FragColor = c * uAl;
}`;

// Gölgelendirici arka planda derlenir: sonucu hemen sormak (LINK_STATUS) sayfayı derleme bitene kadar kilitler
async function painter() {
  const cv = document.createElement('canvas');
  cv.className = 'lq-cv'; cv.setAttribute('aria-hidden', 'true');
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
  if (!gl) return null;
  const sh = (t: number, s: string) => { const o = gl.createShader(t)!; gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const pr = gl.createProgram()!;
  const par = gl.getExtension('KHR_parallel_shader_compile');
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
  gl.bindAttribLocation(pr, 0, 'a');
  gl.linkProgram(pr);
  if (par) while (!gl.isContextLost() && !gl.getProgramParameter(pr, par.COMPLETION_STATUS_KHR)) await bekle(40);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.SCISSOR_TEST);
  const u = (n: string) => gl.getUniformLocation(pr, n);
  const U = { C: u('uC'), R: u('uR'), D: u('uD'), Da: u('uDa'), N: u('uN'), Nr: u('uNr'), S: u('uS'), W: u('uW'), P: u('uP'), H: u('uH'), Dpr: u('uDpr'), Al: u('uAl'), Dk: u('uDk'), Pg: u('uPg'), A: u('uA') };
  let dpr = 1;
  const size = () => {
    dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr);
    cv.style.width = `${innerWidth}px`; cv.style.height = `${innerHeight}px`;
    gl.viewport(0, 0, cv.width, cv.height);
  };
  size();
  const C = new Float32Array(12), Rr = new Float32Array(3);
  const draw = (gs: Group[], x: number, y: number, mono: boolean) => {
    gl.scissor(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    for (const g of gs) {
      if (g.alpha <= 0.003) continue;
      const b = bounds(g), pad = 26;
      gl.scissor(Math.floor((b[0] - pad) * dpr), Math.floor(cv.height - (b[3] + pad) * dpr), Math.ceil((b[2] - b[0] + pad * 2) * dpr), Math.ceil((b[3] - b[1] + pad * 2) * dpr));
      Rr.fill(-1); g.cells.forEach((c, i) => { C.set(c.e, i * 4); Rr[i] = c.r; });
      gl.uniform4fv(U.C, C); gl.uniform1fv(U.R, Rr);
      const p = g.drop, n = g.link, k = g.dark;
      gl.uniform4f(U.D, p?.x || 0, p?.y || 0, p?.r || 0, p?.e || 0);
      gl.uniform2f(U.Da, Math.cos(p?.a || 0), Math.sin(p?.a || 0));
      gl.uniform4f(U.N, n?.ax || 0, n?.ay || 0, n?.bx || 0, n?.by || 0); gl.uniform3f(U.Nr, n?.r0 || 0, n?.rm || 0, n?.r1 || 0);
      gl.uniform3f(U.S, g.sat?.x || 0, g.sat?.y || 0, g.sat?.r || 0);
      gl.uniform4f(U.W, g.rip.x, g.rip.y, g.rip.t, g.rip.a);
      gl.uniform2f(U.P, x, y); gl.uniform1f(U.H, cv.height); gl.uniform1f(U.Dpr, dpr);
      gl.uniform1f(U.Al, g.alpha); gl.uniform1f(U.Dk, k); gl.uniform1f(U.Pg, g.cells.length ? (mono ? 0.35 : 1) : 0);
      if (mono) gl.uniform3f(U.A, 0.12 + k * 0.7, 0.12 + k * 0.7, 0.13 + k * 0.7);
      else gl.uniform3f(U.A, 0.043 + k * 0.33, 0.49 + k * 0.39, 0.463 + k * 0.364);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  };
  return { cv, draw, size };
}

// ------------------------------------------------------------------ kırılma katmanı (backdrop-filter)
// Chromium'da kenar, altındaki yazıyı ve görseli mercek gibi büker (feDisplacementMap; harita 9 parçalı,
// böylece hap büyürken görsel yeniden üretilmez). Diğer tarayıcılarda yalnız kenar şeridi buzlanır.
const LENS = !!(navigator as any).userAgentData?.brands?.some((b: { brand: string }) => b.brand === 'Chromium');
let maps: string[] | null = null;
function lensMaps() {
  if (maps) return maps;
  const N = 48, make = (w: number, h: number, dir: (x: number, y: number) => [number, number, number]) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true })!, im = x.createImageData(w, h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      // dir: dışa bakan yön ve kenardan derinlik (0 kenar, 1 merkez)
      const [nx, ny, t] = dir((i + 0.5) / w, (j + 0.5) / h), q = clamp(1 - t / 0.6, 0, 1), m = 1 - Math.sqrt(1 - q * q), k = (j * w + i) * 4;
      im.data[k] = 127.5 - 127.5 * nx * m; im.data[k + 1] = 127.5 - 127.5 * ny * m; im.data[k + 2] = 128; im.data[k + 3] = 255;
    }
    x.putImageData(im, 0, 0); return c.toDataURL();
  };
  const corner = (sx: number, sy: number) => make(N, N, (x, y) => { const u = sx < 0 ? 1 - x : x, v = sy < 0 ? 1 - y : y, l = Math.hypot(u, v) || 1e-3; return [sx * u / l, sy * v / l, Math.max(0, 1 - l)]; });
  maps = [corner(-1, -1), corner(1, -1), corner(-1, 1), corner(1, 1),
    make(4, N, (_, y) => [0, -1, y]), make(4, N, (_, y) => [0, 1, 1 - y]), make(N, 4, (x) => [-1, 0, x]), make(N, 4, (x) => [1, 0, 1 - x])];
  return maps;
}
let svg: SVGSVGElement | null = null;
function layer(i: number): Layer {
  const el = document.createElement('div');
  el.className = 'lq-b'; el.setAttribute('aria-hidden', 'true');
  if (!LENS) return { el, busy: false, set: () => {} };
  const NS = 'http://www.w3.org/2000/svg';
  const mk = (n: string, a: Record<string, string | number>, p: Element) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, String(a[k])); p.append(e); return e; };
  if (!svg) { svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'lq-svg'); svg.setAttribute('aria-hidden', 'true'); }
  const f = mk('filter', { id: `lq-f${i}`, filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse', x: 0, y: 0, width: 10, height: 10, 'color-interpolation-filters': 'sRGB' }, svg);
  mk('feFlood', { 'flood-color': '#808080', result: 'm' }, f);
  const im = lensMaps().map((href, k) => mk('feImage', { href, preserveAspectRatio: 'none', result: `i${k}`, x: 0, y: 0, width: 1, height: 1 }, f));
  const mg = mk('feMerge', { result: 'map' }, f);
  ['m', ...im.map((_, k) => `i${k}`)].forEach((n) => mk('feMergeNode', { in: n }, mg));
  const dm = mk('feDisplacementMap', { in: 'SourceGraphic', in2: 'map', scale: 0, xChannelSelector: 'R', yChannelSelector: 'G', result: 'd' }, f);
  mk('feColorMatrix', { in: 'd', type: 'saturate', values: 1.35 }, f);
  el.style.setProperty('backdrop-filter', `url(#lq-f${i})`);
  const put = (e: Element, x: number, y: number, w: number, h: number) => { e.setAttribute('x', String(x)); e.setAttribute('y', String(y)); e.setAttribute('width', String(Math.max(1, w))); e.setAttribute('height', String(Math.max(1, h))); };
  return {
    el, busy: false,
    set(b, q, rad, k) {
      const w = b[2] - b[0], h = b[3] - b[1];
      f.setAttribute('width', String(w)); f.setAttribute('height', String(h));
      if (!q) { dm.setAttribute('scale', '0'); return; }
      const l = Math.round(q[0] - b[0]), t = Math.round(q[1] - b[1]), r = Math.round(q[2] - b[0]), m = Math.round(q[3] - b[1]);
      const c = Math.max(2, Math.floor(Math.min(rad, (r - l) / 2, (m - t) / 2)));
      put(im[0], l, t, c, c); put(im[1], r - c, t, c, c); put(im[2], l, m - c, c, c); put(im[3], r - c, m - c, c, c);
      // Orta parça kalmadıysa (tam daire) kenar şeritleri kutunun dışına alınır
      const mw = r - l - 2 * c, mh = m - t - 2 * c;
      put(im[4], mw > 0 ? l + c : -9, t, mw, c); put(im[5], mw > 0 ? l + c : -9, m - c, mw, c);
      put(im[6], l, mh > 0 ? t + c : -9, c, mh); put(im[7], r - c, mh > 0 ? t + c : -9, c, mh);
      dm.setAttribute('scale', Math.min(c * k, 17).toFixed(1));
    },
  };
}

// ------------------------------------------------------------------ öğe ölçümü
const opaque = (c: string) => { if (c === 'transparent') return false; const m = c.match(/(?:rgba\([^)]*,|\/)\s*([\d.]+)\)$/); return !m || +m[1] > 0.02; };
const outer = (q: V4, x: number, y: number): V4 => [q[0] - x, q[1] - y, q[2] + x, q[3] + y];
function measure(own: HTMLElement): Spec | null {
  let el = own;
  // Birimiyle aynı çerçevede duran giriş kutusu (10.000 TL): hap çerçevenin tamamını sarar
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
    // Kutusu görünmeyen bağlantı: hap yazının kendisini sarar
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
// Öğenin o anki hedef hapları (ekran koordinatı)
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

// ------------------------------------------------------------------ davranış
// Hazır olana kadar tarayıcının kendi imleci görünür; hazır olunca damla ilk fare hareketinde belirir
export async function sivi(): Promise<boolean> {
  const maybe = await painter();
  if (!maybe) return false;
  if (LENS) { lensMaps(); await bekle(0); }
  const pt = maybe, root = document.documentElement;
  const dot = document.createElement('div'); dot.className = 'cur-dot lq-dot';
  const layers = [0, 1, 2, 3].map(layer);
  const nodes: Element[] = [...layers.map((l) => l.el), pt.cv, dot];
  if (svg) nodes.unshift(svg);

  let x = innerWidth / 2, y = innerHeight / 2, shown = false, hit: Element | null = null, scrolled = false;
  let raf = 0, last = 0, speed = 0, px = x, py = y, down = false, cand: HTMLElement | null = null, dwell = 0, over = 0, sig = '', dead = false;
  const ghosts: Group[] = [];
  const grab = () => { const l = layers.find((q) => !q.busy) || layers[0]; l.busy = true; return l; };
  const fresh = (d: Drop): Group => ({ cells: [], spec: null, ox: 0, oy: 0, drop: d, link: null, stub: null, sat: null, rip: { x: 0, y: 0, t: 0, a: 0 }, alpha: 0, age: 0, dark: 0, dkT: 0, layer: grab() });
  let live = fresh({ x, y, vx: 0, vy: 0, r: R, e: 0, ve: 0, a: 0 });

  const host = () => document.querySelector<HTMLElement>('dialog[open]') || document.body;
  const sync = () => {
    const h = host();
    if (nodes.some((n) => n.parentNode !== h)) h.append(...nodes);
    root.classList.add('cur-on', 'lq-on'); root.classList.toggle('has-cur', shown); root.classList.toggle('lq-hold', !!live.spec);
  };
  const themeDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);
  const darkAt = (el: Element | null) => (themeDark() || (el?.closest(DARK) && !el.closest('.dd')) ? 1 : 0);

  const near = (rs: V4[]) => {
    let best = { ax: x, ay: y, s: 1e5, q: rs[0] };
    for (const q of rs) { const ax = clamp(x, q[0], q[2]), ay = clamp(y, q[1], q[3]), s = Math.hypot(x - ax, y - ay); if (s < best.s) best = { ax, ay, s, q }; }
    return best;
  };
  const limit = (q: V4) => 34 + Math.min(q[3] - q[1], 80) * 0.22;   // kopma mesafesi
  const reach = (s: number, L: number) => { const k = L * 0.62; return k * (1 - Math.exp(-s / k)); };

  // İnce haplarda yüzey dalgası küçülür, kenar solucan gibi kıvrılmaz
  const calm = (q: V4[]) => clamp((q[0][3] - q[0][1]) / 48, 0.4, 1);

  // YAPIŞMA: damla değdiği noktadan yayılır
  const attach = (el: HTMLElement) => {
    const sp = measure(el); if (!sp) return false;
    const rs = rects(sp); if (!rs.length) return false;
    const d = live.drop!, b = sp.box.getBoundingClientRect(), morph = live.cells.length === rs.length;
    if (!morph) {
      live.cells = rs.map(() => ({ e: [d.x - d.r * 0.8, d.y - d.r * 0.8, d.x + d.r * 0.8, d.y + d.r * 0.8] as V4, v: [d.vx * 0.12, d.vy * 0.12, d.vx * 0.12, d.vy * 0.12] as V4, r: d.r * 0.8 }));
    }
    live.spec = sp; live.ox = b.left; live.oy = b.top; live.age = 0; live.dkT = darkAt(el);
    live.rip = { x: d.x, y: d.y, t: 0, a: (morph ? 0.8 : 1.7) * calm(rs) }; live.sat = null; live.stub = null; over = 0;
    root.classList.add('lq-hold'); dot.classList.toggle('txt', sp.txt);
    return true;
  };
  // KOPMA: boyun ikiye ayrılır; hap geri toplanır, damla serbest kalır, arada küçük bir damlacık kalır
  const detach = (snap: boolean) => {
    if (!live.cells.length) return;
    const old = live, d = old.drop!, n = old.link;
    old.drop = null; old.link = null; old.age = 0; ghosts.push(old);
    if (ghosts.length > 2) { const g = ghosts.shift()!; g.layer.busy = false; g.layer.el.style.display = 'none'; }
    live = fresh(d); live.dark = old.dark; live.dkT = darkAt(hit); live.alpha = old.alpha;
    if (snap && n) {
      const mx = (n.ax + n.bx) / 2, my = (n.ay + n.by) / 2;
      old.link = { ...n, bx: mx, by: my, r1: 0.8, rm: (n.r0 + n.rm) / 2.4 }; old.stub = { x: mx, y: my, r: n.r0, l: 1 };
      live.link = { ax: d.x, ay: d.y, bx: mx, by: my, r0: n.r1, rm: (n.r1 + n.rm) / 2.4, r1: 0.8 }; live.stub = { x: mx, y: my, r: n.r1, l: 1 };
      live.sat = { x: mx, y: my, vx: d.vx * 0.2, vy: d.vy * 0.2, r: 2.7 };
      old.rip = { x: n.ax, y: n.ay, t: 0, a: 1.5 * calm(old.cells.map((c) => c.e)) };
      d.a = Math.atan2(n.by - n.ay, n.bx - n.ax); d.ve += 5;
    }
    root.classList.remove('lq-hold'); dot.classList.remove('txt'); over = 0; dwell = 0;
  };

  const spring = (v: number, to: number, vel: number, w: number, z: number, dt: number) => { const nv = vel + (w * w * (to - v) - 2 * z * w * vel) * dt; return [v + nv * dt, nv]; };
  const relax = (c: Cell, to: V4, wx: number, wy: number, big: number, dt: number, rad: number) => {
    for (let i = 0; i < 4; i++) {
      const w = i % 2 ? wy : wx, z = clamp((i % 2 ? 0.6 : 0.52) + Math.abs(to[i] - c.e[i]) / 420 + big, 0.5, 0.95);
      const [p, v] = spring(c.e[i], to[i], c.v[i], w, z, dt); c.e[i] = p; c.v[i] = v;
    }
    if (c.e[2] < c.e[0] + 2) { const m = (c.e[0] + c.e[2]) / 2; c.e[0] = m - 1; c.e[2] = m + 1; }
    if (c.e[3] < c.e[1] + 2) { const m = (c.e[1] + c.e[3]) / 2; c.e[1] = m - 1; c.e[3] = m + 1; }
    c.r = Math.min(rad, (c.e[2] - c.e[0]) / 2, (c.e[3] - c.e[1]) / 2);
  };
  // Sayfa kayarken hap öğeyle birlikte taşınır; yaylar yalnız biçimi oynatır
  const carry = (g: Group) => {
    const el = g.spec?.box; if (!el?.isConnected) return;
    const b = el.getBoundingClientRect(), dx = b.left - g.ox, dy = b.top - g.oy;
    g.ox = b.left; g.oy = b.top;
    if (dx || dy) { g.cells.forEach((c) => { c.e[0] += dx; c.e[2] += dx; c.e[1] += dy; c.e[3] += dy; }); g.rip.x += dx; g.rip.y += dy; if (g.link && !g.drop) { g.link.ax += dx; g.link.ay += dy; g.link.bx += dx; g.link.by += dy; } if (g.stub && !g.drop) { g.stub.x += dx; g.stub.y += dy; } }
  };

  const decide = (ms: number) => {
    if (scrolled) { hit = shown ? document.elementFromPoint(x, y) : null; scrolled = false; }
    const c = shown ? (hit?.isConnected ? hit.closest<HTMLElement>(HIT) : null) : null;
    if (c !== cand) { cand = c; dwell = 0; }
    dwell += ms;
    const s = live.spec;
    if (!s) {
      live.dkT = darkAt(hit);
      // Hızla üzerinden geçilen öğelere yapışmaz; yavaşlayınca ya da kısa bir an durunca yapışır
      if (cand && (speed < 1.1 || dwell > 60)) attach(cand);
      return;
    }
    if (!s.el.isConnected || !shown) { detach(false); return; }
    const rs = rects(s);
    if (!rs.length) { detach(false); return; }
    const n = near(rs), L = limit(n.q);
    if (cand && cand !== s.el) {
      if (s.el.contains(cand)) { if (dwell > 50) attach(cand); }
      else if (cand.contains(s.el)) { if (n.s > L * 0.45) attach(cand); }
      else if (dwell > 45 || n.s > L * 0.7) { detach(true); attach(cand); }
    } else if (!cand && n.s > L) {
      // Damla boynu gerçekten gerene kadar tutunur: hızlı çekişte de uzama görünür
      over += ms;
      const d = live.drop!, m = near(live.cells.map((q) => q.e));
      const ext = Math.hypot(d.x - clamp(d.x, m.q[0], m.q[2]), d.y - clamp(d.y, m.q[1], m.q[3]));
      if (ext > reach(L, L) * 0.86 || over > 130) detach(true);
    } else over = 0;
  };

  const step = (dt: number, tgt: V4[] | null) => {
    const g = live, d = g.drop!;
    let qx = x, qy = y, w = 52, z = 0.74, r = R;
    g.link = null;
    if (tgt && g.spec) {
      const n = near(tgt), L = limit(n.q), hh = (n.q[3] - n.q[1]) / 2, sp = g.spec;
      let ux = 0, uy = 0, ext = 0;
      if (n.s > 0.01) { ux = (x - n.ax) / n.s; uy = (y - n.ay) / n.s; ext = reach(n.s, L); qx = n.ax + ux * ext; qy = n.ay + uy * ext; w = 34; z = 0.8; }
      r = Math.min(9, hh * 0.55);
      const near01 = sp.big ? 0.75 : 1.0;
      tgt.forEach((q, i) => {
        const c = g.cells[i]; if (!c) return;
        const mine = q === n.q ? 1 : 0.35, cx = (q[0] + q[2]) / 2, cy = (q[1] + q[3]) / 2;
        // Farenin olduğu yana hafif yaslanma; dışarı çekilince o kenar uzar, karşı kenar biraz arkadan gelir
        const lx = clamp((x - cx) / ((q[2] - q[0]) / 2 || 1), -1, 1) * 1.8 * mine, ly = clamp((y - cy) / ((q[3] - q[1]) / 2 || 1), -1, 1) * 1.2 * mine;
        const fx = ux * ext * 0.17 * mine, fy = uy * ext * 0.15 * mine, pr = down ? 2.4 : 0;
        const to: V4 = [q[0] + lx + pr + (fx < 0 ? fx : fx * 0.35), q[1] + ly + pr + (fy < 0 ? fy : fy * 0.35), q[2] + lx - pr + (fx > 0 ? fx : fx * 0.35), q[3] + ly - pr + (fy > 0 ? fy : fy * 0.35)];
        relax(c, to, 15 * near01, 20 * near01, sp.big ? 0.22 : 0.04, dt, Math.min(sp.rad, hh + 4));
      });
      // Boyun: damla gövdeden çıktıkça ortası incelir
      const m = g.cells.reduce((a, c) => { const ax = clamp(d.x, c.e[0], c.e[2]), ay = clamp(d.y, c.e[1], c.e[3]), s = Math.hypot(d.x - ax, d.y - ay); return s < a.s ? { s, ax, ay } : a; }, { s: 1e5, ax: 0, ay: 0 });
      if (m.s > 1 && m.s < 200) {
        const q = clamp(m.s / (reach(L, L) * 0.92), 0, 1), vx = (d.x - m.ax) / m.s, vy = (d.y - m.ay) / m.s;
        const r0 = Math.min(10, hh * 0.6) * (1 - q * 0.25), r1 = d.r * 0.88;
        g.link = { ax: m.ax - vx * r0 * 0.75, ay: m.ay - vy * r0 * 0.75, bx: d.x, by: d.y, r0, r1, rm: ((r0 + r1) / 2) * (1 - 0.88 * Math.pow(q, 1.35)) };
        r *= 1 - q * 0.08;
      }
    }
    [d.x, d.vx] = spring(d.x, qx, d.vx, w, z, dt); [d.y, d.vy] = spring(d.y, qy, d.vy, w, z, dt);
    d.r += (r - d.r) * Math.min(1, dt * 14);
    const v = Math.hypot(d.vx, d.vy);
    if (v > 90 && !g.link) { let da = Math.atan2(d.vy, d.vx) - d.a; da = Math.atan2(Math.sin(da * 2), Math.cos(da * 2)) / 2; d.a += da * Math.min(1, dt * 26); }
    [d.e, d.ve] = spring(d.e, tgt ? 0 : clamp(v / 3200, 0, 0.42), d.ve, 30, 0.3, dt); d.e = clamp(d.e, -0.3, 0.6);
    if (g.stub && !tgt) {
      const s = g.stub; s.l *= Math.exp(-dt / 0.055);
      if (s.l < 0.05) g.stub = null; else { const tx = d.x + (s.x - d.x) * s.l, ty = d.y + (s.y - d.y) * s.l; g.link = { ax: d.x, ay: d.y, bx: tx, by: ty, r0: s.r, rm: s.r * 0.5, r1: 0.8 }; }
    }
    if (g.sat) {
      const s = g.sat; [s.x, s.vx] = spring(s.x, d.x, s.vx, 17, 0.75, dt); [s.y, s.vy] = spring(s.y, d.y, s.vy, 17, 0.75, dt);
      if (Math.hypot(s.x - d.x, s.y - d.y) < d.r * 0.7) { g.sat = null; d.ve += 4; }   // damlacık yutulur, damla titrer
    }
    g.alpha += ((shown ? 1 : 0) - g.alpha) * Math.min(1, dt * 12);
    [g, ...ghosts].forEach((q) => { q.rip.t += dt; q.rip.a *= Math.exp(-dt * 6); q.dark += (q.dkT - q.dark) * Math.min(1, dt * 10); });
    for (const q of ghosts) {
      q.age += dt;
      const big = !!q.spec?.big;
      q.cells.forEach((c) => {
        const cx = (c.e[0] + c.e[2]) / 2, cy = (c.e[1] + c.e[3]) / 2, k = q.age < 0.05 ? 1 : big ? 0.985 : 0.72, kx = (c.e[2] - c.e[0]) / 2 * k, ky = (c.e[3] - c.e[1]) / 2 * k;
        relax(c, [cx - kx, cy - ky, cx + kx, cy + ky], 13, 15, 0.3, dt, q.spec?.rad || 20);
      });
      if (q.stub && q.link) { q.stub.l *= Math.exp(-dt / 0.06); const s = q.stub, n = q.link; if (s.l < 0.05) { q.stub = null; q.link = null; } else { n.bx = n.ax + (s.x - n.ax) * s.l; n.by = n.ay + (s.y - n.ay) * s.l; n.rm = s.r * 0.5; } }
      q.alpha = Math.min(q.alpha, 1 - smooth(0.1, big ? 0.36 : 0.44, q.age));
    }
  };

  const paint = () => {
    const gs = [...ghosts, live], now = JSON.stringify([gs.map((g) => [g.cells.map((c) => [c.e, c.r]), g.drop, g.link, g.sat, g.rip.a > 0.02 && g.rip.t, g.alpha, g.dark].flat()), live.cells.length ? [x, y] : 0], (_, v) => (typeof v === 'number' ? Math.round(v * 20) / 20 : v));
    if (now === sig) return false;
    sig = now;
    pt.draw(gs, x, y, document.body.classList.contains('paper'));
    for (const g of gs) {
      const s = g.layer.el.style;
      if (g.alpha < 0.03) { s.display = 'none'; continue; }
      const b = bounds(g), one = g.cells.length === 1 ? g.cells[0] : null, d = g.drop;
      let path = contour(g, b);
      const lens: V4 | null = one ? one.e : !g.cells.length && d ? [d.x - d.r, d.y - d.r, d.x + d.r, d.y + d.r] : null;
      if (!LENS && one) {
        // Yalnız kenar şeridi: iç dikdörtgen kontura delik açar
        const c = 7, [l, t, r, m] = [one.e[0] - b[0] + c, one.e[1] - b[1] + c, one.e[2] - b[0] - c, one.e[3] - b[1] - c], q = Math.max(0, one.r - c);
        if (r - l > 2 * q && m - t >= 2 * q) path += `M${l + q} ${t}H${r - q}A${q} ${q} 0 0 1 ${r} ${t + q}V${m - q}A${q} ${q} 0 0 1 ${r - q} ${m}H${l + q}A${q} ${q} 0 0 1 ${l} ${m - q}V${t + q}A${q} ${q} 0 0 1 ${l + q} ${t}Z`;
      }
      s.display = 'block'; s.width = `${b[2] - b[0]}px`; s.height = `${b[3] - b[1]}px`; s.transform = `translate(${b[0]}px,${b[1]}px)`;
      s.opacity = g.alpha.toFixed(2); s.clipPath = path ? `path(evenodd,"${path}")` : 'inset(50%)';
      // Yazı saran hapta kırılma hafif kalır: harfler okunur
      g.layer.set(b, lens, one ? one.r : d?.r || 0, one && g.spec?.mode !== 'box' ? 0.6 : 1.25);
    }
    return true;
  };

  let still = 0;
  const loop = (t: number) => {
    raf = 0; if (dead) return;
    const ms = clamp(t - last, 1, 50); last = t;
    speed += (Math.hypot(x - px, y - py) / ms - speed) * 0.45; px = x; py = y;
    decide(ms);
    [live, ...ghosts].forEach(carry);
    const tgt = live.spec ? rects(live.spec) : null;
    if (tgt && tgt.length !== live.cells.length) { const el = live.spec!.el; if (tgt.length) attach(el); }
    const n = Math.max(1, Math.ceil(ms / 4.2));
    for (let i = 0; i < n; i++) step(ms / 1000 / n, tgt?.length ? tgt : null);
    for (let i = ghosts.length - 1; i >= 0; i--) if (ghosts[i].alpha < 0.01) { ghosts[i].layer.busy = false; ghosts[i].layer.el.style.display = 'none'; ghosts.splice(i, 1); }
    dot.style.transform = `translate3d(${x}px,${y}px,0)`;
    still = paint() ? 0 : still + 1;
    // Yapışıkken öğe yer değiştirebilir (kayan şerit, eğilen kart): dinlemeye devam; boşta durunca döngü uyur
    if (live.spec || still < 20) raf = requestAnimationFrame(loop);
  };
  const wake = () => { still = 0; if (!raf && !dead) { last = performance.now() - 16; raf = requestAnimationFrame(loop); } };

  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || dead) return;
    x = e.clientX; y = e.clientY; hit = e.target as Element;
    if (!shown) { shown = true; px = x; py = y; const d = live.drop!; d.x = x; d.y = y; d.vx = d.vy = 0; }
    if (!root.classList.contains('has-cur') || nodes[0].parentNode !== host()) sync();
    wake();
  };
  addEventListener('pointermove', move, { passive: true });
  addEventListener('scroll', () => { scrolled = true; if (shown) wake(); }, { passive: true, capture: true });
  addEventListener('resize', () => { pt.size(); sig = ''; wake(); });
  addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    down = true; if (live.cells.length) live.rip = { x, y, t: 0, a: 1.6 * calm(live.cells.map((c) => c.e)) }; else live.drop!.ve -= 5; wake();
  });
  addEventListener('pointerup', () => { if (!down) return; down = false; scrolled = true; if (live.cells.length) live.rip = { x, y, t: 0, a: 1.1 * calm(live.cells.map((c) => c.e)) }; wake(); });
  root.addEventListener('mouseleave', () => { shown = false; root.classList.remove('has-cur'); wake(); });
  // Sayfa geçişinde gövde ve <html> sınıfları yenilenir: katmanları yeniden bağla, eski öğeyi bırak
  // (geçiş anında öğe sorgusu boş döner; geçiş bitince fare kımıldamasa da altındakine yapışsın)
  const again = () => { scrolled = true; if (shown) wake(); };
  const swap = () => { sync(); sig = ''; wake(); again(); setTimeout(again, 450); setTimeout(again, 1000); };
  document.addEventListener('astro:after-swap', swap); document.addEventListener('astro:page-load', swap);
  // Ekran kartı bağlamı düşerse sistem imlecine dön
  pt.cv.addEventListener('webglcontextlost', () => { dead = true; nodes.forEach((n) => n.remove()); root.classList.remove('cur-on', 'lq-on', 'lq-hold', 'has-cur'); });
  sync();
  return true;
}
