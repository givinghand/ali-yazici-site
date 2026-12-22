// Tüm sayfalarda çalışan etkileşimler. View Transitions ile her sayfa geçişinde yeniden kurulur.
import { hero } from './hero';
import { intro, split, marquee, cursor, ambient, tilt, spotlight, rails, scrollFx, ripple, interact } from './fx';
import { stage } from './stage';
import { flyStage } from './flystage';
import { edu, certs } from './edu';
import { autoReveal, sectionGates, subnav, filterInk, liveOut, wideTables, postImages } from './pagefx';
import { prose, readMeter, calcFx, overlay, settle } from './readfx';
import { listen } from './listen';
import { approach, tlFollow } from './homefx';
import { landing } from './landing';
import { kayit, puan } from '../lib/ara';
import { olay } from './olay';
import { kaydirinca, simdi, degisken } from './kare';
import { uyku } from './uyku';

let cleanups: (() => void)[] = [];
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function reveal() {
  const els = [...document.querySelectorAll<HTMLElement>('.rv')];
  const vh = innerHeight;
  // Yalnızca ekranın altında kalanlar animasyonla gelir; ilk ekrandaki içerik hemen görünür.
  // Önce tüm konumlar okunur, sonra sınıflar yazılır (okuma–yazma karışırsa her öğede düzen yeniden hesaplanır)
  const below = els.map((el) => el.getBoundingClientRect().top > vh * 0.92);
  els.forEach((el, i) => { if (below[i]) el.classList.add('pre'); });
  const io = new IntersectionObserver((ents) => ents.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target as HTMLElement;
    el.classList.remove('pre');
    if (el.classList.contains('gantt')) el.classList.add('on');
    el.querySelectorAll<HTMLElement>('[data-s]').forEach((b) => b.style.setProperty('--s', '1'));
    el.querySelectorAll<HTMLElement>('.count').forEach(count);
    io.unobserve(el);
  }), { rootMargin: matchMedia('(max-width: 700px)').matches ? '0px 0px 12% 0px' : '0px 0px -8% 0px' });
  els.forEach((el) => io.observe(el));
  // Ekrandakiler için de sayaçları başlat
  els.filter((el) => !el.classList.contains('pre')).forEach((el) => {
    if (el.classList.contains('gantt')) el.classList.add('on');
    el.querySelectorAll<HTMLElement>('[data-s]').forEach((b) => requestAnimationFrame(() => b.style.setProperty('--s', '1')));
    el.querySelectorAll<HTMLElement>('.count').forEach(count);
    io.unobserve(el);
  });
  cleanups.push(() => io.disconnect());
}

function count(el: HTMLElement) {
  if (el.dataset.done) return;
  el.dataset.done = '1';
  const to = +(el.dataset.to || 0), dec = +(el.dataset.dec || 0);
  const fmt = (v: number) => (dec ? v.toFixed(dec).replace('.', /^(tr|de|fr|es|ru)$/.test(document.documentElement.lang) ? ',' : '.') : String(Math.round(v)));
  // Metin her zaman gerçek değerdir; sayma yalnız görüntüde akar (readfx.ts → overlay)
  el.textContent = fmt(to);
  if (reduce()) return;
  const t0 = performance.now(), d = 1600;
  const step = (now: number) => {
    const k = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - k, 4);
    if (k < 1) { overlay(el, fmt(to * e)); requestAnimationFrame(step); } else settle(el);
  };
  requestAnimationFrame(step);
}

function typer() {
  const el = document.getElementById('role');
  if (!el || reduce()) return;
  const roles: string[] = JSON.parse(el.dataset.roles || '[]');
  let i = 0, n = roles[0].length, del = false, id = 0;
  const tick = () => {
    const r = roles[i];
    n += del ? -1 : 1;
    el.textContent = r.slice(0, n) || '\u200b'; // boşken de satır yüksekliği korunur
    let wait = del ? 28 : 55;
    if (!del && n >= r.length) { del = true; wait = 2200; }
    else if (del && n <= 0) { del = false; i = (i + 1) % roles.length; wait = 300; }
    id = window.setTimeout(tick, wait);
  };
  id = window.setTimeout(() => { del = true; tick(); }, 2600);
  cleanups.push(() => clearTimeout(id));
}

