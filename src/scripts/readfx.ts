// Okuma ve hesap sayfalarının ince hareket katmanı.
// - tween(): bir metindeki sayıları eski değerden yenisine akıtarak sayar (biçimi bozmadan).
//   Sayfadaki metin her an son değerdir; ara değerler yalnız görüntüde (::after) akar. Böylece hesap
//   yarıda okunsa, kopyalansa ya da ekran okuyucuyla dinlense de doğru sonuç alınır.
// - prose(): yazı ve makale gövdesinde kalın ifadelerin vurgusu, liste maddelerinin sırayla
//   gelmesi, tablo satırları ve sayısal hücrelerin sayması, başlıklarda bağlantı kopyalama.
// - readMeter(): sol altta kalan okuma süresi ve bölüm halkası.
// - calcFx(): hesap araçlarında çubukların eski genişlikten yenisine akması, değişim rozeti,
//   girdi satırında kısa iz. Hepsi "prefers-reduced-motion" tercihine uyar.

type Clean = () => void;
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const loc = () => (document.documentElement.lang === 'tr' ? 'tr-TR' : 'en-GB');
const TR = () => document.documentElement.lang === 'tr';

// ------------------------------------------------------------------ sayı akıtma
// Metindeki sayı parçaları sayfa diline göre okunur, ara değerler aynı biçimle yazılır.
// Yeniden biçimlenen son değer metinle birebir tutmuyorsa (sürüm no, yıl aralığı…) dokunulmaz.
const NUM = /[-−]?\d{1,3}(?:[.,\u00a0\u202f]\d{3})+(?:[.,]\d+)?|[-−]?\d+(?:[.,]\d+)?/g;
type Tok = { s: string; v: number; d: number };
// Sayılar önce sayfa dilinin biçimiyle, tutmazsa diğeriyle okunur (araçların bir kısmı
// İngilizce sayfada da TL tutarlarını Türkçe biçimde yazar).
function toks(txt: string, L = loc()): Tok[] | null {
  const tr = L === 'tr-TR', out: Tok[] = [];
  for (const m of txt.matchAll(NUM)) {
    const s = m[0];
    const neg = /^[-−]/.test(s), b = s.replace(/^[-−]/, '');
    const dec = tr ? ',' : '.', grp = tr ? /[.\u00a0\u202f]/g : /[,\u00a0\u202f]/g;
    const i = b.lastIndexOf(dec);
    const d = i >= 0 ? b.length - i - 1 : 0;
    const v = Number(b.replace(grp, '').replace(dec, '.')) * (neg ? -1 : 1);
    if (!isFinite(v)) return null;
    out.push({ s, v, d });
  }
  return out;
}
const fmtCache = new Map<string, Intl.NumberFormat>();
function fmt(v: number, d: number, grouped: boolean, L: string) {
  const k = `${L}|${d}|${grouped}`;
  let f = fmtCache.get(k);
  if (!f) { f = new Intl.NumberFormat(L, { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: grouped }); fmtCache.set(k, f); }
  return f.format(v);
}
// Her sayı için metni birebir yeniden üreten biçim (dil, gruplu / grupsuz, eksi işareti) bulunur.
function plan(txt: string) {
  const first = loc();
  for (const L of [first, first === 'tr-TR' ? 'en-GB' : 'tr-TR']) {
    const t = toks(txt, L);
    if (!t || !t.length || t.length > 4) continue;
    const parts: { d: number; g: boolean; neg: string }[] = [];
    for (const k of t) {
      const neg = k.s.startsWith('−') ? '−' : '-';
      const g = [true, false].find((g) => fmt(k.v, k.d, g, L).replace('-', neg) === k.s);
      if (g === undefined) break;
      parts.push({ d: k.d, g, neg });
    }
    if (parts.length === t.length) return { t, parts, L };
  }
  return null;
}
// Metindeki sayıların değerleri (biçimi tanınmıyorsa null)
export const values = (txt: string) => plan(txt)?.t.map((k) => k.v) || null;
const runs = new WeakMap<Element, number>();
// Ekranda o an görünen ara değer: yeni hesap gelirse sayma buradan sürer
const shown = new WeakMap<Element, string>();
export const showing = (el: Element) => shown.get(el);
// Metne dokunmadan ara değeri gösterir (read.css → .tw::after)
export function overlay(el: HTMLElement, s: string) {
  if (!el.classList.contains('tw')) {
    const c = getComputedStyle(el);
    el.style.setProperty('--twf', c.fontSize); el.style.setProperty('--twl', c.letterSpacing);
    el.classList.add('tw');
  }
  shown.set(el, s);
  el.dataset.tw = s;
}
export function settle(el: HTMLElement) {
  cancelAnimationFrame(runs.get(el) || 0);
  runs.delete(el); shown.delete(el);
  el.classList.remove('tw'); delete el.dataset.tw;
  el.style.removeProperty('--twf'); el.style.removeProperty('--twl');
}
// el'deki metni "to" metnine akıtır; "from" sayıları başlangıçtır (yoksa 0).
export function tween(el: HTMLElement, to: string, from: string | null, dur = 900, done?: () => void) {
  const p = plan(to);
  settle(el);
  if (el.textContent !== to) el.textContent = to;
  if (!p || reduce()) { done?.(); return false; }
  const f = from ? toks(from, p.L) : null;
  const start = p.t.map((k, i) => (f && f.length === p.t.length ? f[i].v : 0));
  if (start.every((v, i) => v === p.t[i].v)) { done?.(); return false; }
  // Sabit metin parçaları
  const segs: string[] = []; let last = 0;
  p.t.forEach((k) => { const i = to.indexOf(k.s, last); segs.push(to.slice(last, i)); last = i + k.s.length; });
  segs.push(to.slice(last));
  const t0 = performance.now();
  const ease = (x: number) => 1 - Math.pow(1 - x, 4);
  const step = (now: number) => {
    const x = Math.min(1, (now - t0) / dur), e = ease(x);
    let s = segs[0];
    p.t.forEach((k, i) => {
      const v = start[i] + (k.v - start[i]) * e;
      const q = p.parts[i];
      s += (x >= 1 ? k.s : fmt(v, q.d, q.g, p.L).replace('-', q.neg)) + segs[i + 1];
    });
    if (x < 1) { overlay(el, s); runs.set(el, requestAnimationFrame(step)); }
    else { settle(el); done?.(); }
  };
  step(t0);
  return true;
}

