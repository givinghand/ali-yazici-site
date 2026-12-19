// "Kısaca" sahnesi (Stage.astro fly): bölüm sabitken her satır ekrana dağılmış harflerden toplanır,
// büyür, rakamlar sayar; sonraki satıra geçerken kameraya doğru uçup geçer. Arkada kaydırma hızına bağlı
// süzülen cisimler (I-kiriş, cıvata, €, ülke kodları); patlama yok, geçişler yumuşak.
// Mobilde sahne sabitlenmez: satırlar alt alta, her biri ekrana girerken toplanır.
// "prefers-reduced-motion" açıkken düz metin kalır.

type Clean = () => void;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (k: number) => 1 - Math.pow(1 - clamp(k), 3);
const easeIn = (k: number) => Math.pow(clamp(k), 2.2);
function rng(seed: number) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

type Num = { el: HTMLElement; to: number; dec: number; sep: string; last: string };
type Line = { el: HTMLElement; nums: Num[]; done: boolean };

// Satırı kelime > harf olarak böler; rakam grubu tek parça uçar ve sayar.
function split(line: HTMLElement, seed: number): Line {
  const text = (line.textContent || '').trim();
  const r = rng(seed);
  const nums: Num[] = [];
  line.textContent = '';
  line.setAttribute('aria-hidden', 'true');
  const words = text.split(/\s+/);
  const total = text.replace(/\s/g, '').length;
  let ci = 0;
  words.forEach((w, wi) => {
    const wd = document.createElement('i');
    wd.className = 'fw';
    const parts = /[\u0600-\u06FF]/.test(w) ? [w] : w.match(/[€$]?\d+(?:[.,]\d+)?|./gu) || [];
    parts.forEach((ch) => {
      const c = document.createElement('i');
      c.className = 'fc';
      const isNum = /\d/.test(ch);
      // Harfler ekranın dört bir yanına dağılmış başlar; bazıları kameranın arkasından gelir (büyük)
      // Sakin toplanma: harfler hafifçe aşağıdan ve yakından, küçük açıyla süzülerek yerine oturur
      const ang = Math.PI * (0.15 + r() * 0.7), rad = 3 + r() * 6;
      c.style.cssText = `--dx:${(Math.cos(ang) * rad * 0.6).toFixed(1)};--dy:${(Math.sin(ang) * rad).toFixed(1)};--r:${((r() - 0.5) * 16).toFixed(0)};--s:${(0.82 + r() * 0.12).toFixed(2)};--d:${((ci / Math.max(1, total)) * 0.4 + r() * 0.03).toFixed(3)}`;
      if (isNum) {
        c.classList.add('fn');
        const m = ch.match(/(\d+)(?:([.,])(\d+))?/)!;
        const pre = ch.slice(0, ch.indexOf(m[0]));
        nums.push({ el: c, to: parseFloat(m[1] + (m[3] ? '.' + m[3] : '')), dec: m[3] ? m[3].length : 0, sep: m[2] || ',', last: '' });
        c.dataset.pre = pre;
        c.textContent = ch;
      } else c.textContent = ch;
      ci += ch.length;
      wd.append(c);
    });
    line.append(wd, wi < words.length - 1 ? ' ' : '');
  });
  return { el: line, nums, done: false };
}

const fmtNum = (n: Num, k: number) => {
  const v = n.to * k;
  return (n.el.dataset.pre || '') + v.toFixed(n.dec).replace('.', n.sep);
};

// ── Arka plan: kameraya doğru uçan cisimler ──────────────────────────────
type Kind = 'dot' | 'beam' | 'bolt' | 'euro' | 'tag' | 'pin' | 'arrow';
type Obj = { x: number; y: number; z: number; k: Kind; rot: number; vr: number; t: string; hue: number };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; hue: number };
type Ring = { x: number; y: number; r: number; life: number; hue: number };
const COL = ['95,224,211', '234,242,251', '255,168,119'];