function nav() {
  const n = document.querySelector<HTMLElement>('.nav');
  if (!n) return;
  const btn = n.querySelector<HTMLElement>('.menu-btn');
  btn?.addEventListener('click', () => {
    const o = n.classList.toggle('open');
    document.documentElement.classList.toggle('open-menu', o);
    btn.setAttribute('aria-expanded', String(o));
    btn.setAttribute('aria-label', (o ? btn.dataset.kapat : btn.dataset.ac) || '');
  });
  n.querySelectorAll('ul a').forEach((a) => a.addEventListener('click', () => { n.classList.remove('open'); document.documentElement.classList.remove('open-menu'); btn?.setAttribute('aria-expanded', 'false'); btn?.setAttribute('aria-label', btn.dataset.ac || ''); }));
  document.documentElement.classList.remove('open-menu');
  const dark = [...document.querySelectorAll<HTMLElement>('[data-nav-dark]')];
  const check = () => {
    const y = 34, ust = dark.some((d) => { const r = d.getBoundingClientRect(); return r.top <= y && r.bottom >= y; });
    return () => { n.classList.toggle('on-bp', !n.classList.contains('open') && ust); };
  };
  simdi(check);
  cleanups.push(kaydirinca(check, false));
}

function progress() {
  const p = document.querySelector<HTMLElement>('.prog');
  const art = document.querySelector<HTMLElement>('.prose');
  if (!p || !art) return;
  const f = () => {
    const r = art.getBoundingClientRect(), k = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight * 0.6)));
    return () => { p.style.transform = `scaleX(${k})`; };
  };
  simdi(f);
  cleanups.push(kaydirinca(f, false));
}

function magnetic() {
  if (reduce() || !matchMedia('(hover: hover)').matches) return;
  document.querySelectorAll<HTMLElement>('.mag').forEach((b) => {
    const mv = (e: PointerEvent) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
    };
    const out = () => { b.style.transform = ''; };
    b.style.transition = 'transform .5s cubic-bezier(.2,.7,.1,1), color .35s';
    b.addEventListener('pointermove', mv); b.addEventListener('pointerleave', out);
  });
}

function spy() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.cv-side nav a')];
  if (!links.length) return;
  const map = new Map(links.map((a) => [a.hash.slice(1), a]));
  const io = new IntersectionObserver((ents) => ents.forEach((e) => {
    if (e.isIntersecting) { links.forEach((l) => l.classList.remove('on')); map.get(e.target.id)?.classList.add('on'); }
  }), { rootMargin: '-30% 0px -60% 0px' });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  cleanups.push(() => io.disconnect());
}

function filters() {
  // kategori düğmeleri + arama kutusu birlikte süzer
  const apply = (target: Element) => {
    const bar = document.querySelector<HTMLElement>(`.filters[data-for="#${target.id}"]`);
    const cat = bar?.querySelector<HTMLElement>('[aria-pressed="true"]')?.dataset.f || '';
    const inp = document.querySelector<HTMLInputElement>(`[data-search="#${target.id}"]`);
    const q = (inp?.value || '').trim();
    let n = 0;
    const items = [...target.querySelectorAll<HTMLElement>('[data-cat]')];
    const puanlar = items.map((it) => (cat && it.dataset.cat !== cat ? 0 : puan((it as any).ara ??= kayit(it.dataset.q || it.textContent || '', it.dataset.ad || ''), q)));
    // Türkçe harfiyle birebir eşleşen kayıt varsa yalnız onlar gösterilir (kür yazınca döviz kuru gelmez)
    const tam = /[çğıöşüâî]/i.test(q) && puanlar.some((p) => p > 1);
    items.forEach((it, i) => {
      const p = puanlar[i], ok = p > (tam ? 1 : 0);
      it.hidden = !ok; it.style.order = q && p === 3 ? '-1' : '';
      if (ok) { n++; it.classList.add('in'); }
    });
    target.querySelectorAll<HTMLElement>('.gl-g').forEach((g) => {
      const acik = [...g.querySelectorAll<HTMLElement>('[data-cat]:not([hidden])')];
      g.hidden = !acik.length; g.style.order = acik.some((x) => x.style.order === '-1') ? '-1' : '';
    });
    const none = document.querySelector<HTMLElement>('.psearch-none');
    if (none) none.hidden = n > 0;
  };
  document.querySelectorAll<HTMLElement>('.filters').forEach((bar) => {
    const target = document.querySelector(bar.dataset.for!)!;
    bar.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('button');
      if (!b) return;
      bar.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      apply(target);
    });
  });
  document.querySelectorAll<HTMLInputElement>('[data-search]').forEach((inp) => {
    const target = document.querySelector(inp.dataset.search!)!;
    inp.addEventListener('input', () => apply(target));
  });
}