// ------------------------------------------------------------------ yazı ve makale gövdesi
const UNITS = new Set(['tl', 'm', 'mn', 'mlr', 'milyon', 'milyar', 'bin', 'k', 'm²', 'm2', 'm³', 'm3', 'kg', 't', 'ton', 'gün', 'ay', 'yıl', 'hafta', 'dk', 'sa', 'saat', 'adet', 'kişi', 'eur', 'usd', 'try', 'qar', 'days', 'months', 'years', 'weeks', 'min', 'bn', 'x', 'kat']);
export function prose(): Clean {
  const body = document.querySelector<HTMLElement>('main .prose');
  if (!body) return () => {};
  const offs: Clean[] = [];
  const still = reduce();
  const blocks = [...body.children] as HTMLElement[];
  // Liste maddeleri ve tablo satırları için sıra numarası (CSS gecikmesi)
  body.querySelectorAll<HTMLElement>(':scope > ul, :scope > ol').forEach((l) => [...l.children].forEach((li, i) => (li as HTMLElement).style.setProperty('--li', String(Math.min(i, 12)))));
  body.querySelectorAll<HTMLElement>('table').forEach((t) => t.querySelectorAll<HTMLElement>('tbody tr').forEach((r, i) => r.style.setProperty('--li', String(Math.min(i, 14)))));
  // Kalın ifadeler: sırayla vurgulanır
  body.querySelectorAll<HTMLElement>('strong').forEach((s, i) => s.style.setProperty('--si', String(i % 4)));
  // Sayı adayları: tablodaki sayısal hücreler ve yalnızca sayıdan oluşan kalın ifadeler
  // Hücre metni etkileşim sarmalayıcısına (span) alınmış olabilir: tek çocuklu en içteki öğe
  const leaf = (el: HTMLElement): HTMLElement => (el.children.length === 1 && el.firstElementChild!.textContent === el.textContent ? leaf(el.firstElementChild as HTMLElement) : el);
  const numeric = (el: HTMLElement) => {
    if (el.children.length) return false;
    const t = (el.textContent || '').trim();
    if (!t || t.length > 26 || !/\d/.test(t)) return false;
    // Sayı dışında yalnızca birim kalabilir (EN 15512, FEM 9.851 gibi kodlar sayılmaz)
    const rest = t.replace(NUM, ' ').toLocaleLowerCase('tr').replace(/[%‰€$£₺+−\-–×~≈/().,:]/g, ' ').trim().split(/\s+/).filter(Boolean);
    if (!rest.every((w) => UNITS.has(w))) return false;
    if (/^(19|20)\d{2}(\s*[–-]\s*(19|20)?\d{2})?$/.test(t)) return false; // yıllar sayılmaz
    return !!plan(t);
  };
  const nums = [...new Set([...body.querySelectorAll<HTMLElement>('td, strong')].map(leaf))].filter(numeric);
  const lit = (b: HTMLElement) => {
    b.classList.add('lit');
    if (still) return;
    nums.filter((n) => b.contains(n) && !n.dataset.counted).forEach((n, i) => {
      n.dataset.counted = '1';
      const to = (n.textContent || '').trim();
      const w = n.getBoundingClientRect().width;
      n.style.minWidth = `${w}px`; n.style.display = n.tagName === 'TD' ? '' : 'inline-block'; n.style.textAlign = getComputedStyle(n.closest('td') || n).textAlign;
      setTimeout(() => tween(n, to, null, 1100, () => { n.style.minWidth = ''; n.style.display = ''; n.style.textAlign = ''; }), 120 + i * 40);
    });
  };
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    lit(e.target as HTMLElement);
  }), { rootMargin: '0px 0px -14% 0px' });
  blocks.forEach((b) => io.observe(b));
  offs.push(() => io.disconnect());

  // Başlıklarda bağlantı kopyalama: üzerine gelince küçük işaret, tıklayınca adres panoya
  const tr = TR();
  body.querySelectorAll<HTMLElement>('h2[id], h3[id]').forEach((h) => {
    if (h.querySelector('.hlink')) return;
    const a = document.createElement('a');
    a.className = 'hlink'; a.href = `#${h.id}`;
    a.setAttribute('aria-label', tr ? 'Bu bölümün bağlantısını kopyala' : 'Copy link to this section');
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>';
    h.append(a);
  });
  const click = async (e: Event) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('.hlink');
    if (!a) return;
    e.preventDefault();
    const url = location.href.split('#')[0] + a.hash;
    history.replaceState(history.state, '', a.hash);
    let ok = true;
    try { await navigator.clipboard.writeText(url); } catch { ok = false; }
    toast(ok ? (tr ? 'Bağlantı kopyalandı' : 'Link copied') : (tr ? 'Adres çubuğuna eklendi' : 'Added to the address bar'));
    a.classList.remove('done'); void a.offsetWidth; a.classList.add('done');
  };
  body.addEventListener('click', click);
  offs.push(() => body.removeEventListener('click', click));
  return () => offs.forEach((o) => o());
}