function field(cv: HTMLCanvasElement, tags: string[], small: boolean) {
  const ctx = cv.getContext('2d')!;
  const r = rng(91);
  let w = 0, h = 0, dpr = 1;
  let act = 0, speed = 0.18, target = 0.18, mx = 0, my = 0, pmx = 0, pmy = 0;
  const objs: Obj[] = [];
  const sparks: Spark[] = [];
  const rings: Ring[] = [];
  const N = small ? 40 : 90;
  const pick = (): Kind => {
    const q = r();
    if (q < 0.55) return 'dot';
    if (act === 0) return q < 0.72 ? 'beam' : q < 0.86 ? 'bolt' : 'euro';
    if (act === 1) return q < 0.75 ? 'tag' : q < 0.9 ? 'pin' : 'beam';
    return q < 0.8 ? 'euro' : q < 0.92 ? 'arrow' : 'bolt';
  };
  const spawn = (o: Partial<Obj> = {}, far = true): Obj => {
    const k = pick();
    return { x: (r() - 0.5) * 3.2, y: (r() - 0.5) * 2.2, z: far ? 0.7 + r() * 0.3 : 0.08 + r() * 0.92, k, rot: r() * 6.28, vr: (r() - 0.5) * 0.5, t: tags.length ? tags[Math.floor(r() * tags.length)] : '', hue: k === 'dot' ? 1 : act, ...o };
  };
  for (let i = 0; i < N; i++) objs.push(spawn({}, false));
  const size = () => {
    dpr = Math.min(2, devicePixelRatio || 1);
    w = cv.clientWidth; h = cv.clientHeight;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  size();

  const glyph = (o: Obj, sx: number, sy: number, s: number, a: number) => {
    const c = COL[o.hue];
    ctx.save();
    ctx.translate(sx, sy); ctx.rotate(o.rot);
    ctx.strokeStyle = `rgba(${c},${a})`; ctx.fillStyle = `rgba(${c},${a})`;
    ctx.lineWidth = Math.max(0.8, s * 0.06);
    if (o.k === 'beam') {
      // I-kiriş kesiti
      const b = s, t = s * 0.16;
      ctx.beginPath();
      ctx.moveTo(-b / 2, -b / 2); ctx.lineTo(b / 2, -b / 2); ctx.lineTo(b / 2, -b / 2 + t); ctx.lineTo(t / 2, -b / 2 + t); ctx.lineTo(t / 2, b / 2 - t); ctx.lineTo(b / 2, b / 2 - t); ctx.lineTo(b / 2, b / 2);
      ctx.lineTo(-b / 2, b / 2); ctx.lineTo(-b / 2, b / 2 - t); ctx.lineTo(-t / 2, b / 2 - t); ctx.lineTo(-t / 2, -b / 2 + t); ctx.lineTo(-b / 2, -b / 2 + t); ctx.closePath();
      ctx.stroke();
    } else if (o.k === 'bolt') {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) { const q = (i / 6) * 6.283; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(q) * s * 0.5, Math.sin(q) * s * 0.5); }
      ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, s * 0.22, 0, 6.283); ctx.stroke();
    } else if (o.k === 'euro' || o.k === 'tag' || o.k === 'arrow') {
      ctx.rotate(-o.rot * 0.85);
      ctx.font = `800 ${Math.round(s)}px Archivo, Inter, sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const txt = o.k === 'euro' ? '€' : o.k === 'arrow' ? '↘' : o.t;
      if (o.k === 'tag') ctx.strokeText(txt, 0, 0); else ctx.fillText(txt, 0, 0);
    } else if (o.k === 'pin') {
      ctx.rotate(-o.rot);
      ctx.beginPath(); ctx.arc(0, -s * 0.2, s * 0.3, Math.PI * 0.85, Math.PI * 0.15); ctx.lineTo(0, s * 0.5); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -s * 0.2, s * 0.1, 0, 6.283); ctx.fill();
    }
    ctx.restore();
  };

  let last = performance.now();
  const frame = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    speed += (target - speed) * Math.min(1, dt * 4);
    target += (0.18 - target) * Math.min(1, dt * 1.6);
    pmx += (mx - pmx) * 0.06; pmy += (my - pmy) * 0.06;
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2 - pmx * 40, cy = h / 2 - pmy * 30, f = Math.min(w, h) * 0.55;
    const warp = clamp(Math.abs(speed) / 2.2);
    for (const o of objs) {
      const z0 = o.z;
      o.z -= speed * dt * 0.5;
      o.rot += o.vr * dt * (1 + warp * 3);
      if (o.z < 0.04) Object.assign(o, spawn({ z: 1 }));
      else if (o.z > 1) Object.assign(o, spawn({ z: 0.06 }));
      const sx = cx + (o.x / o.z) * f, sy = cy + (o.y / o.z) * f;
      if (sx < -200 || sx > w + 200 || sy < -200 || sy > h + 200) { if (o.z < 0.5) Object.assign(o, spawn({ z: 1 })); continue; }
      const near = 1 - o.z;
      const a = clamp(near * 1.3) * (o.z < 0.12 ? o.z / 0.12 : 1);
      if (o.k === 'dot') {
        const px = cx + (o.x / z0) * f, py = cy + (o.y / z0) * f;
        ctx.strokeStyle = `rgba(${COL[1]},${a * 0.8})`;
        ctx.lineWidth = Math.max(0.6, near * 2.2);
        ctx.beginPath(); ctx.moveTo(px - (sx - px) * warp * 6, py - (sy - py) * warp * 6); ctx.lineTo(sx + 0.01, sy); ctx.stroke();
      } else glyph(o, sx, sy, (small ? 10 : 14) / o.z, a * 0.75);
    }
    for (let i = rings.length - 1; i >= 0; i--) {
      const g = rings[i]; g.life -= dt * 0.9; g.r += dt * Math.max(w, h) * 0.9;
      if (g.life <= 0) { rings.splice(i, 1); continue; }
      ctx.strokeStyle = `rgba(${COL[g.hue]},${g.life * 0.7})`; ctx.lineWidth = 1 + g.life * 5;
      ctx.beginPath(); ctx.arc(g.x, g.y, g.r, 0, 6.283); ctx.stroke();
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i]; p.life -= dt * 0.8;
      if (p.life <= 0) { sparks.splice(i, 1); continue; }
      const ox = p.x, oy = p.y;
      p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.985; p.vy = p.vy * 0.985 + 120 * dt;
      ctx.strokeStyle = `rgba(${COL[p.hue]},${p.life})`; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(ox - p.vx * 0.03, oy - p.vy * 0.03); ctx.lineTo(p.x, p.y); ctx.stroke();
    }
  };
  return {
    frame, size,
    setAct(i: number) { act = i; },
    kick(v: number) { target = clamp(target + v, -3, 3.2); },
    mouse(x: number, y: number) { mx = x; my = y; },
    burst(hue: number, x = w / 2, y = h / 2) {
      rings.push({ x, y, r: 10, life: 1, hue }, { x, y, r: 0, life: 0.7, hue: 1 });
      for (let i = 0; i < (small ? 40 : 90); i++) {
        const q = r() * 6.283, v = 200 + r() * 700;
        sparks.push({ x, y, vx: Math.cos(q) * v, vy: Math.sin(q) * v * 0.7, life: 0.6 + r() * 0.5, hue: r() < 0.6 ? hue : 1 });
      }
      target = clamp(target + 1.4, -3, 3.2);
    },
  };
}

export function flyStage(): Clean {
  const offs: Clean[] = [];
  document.querySelectorAll<HTMLElement>('[data-fly]').forEach((sec) => offs.push(run(sec)));
  return () => offs.forEach((o) => o());
}

function run(sec: HTMLElement): Clean {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const h2 = sec.querySelector<HTMLElement>('.fly-h')!;
  const els = [...h2.querySelectorAll<HTMLElement>('.fl')];
  if (!els.length) return () => {};
  if (!h2.dataset.split) {
    h2.setAttribute('aria-label', els.map((e) => (e.textContent || '').trim()).join(' '));
    h2.dataset.split = '1';
  }
  const lines = els.map((el, i) => split(el, 17 + i * 101));
  const n = lines.length;
  const hud = sec.querySelector<HTMLElement>('.fly-n b');
  const ticks = [...sec.querySelectorAll<HTMLElement>('.fly-hud i')];
  const cv = sec.querySelector<HTMLCanvasElement>('.fly-cv')!;
  const mobile = () => innerWidth <= 700;
  sec.classList.add('fly-on');
  const fx = field(cv, (cv.dataset.tags || '').split(/\s+/).filter(Boolean), mobile());

  let visible = false, raf = 0, lastY = scrollY, curAct = -1, smP = -1;
  const smA: number[] = lines.map(() => -1);
  // Kaydırma hedefe doğrudan atlamaz: her karede yumuşakça yaklaşır (pürüzsüz, sarsıntısız)
  const glide = (cur: number, tgt: number) => (cur < 0 || Math.abs(tgt - cur) < 0.0005 ? tgt : cur + (tgt - cur) * 0.12);
  const setNums = (L: Line, k: number) => L.nums.forEach((m) => { const s = fmtNum(m, ease(k)); if (s !== m.last) { m.el.textContent = s; m.last = s; } });

  const layout = () => {
    const vh = innerHeight, R = sec.getBoundingClientRect();
    if (!mobile()) {
      // Sahneye girerken ilk satır toplanmaya başlar; sabit kaldığı sürede üç perde
      const lead = vh * 0.15;
      smP = glide(smP, clamp((lead - R.top) / (R.height - vh + lead)));
      const P = smP;
      const seg = P * n;
      let act = 0;
      lines.forEach((L, i) => {
        const u = seg - i;
        const a = ease(u / 0.42);
        const x = i < n - 1 ? easeIn((u - 0.74) / 0.26) : 0;
        const v = clamp((u + 0.3) / 0.3) * (1 - x);
        const grow = 0.5 + 0.5 * a + clamp((u - 0.42) / 0.36) * 0.07;
        const sc = grow * (1 + x * 0.28);
        const s = L.el.style;
        s.setProperty('--a', a.toFixed(3));
        s.setProperty('--v', v.toFixed(3));
        s.setProperty('--sc', sc.toFixed(3));
        s.setProperty('--bl', (x * 10).toFixed(1) + 'px');
        s.setProperty('--y', ((1 - a) * 4 - x * 7).toFixed(2) + 'vh');
        L.el.classList.toggle('live', v > 0.02);
        setNums(L, clamp(u / 0.5));
        if (u >= -0.05) act = i;
        ticks[i]?.style.setProperty('--f', clamp(u).toFixed(3));
      });
      if (act !== curAct) { curAct = act; fx.setAct(act); if (hud) hud.textContent = String(act + 1).padStart(2, '0'); }
    } else {
      lines.forEach((L, i) => {
        const r = L.el.getBoundingClientRect();
        // Satır ekranın ortasına yaklaşınca toplanmaya başlar, üst-orta bölgede tamamlanır
        smA[i] = glide(smA[i], clamp((vh * 0.62 - r.top) / (vh * 0.32)));
        const a = ease(smA[i]);
        const s = L.el.style;
        s.setProperty('--a', a.toFixed(3)); s.setProperty('--v', '1'); s.setProperty('--sc', (0.94 + 0.06 * a).toFixed(3));
        s.setProperty('--bl', '0px'); s.setProperty('--y', '0px');
        L.el.classList.add('live');
        setNums(L, a);
        if (a > 0.3) fx.setAct(i);
      });
    }
  };

  const loop = (t: number) => { raf = 0; if (!visible) return; layout(); fx.frame(t); raf = requestAnimationFrame(loop); };
  const onScroll = () => {
    const dy = scrollY - lastY; lastY = scrollY;
    if (visible) fx.kick(clamp(dy / 160, -0.5, 0.5));
    layout();
  };
  const onMove = (e: PointerEvent) => fx.mouse(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5);
  const onResize = () => { fx.size(); layout(); };
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(loop);
  });
  io.observe(sec);
  layout();
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onResize);
  sec.addEventListener('pointermove', onMove);
  return () => {
    io.disconnect(); cancelAnimationFrame(raf);
    removeEventListener('scroll', onScroll); removeEventListener('resize', onResize); sec.removeEventListener('pointermove', onMove);
  };
}