// Özet metni kaydırdıkça kelime kelime aydınlanır; zaman çizgisi kaydırdıkça dolar
function scrollStory() {
  const scrubs = [...document.querySelectorAll<HTMLElement>('[data-scrub]')];
  scrubs.forEach((el) => {
    if (el.dataset.split) return;
    el.dataset.split = '1';
    const words = (el.textContent || '').trim().split(/\s+/);
    el.textContent = '';
    words.forEach((w, i) => {
      const s = document.createElement('span');
      s.className = 'w' + (/\d|USD|LEED|İTÜ|ITU|ÜÇGE/.test(w) ? ' hot' : '');
      s.textContent = w;
      el.append(s, i < words.length - 1 ? ' ' : '');
    });
  });
  const tls = [...document.querySelectorAll<HTMLElement>('[data-tl]')];
  const stages = [...document.querySelectorAll<HTMLElement>('[data-stage]')];
  if (!scrubs.length && !tls.length && !stages.length) return;
  const still = reduce();
  const f = () => {
    const vh = innerHeight, yaz: (() => void)[] = [];
    if (!still) scrubs.forEach((el) => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.88 - r.top) / (r.height + vh * 0.3)));
      const ws = el.querySelectorAll('.w'), n = Math.round(p * ws.length);
      // İlerleme yalnız onu kullanan çizgiye yazılır (üst öğeye yazılınca bütün kelimelerin stili yenileniyordu)
      yaz.push(() => { ws.forEach((w, i) => w.classList.toggle('lit', i < n)); el.parentElement?.querySelectorAll<HTMLElement>('.ozx-rule i').forEach((i) => degisken(i, '--sp', p.toFixed(3))); });
    });
    tls.forEach((tl) => {
      const r = tl.getBoundingClientRect(), k = String(Math.min(1, Math.max(0, (vh * 0.55 - r.top) / r.height)));
      yaz.push(() => tl.querySelectorAll<HTMLElement>('.tl-rail i').forEach((i) => degisken(i, '--tlp', k)));
      if (still) tl.querySelectorAll<HTMLElement>('.tl-item').forEach((it) => it.classList.toggle('seen', it.getBoundingClientRect().top < vh * 0.6)); // hareketli modda homefx.ts tlFollow yönetir
    });
    // Sahne: bölüm sabitken 0→1 ilerleme; satırlar sırayla belirir
    if (!still) stages.forEach((st) => {
      const r = st.getBoundingClientRect();
      // Mobilde sahne sabitlenmez (kısa blok): satırlar ekrana girerken açılır
      const p = r.height > vh ? -r.top / (r.height - vh) : (vh * 0.95 - r.top) / (r.height * 0.8);
      yaz.push(() => degisken(st, '--p', Math.min(1, Math.max(0, p)).toFixed(3)));
    });
    return () => yaz.forEach((y) => y());
  };
  if (still) { stages.forEach((st) => st.style.setProperty('--p', '1')); scrubs.forEach((el) => el.querySelectorAll('.w').forEach((w) => w.classList.add('lit'))); }
  simdi(f);
  cleanups.push(kaydirinca(f));
}