let toastT = 0;
function toast(msg: string) {
  let t = document.querySelector<HTMLElement>('.rtoast');
  if (!t) { t = document.createElement('div'); t.className = 'rtoast'; t.setAttribute('role', 'status'); document.body.append(t); }
  t.textContent = msg;
  t.classList.remove('show'); void t.offsetWidth; t.classList.add('show');
  clearTimeout(toastT);
  toastT = window.setTimeout(() => t!.classList.remove('show'), 1800);
}

// ------------------------------------------------------------------ kalan okuma süresi
export function readMeter(): Clean {
  const body = document.querySelector<HTMLElement>('main .prose');
  if (!body) return () => {};
  const tr = TR();
  const words = (body.textContent || '').trim().split(/\s+/).length;
  if (words < 250) return () => {};
  const mins = Math.max(1, Math.round(words / 200));
  const hs = [...body.querySelectorAll<HTMLElement>(':scope > h2')];
  const el = document.createElement('div');
  el.className = 'rmeter';
  el.setAttribute('aria-hidden', 'true');
  const C = 2 * Math.PI * 15;
  el.innerHTML = `<svg viewBox="0 0 36 36"><circle class="rm-bg" cx="18" cy="18" r="15"/><circle class="rm-fg" cx="18" cy="18" r="15" stroke-dasharray="${C.toFixed(2)}" stroke-dashoffset="${C.toFixed(2)}"/><path class="rm-ok" d="M11.5 18.5l4.5 4.5 8.5-9"/></svg><span class="rm-t"><b class="rm-n">${mins}</b><small class="rm-s"></small></span>`;
  document.body.append(el);
  const fg = el.querySelector<SVGCircleElement>('.rm-fg')!;
  const n = el.querySelector<HTMLElement>('.rm-n')!;
  const s = el.querySelector<HTMLElement>('.rm-s')!;
  let raf = 0, lastTxt = '', lastSec = -1, shown = false, done = false;
  const f = () => {
    raf = 0;
    const r = body.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.55 - r.top) / r.height));
    const show = r.top < innerHeight * 0.4 && r.bottom > innerHeight * 0.2;
    if (show !== shown) { shown = show; el.classList.toggle('show', show); }
    fg.style.strokeDashoffset = (C * (1 - p)).toFixed(2);
    const fin = p > 0.97;
    if (fin !== done) { done = fin; el.classList.toggle('fin', fin); }
    const left = Math.max(1, Math.ceil(mins * (1 - p)));
    const txt = fin ? (tr ? 'Okundu' : 'Done') : `${left} ${tr ? 'dk' : 'min'}`;
    let sec = 0;
    hs.forEach((h, i) => { if (h.getBoundingClientRect().top < innerHeight * 0.45) sec = i + 1; });
    if (txt !== lastTxt) {
      lastTxt = txt;
      n.textContent = txt;
      n.classList.remove('flip'); void n.offsetWidth; n.classList.add('flip');
    }
    if (sec !== lastSec) {
      lastSec = sec;
      s.textContent = fin ? '' : hs.length ? `${tr ? 'bölüm' : 'section'} ${Math.max(1, sec)}/${hs.length}` : (tr ? 'kaldı' : 'left');
    }
  };
  const on = () => { if (!raf) raf = requestAnimationFrame(f); };
  el.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce() ? 'auto' : 'smooth' }));
  f();
  addEventListener('scroll', on, { passive: true });
  addEventListener('resize', on);
  return () => { removeEventListener('scroll', on); removeEventListener('resize', on); el.remove(); };
}

