// Okuma ve hesap sayfalarının ince hareket katmanı.
// - tween(): bir metindeki sayıları eski değerden yenisine akıtarak sayar (biçimi bozmadan).
//   Sayfadaki metin her an son değerdir; ara değerler yalnız görüntüde (::after) akar. Böylece hesap
//   yarıda okunsa, kopyalansa ya da ekran okuyucuyla dinlense de doğru sonuç alınır.
// - prose(): başlıklarda bağlantı kopyalama. Gövde metni, listeler ve tablo değerleri ilk karede son
//   hâliyle durur; gecikmeli belirme ve sayma yoktur.
// - readMeter(): bölüm şeridinde kalan okuma süresi. sonBolum(): uzun yazıda kalınan bölüme dönüş.
// - calcFx(): hesap araçlarında girdi satırında kısa iz. Hepsi "prefers-reduced-motion" tercihine uyar.

import { kaydirinca, simdi } from './kare';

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
export function prose(): Clean {
  const body = document.querySelector<HTMLElement>('main .prose');
  if (!body) return () => {};
  const offs: Clean[] = [];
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
export function toast(msg: string) {
  let t = document.querySelector<HTMLElement>('.rtoast');
  if (!t) { t = document.createElement('div'); t.className = 'rtoast'; t.setAttribute('role', 'status'); document.body.append(t); }
  t.textContent = msg;
  t.classList.remove('show'); void t.offsetWidth; t.classList.add('show');
  clearTimeout(toastT);
  toastT = window.setTimeout(() => t!.classList.remove('show'), 1800);
}

// ------------------------------------------------------------------ kalan okuma süresi
// Süre bölüm şeridinde durur (pagefx.ts → subnav); metnin üstünde ayrı bir gösterge yoktur.
export function readMeter(): Clean {
  const body = document.querySelector<HTMLElement>('main .prose');
  const el = document.querySelector<HTMLElement>('.sn-r');
  if (!body || !el) return () => {};
  const tr = TR();
  const mins = Math.max(1, Math.round((body.textContent || '').trim().split(/\s+/).length / 200));
  let son = '';
  const f = () => {
    const r = body.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.55 - r.top) / r.height));
    const txt = p > 0.97 ? (tr ? 'Bitti' : 'Done') : `${Math.max(1, Math.ceil(mins * (1 - p)))} ${tr ? 'dk' : 'min'}`;
    return () => { if (txt !== son) { son = txt; el.textContent = txt; } };
  };
  simdi(f);
  return kaydirinca(f);
}

// ------------------------------------------------------------------ kalınan bölüm
// Uzun yazıda okunan son bölüm bu tarayıcıda saklanır; geri gelince içindekilerin üstünde tek bağlantı çıkar.
export function sonBolum(): Clean {
  const body = document.querySelector<HTMLElement>('main .prose');
  const hs = body ? [...body.querySelectorAll<HTMLElement>(':scope > h2[id]')] : [];
  if (!body || hs.length < 5) return () => {};
  const tr = TR(), ad = `ay-bolum:${location.pathname}`;
  const oku = () => { try { return localStorage.getItem(ad) || ''; } catch { return ''; } };
  const eski = document.getElementById(oku());
  const baslik = (h: HTMLElement) => { const c = h.cloneNode(true) as HTMLElement; c.querySelectorAll('.hlink').forEach((x) => x.remove()); return (c.textContent || '').trim(); };
  let kutu: HTMLElement | null = null;
  if (eski && hs.indexOf(eski) > 0 && scrollY < innerHeight && !location.hash) {
    kutu = document.createElement('p');
    kutu.className = 'article devam-et';
    const a = document.createElement('a');
    a.href = `#${eski.id}`; a.textContent = baslik(eski);
    kutu.append(tr ? 'Kaldığınız bölüm: ' : 'Where you left off: ', a);
    (document.querySelector('main .ptoc') || body).before(kutu);
  }
  let son = eski?.id || '';
  const f = () => {
    let s = '';
    if (scrollY > innerHeight * 0.8) for (const h of hs) { if (h.getBoundingClientRect().top < innerHeight * 0.45) s = h.id; else break; }
    return () => { if (s && s !== son) { son = s; try { localStorage.setItem(ad, s); } catch {} } };
  };
  const off = kaydirinca(f, false);
  return () => { off(); kutu?.remove(); };
}

// ------------------------------------------------------------------ hesap araçları
export function calcFx(): Clean {
  const offs: Clean[] = [];
  const still = reduce();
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