// Kahraman sahnesi: masaüstünde sabitlenmiş bölümde kaydırma ilerlemesi (--hp), dört rakamın sırayla gelişi,
// imleç ışığı. Mobilde/hareket azaltıldığında rakamlar ekrana girince açılır.
function heroScroll() {
  const hx = document.querySelector<HTMLElement>('[data-hx]');
  if (!hx) return;
  const specs = [...hx.querySelectorAll<HTMLElement>('.hx-s')];
  const cv = hx.querySelector<HTMLCanvasElement>('canvas');
  const show = (el: HTMLElement, on: boolean) => {
    el.classList.toggle('on', on);
    if (on) el.querySelectorAll<HTMLElement>('.count').forEach(count);
  };
  const pinned = () => hx.getBoundingClientRect().height > innerHeight * 1.2;
  let io: IntersectionObserver | null = null;
  // --hp yalnız onu kullanan öğelere yazılır: bütün kahramanın stili her karede yenilenmez
  const hpEls = [...hx.querySelectorAll<HTMLElement>('.hx-a3, .hx-copy, .hx-cue')];
  const spot = hx.querySelector<HTMLElement>('.hx-spot');
  const f = () => {
    const r = hx.getBoundingClientRect();
    if (r.height <= innerHeight * 1.2) return () => { hpEls.forEach((el) => degisken(el, '--hp', '0')); if (cv) (cv as any).hz = 0; };
    const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    return () => {
      hpEls.forEach((el) => degisken(el, '--hp', p.toFixed(4)));
      if (cv) (cv as any).hz = p;
      specs.forEach((el, i) => show(el, p > 0.3 + i * 0.09));
    };
  };
  const setup = () => {
    io?.disconnect(); io = null;
    if (pinned()) { simdi(f); return; }
    specs.forEach((el) => el.classList.remove('on'));
    io = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) { show(e.target as HTMLElement, true); io?.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
    specs.forEach((el) => io!.observe(el));
    simdi(f);
  };
  const mv = (e: PointerEvent) => {
    const r = hx.getBoundingClientRect();
    spot?.style.setProperty('--mx', `${e.clientX - r.left}px`);
    spot?.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  setup();
  const off = kaydirinca(f, false);
  addEventListener('resize', setup);
  hx.addEventListener('pointermove', mv, { passive: true });
  cleanups.push(() => { off(); removeEventListener('resize', setup); hx.removeEventListener('pointermove', mv); io?.disconnect(); });
}

// Yazdır düğmeleri, sayfa başına dön, araçlar sayfasında veri tazeliği
function extras() {
  const onClick = (e: Event) => { if ((e.target as HTMLElement).closest('[data-print]')) window.print(); };
  document.addEventListener('click', onClick);
  const top = document.querySelector<HTMLElement>('.totop');
  const onScroll = () => { const g = scrollY > innerHeight * 1.2; return () => { top?.classList.toggle('show', g); }; };
  simdi(onScroll);
  const off = kaydirinca(onScroll, false);
  top?.addEventListener('click', (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
  const fr = document.querySelector<HTMLElement>('[data-fresh]');
  if (fr) {
    const en = fr.dataset.lang === 'en', B = import.meta.env.BASE_URL.replace(/\/?$/, '/');
    const ay = (ym: string) => new Intl.DateTimeFormat(en ? 'en-GB' : 'tr-TR', { month: 'long', year: 'numeric' }).format(new Date(ym + '-15'));
    const gun = (d: string) => new Intl.DateTimeFormat(en ? 'en-GB' : 'tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(d));
    Promise.all([fetch(`${B}data/piyasa.json`, { cache: 'no-cache' }).then((r) => r.json()), fetch(`${B}data/endeks.json`, { cache: 'no-cache' }).then((r) => r.json())]).then(([p, e]) => {
      const last = (o: any) => Object.keys(o || {}).sort().pop() || '';
      const tufe = Array.isArray(p.tufe?.seri) ? p.tufe.seri[p.tufe.seri.length - 1]?.[0] : last(p.tufe?.seri);
      const yi = last(e.kodlar?.GENEL?.seri);
      fr.querySelector('[data-f-txt]')!.textContent = en
        ? `CBRT rate: ${gun(p.kur.tarih)} · CPI: ${ay(tufe)} · D-PPI sub-indices: ${ay(yi)}`
        : `TCMB kuru: ${gun(p.kur.tarih)} · TÜFE: ${ay(tufe)} · Yİ-ÜFE alt endeksleri: ${ay(yi)}`;
      fr.classList.add('ok');
    }).catch(() => { fr.querySelector('[data-f-txt]')!.textContent = en ? 'Current data could not be reached. Check the date of the last record.' : 'Güncel verilere ulaşılamadı. Son kayıt tarihini kontrol edin.'; });
  }
  return () => { document.removeEventListener('click', onClick); off(); };
}

// Tema: sistem → elle seçim (localStorage). Sayfa geçişlerinde korunur.
const themeKey = 'ay-theme';
const curTheme = () => document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
function applyTheme(doc: Document = document) {
  try { const v = localStorage.getItem(themeKey); if (v) doc.documentElement.dataset.theme = v; } catch {}
}
document.addEventListener('astro:after-swap', () => applyTheme());
function themeBtn() {
  document.querySelectorAll<HTMLButtonElement>('.nav .theme').forEach((b) => {
    const sync = () => { const d = curTheme() === 'dark'; b.setAttribute('aria-checked', String(d)); b.setAttribute('aria-label', (d ? b.dataset.lLight : b.dataset.lDark) || ''); };
    sync();
    b.onclick = () => {
      const next = curTheme() === 'dark' ? 'light' : 'dark';
      const go = () => { document.documentElement.dataset.theme = next; try { localStorage.setItem(themeKey, next); } catch {} sync(); };
      const d = document as any;
      if (d.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) d.startViewTransition(go); else go();
    };
  });
}

// Dil seçici: mevcut dil görünür, tıklayınca diğer dil seçenekleri açılır
function langMenu() {
  document.querySelectorAll<HTMLElement>('.langsw').forEach((w) => {
    const b = w.querySelector('button')!;
    const set = (o: boolean) => { w.classList.toggle('open', o); b.setAttribute('aria-expanded', String(o)); };
    b.onclick = (e) => { e.stopPropagation(); set(!w.classList.contains('open')); };
    const out = (e: Event) => { if (!w.contains(e.target as Node)) set(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') set(false); };
    document.addEventListener('click', out); document.addEventListener('keydown', esc);
    cleanups.push(() => { document.removeEventListener('click', out); document.removeEventListener('keydown', esc); });
  });
}

// Dil önerisi: sayfa ziyaretçinin dilinde de varsa altta küçük bir bağlantı çıkar; kapatılınca bir daha gösterilmez
function langSuggest() {
  const k = document.documentElement.dataset.oner, w = document.querySelector<HTMLElement>('.oner');
  if (!k || !w) return;
  try { if (localStorage.getItem('ay-oner') === '0') return; } catch {}
  const a = w.querySelector<HTMLElement>(`a[hreflang="${k}"]`);
  if (!a) return;
  a.hidden = false; w.hidden = false;
  w.querySelector('button')!.onclick = () => { w.hidden = true; try { localStorage.setItem('ay-oner', '0'); } catch {} };
}

// İçeriğe geç: odak ana alana taşınır
function skipLink() {
  document.querySelector<HTMLAnchorElement>('.skip')!.onclick = (e) => {
    const m = document.getElementById('main');
    if (!m) return;
    e.preventDefault(); m.focus({ preventScroll: true }); m.scrollIntoView();
  };
}

// Sayaç açıksa: şablon indirme tıklaması ve yazıdan araca geçiş
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest?.('a[href]') as HTMLAnchorElement | null;
  if (!a || a.origin !== location.origin) return;
  const son = (p: string) => p.replace(/\/$/, '').split('/').pop() || '';
  if (/\/sablonlar\/[^/]+\.xlsx$/.test(a.pathname)) olay('template_click', son(a.pathname));
  else if (/\/(yazilar|posts)\/[^/]/.test(location.pathname) && a.closest('main') && /\/(araclar|tools)\/[^/]/.test(a.pathname)) olay('article_to_tool', `${son(location.pathname)}>${son(a.pathname)}`);
});

// Kurulum, sıra korunarak küçük parçalara bölünür; parçalar arasında tarayıcıya nefes aldırılır.
// Böylece ana iş parçacığı tek uzun görevle kilitlenmez (TBT/INP düşer). Sayfa değişirse yarım kalan kurulum durur.
let gen = 0;
const pause = () => new Promise<void>((r) => setTimeout(r, 0));
async function init() {
  const my = ++gen;
  cleanups.forEach((c) => c()); cleanups = [];
  document.documentElement.classList.add('js');
  const steps: (() => void)[] = [
    () => { const cv = document.getElementById('hero-cv') as HTMLCanvasElement | null; if (cv) cleanups.push(hero(cv)); },
    () => cleanups.push(landing()),
    intro, cursor, ambient, autoReveal, () => cleanups.push(sectionGates()),
    () => cleanups.push(stage(), flyStage()),
    () => cleanups.push(edu(), certs(), split(), marquee()),
    () => cleanups.push(tilt(), spotlight()), () => cleanups.push(rails(), scrollFx()),
    () => cleanups.push(ripple(), approach(), tlFollow()),
    () => { themeBtn(); langMenu(); langSuggest(); skipLink(); nav(); }, reveal, typer, progress,
    () => { magnetic(); spy(); filters(); cleanups.push(extras()); },
    scrollStory, heroScroll,
    () => cleanups.push(interact()), () => cleanups.push(subnav(), filterInk(), liveOut()),
    () => cleanups.push(wideTables(), postImages(), prose(), readMeter(), calcFx(), listen()),
    () => cleanups.push(uyku()),
  ];
  for (let i = 0; i < steps.length; i++) {
    if (i) { await pause(); if (my !== gen) return; }
    steps[i]();
  }
}

document.addEventListener('astro:page-load', init);