// ------------------------------------------------------------------ hesap araçları
// Çubuk grafikler her hesapta yeniden yazılır; satır adına göre eski genişlikten yenisine akar.
export function calcFx(): Clean {
  const offs: Clean[] = [];
  const still = reduce();
  document.querySelectorAll<HTMLElement>('main .bars').forEach((bars) => {
    const key = (r: Element) => (r.firstElementChild?.textContent || '').trim();
    let prev = new Map<string, { w: string; v: string }>();
    const snap = () => {
      const m = new Map<string, { w: string; v: string }>();
      bars.querySelectorAll('.r').forEach((r) => m.set(key(r), { w: (r.querySelector('.t i') as HTMLElement | null)?.style.width || '0%', v: r.querySelector('.v')?.textContent || '' }));
      return m;
    };
    prev = snap();
    const mo = new MutationObserver((ms) => {
      if (!ms.some((m) => m.type === 'childList' && m.target === bars)) return;
      if (!still) bars.querySelectorAll('.r').forEach((r, n) => {
        const old = prev.get(key(r));
        const i = r.querySelector<HTMLElement>('.t i'), v = r.querySelector<HTMLElement>('.v');
        if (!old) { r.animate([{ opacity: 0, transform: 'translateX(-10px)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: n * 40, easing: 'cubic-bezier(.2,.7,.1,1)', fill: 'backwards' }); return; }
        if (i && old.w !== i.style.width) i.animate([{ width: old.w }, { width: i.style.width }], { duration: 700, easing: 'cubic-bezier(.2,.7,.1,1)' });
        if (v && old.v && old.v !== v.textContent) tween(v, v.textContent || '', old.v, 700);
      });
      prev = snap();
    });
    mo.observe(bars, { childList: true });
    offs.push(() => mo.disconnect());
  });
  // Girdi satırında kısa iz: değeri değişen alanın etiketi bir an parlar
  const inputs = document.querySelector<HTMLElement>('main .inputs, main .calc');
  if (inputs && !still) {
    const tick = (e: Event) => {
      const l = (e.target as Element).closest<HTMLElement>('label, .in, .seg');
      if (!l) return;
      l.classList.remove('tick'); void l.offsetWidth; l.classList.add('tick');
    };
    inputs.addEventListener('input', tick);
    inputs.addEventListener('change', tick);
    offs.push(() => { inputs.removeEventListener('input', tick); inputs.removeEventListener('change', tick); });
  }
  return () => offs.forEach((o) => o());
}

// Sonuç kutusundaki ana değerin değişim rozeti: "+%3,2" yukarı süzülerek kaybolur.
export function deltaChip(el: HTMLElement, from: number, to: number) {
  if (reduce() || !from || from === to || !isFinite(from) || !isFinite(to)) return;
  const box = el.closest<HTMLElement>('.total');
  if (!box) return;
  const pct = ((to - from) / Math.abs(from)) * 100;
  if (Math.abs(pct) < 0.05) return;
  const tr = TR();
  const v = new Intl.NumberFormat(loc(), { maximumFractionDigits: Math.abs(pct) < 10 ? 1 : 0 }).format(Math.abs(pct));
  const c = document.createElement('span');
  c.className = `dchip ${pct > 0 ? 'up' : 'dn'}`;
  c.setAttribute('aria-hidden', 'true');
  c.textContent = `${pct > 0 ? '▲' : '▼'} ${tr ? `%${v}` : `${v}%`}`;
  box.querySelectorAll('.dchip').forEach((o) => o.remove());
  box.append(c);
  // Rozet ana rakamın sağ üstüne oturur (kutunun köşesindeki başka etiketlerle çakışmasın)
  const rg = document.createRange(); rg.selectNodeContents(el);
  const tr2 = rg.getBoundingClientRect(), br = box.getBoundingClientRect();
  const x = Math.min(tr2.right - br.left + 8, br.width - c.offsetWidth - 12);
  c.style.left = `${Math.max(12, x)}px`; c.style.right = 'auto';
  c.style.top = `${Math.max(8, tr2.top - br.top - c.offsetHeight * 0.8)}px`;
  c.addEventListener('animationend', () => c.remove());
}
