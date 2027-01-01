// Tüm sayfalarda çalışan etkileşimler. View Transitions ile her sayfa geçişinde yeniden kurulur.
import { m, yerel } from './dil';
import { hero } from './hero';
import { intro, split, marquee, ambient, tilt, spotlight, rails, scrollFx, ripple, interact } from './fx';
import { stage } from './stage';
import { flyStage } from './flystage';
import { edu, certs } from './edu';
import { autoReveal, sectionGates, subnav, filterInk, liveOut, wideTables, postImages } from './pagefx';
import { prose, sonBolum, calcFx, toast } from './readfx';
import { buyut } from './buyut';
import { kontrol } from './kontrol';
import { listen } from './listen';
import { approach, tlFollow } from './homefx';
import { landing } from './landing';
import { kaya } from './kaya';
import { kayit, puan } from '../lib/ara';
import { vurgula } from './vurgula';
import { acilir } from './acilir';
import { okuma } from './okuma';
import { olay } from './olay';
import { kaydirinca, simdi, degisken, boyandi } from './kare';
import { uyku } from './uyku';
import { imlec } from './imlec';
import { gecis } from './gecis';
import { ciz } from './ciz';
import { araKutu } from './ara-kutu';
import { bulUygula } from './bul';

declare global { interface Window { __sig?: (hepsi?: boolean) => void } }

let cleanups: (() => void)[] = [];
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Hızlı kaydırmada ve içindekilerden atlamada giriş geçişleri beklemez; metin hemen görünür (stil: global.css .hizli)
let bas = 0, basT = 0, onceki = 0, hizliId = 0;
addEventListener('scroll', () => {
  const t = performance.now(), y = scrollY;
  if (t - basT > 220) { bas = onceki; basT = t; }
  onceki = y;
  if (Math.abs(y - bas) < innerHeight * 0.6) return;
  bas = y; basT = t;
  document.documentElement.classList.add('hizli');
  clearTimeout(hizliId);
  hizliId = window.setTimeout(() => document.documentElement.classList.remove('hizli'), 600);
}, { passive: true });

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
  // Sayı ilk anda son değerindedir; ara değer gösterilmez
  el.textContent = fmt(to);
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
  const btn = n.querySelector<HTMLElement>('.menu-btn')!, ul = n.querySelector<HTMLElement>('#ana-menu')!;
  const dar = matchMedia('(max-width: 900px)');
  // Dar ekranda kapalı liste odak ve okuyucu sırasından çıkar (inert); açılınca odak ilk bağlantıya gider
  const set = (o: boolean, odak = false) => {
    n.classList.toggle('open', o);
    document.documentElement.classList.toggle('open-menu', o);
    ul.toggleAttribute('inert', dar.matches && !o);
    btn.setAttribute('aria-expanded', String(o));
    btn.setAttribute('aria-label', (o ? btn.dataset.kapat : btn.dataset.ac) || '');
    if (o) ul.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
    else if (odak) btn.focus();
  };
  set(false);
  btn.onclick = () => set(!n.classList.contains('open'));
  const uyum = () => set(false);
  const esc = (e: KeyboardEvent) => { if (e.key === 'Escape' && n.classList.contains('open')) set(false, true); };
  dar.addEventListener('change', uyum);
  document.addEventListener('keydown', esc);
  cleanups.push(() => { dar.removeEventListener('change', uyum); document.removeEventListener('keydown', esc); });
  n.querySelectorAll('#ana-menu a').forEach((a) => a.addEventListener('click', () => set(false)));
  // Telefon menüsünde alt başlıklar satırın yanındaki düğmeyle açılır; bağlantının kendisi sayfaya gider
  n.querySelectorAll<HTMLElement>('.dd-t').forEach((b) => b.addEventListener('click', () => {
    const li = b.closest('li')!, o = !li.classList.contains('acik');
    ul.querySelectorAll('li.acik').forEach((x) => { x.classList.remove('acik'); x.querySelector('.dd-t')?.setAttribute('aria-expanded', 'false'); });
    li.classList.toggle('acik', o); b.setAttribute('aria-expanded', String(o));
  }));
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

// Yayın listesi: tür düğmeleri ve arama kutusu birlikte süzer. Yazılar ve sözlük: acilir.ts
function filters() {
  document.querySelectorAll<HTMLElement>('.filters').forEach((bar) => {
    const target = document.querySelector<HTMLElement>(bar.dataset.for!);
    if (!target) return;
    const inp = document.querySelector<HTMLInputElement>(`[data-search="#${target.id}"]`);
    const none = document.querySelector<HTMLElement>('.psearch-none');
    const items = [...target.querySelectorAll<HTMLElement>('[data-cat]')];
    const kayitlar = items.map((it) => kayit(it.dataset.q || it.textContent || '', it.dataset.ad || ''));
    const apply = () => {
      const q = (inp?.value || '').trim(), f = bar.querySelector<HTMLElement>('[aria-pressed="true"]')?.dataset.f;
      const puanlar = items.map((it, i) => (!f || it.dataset.cat === f ? puan(kayitlar[i], q) : 0));
      // Türkçe harfiyle birebir eşleşen kayıt varsa yalnız onlar gösterilir
      const alt = /[çğıöşüâî]/i.test(q) && puanlar.some((p) => p > 1) ? 1 : 0;
      items.forEach((it, i) => {
        const ok = puanlar[i] > alt;
        it.hidden = !ok;
        if (ok) it.classList.add('in');
        vurgula(it, ok ? q : '');
      });
      if (none) none.hidden = items.some((it) => !it.hidden);
    };
    bar.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('button');
      if (!b) return;
      bar.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      apply();
    });
    inp?.addEventListener('input', apply);
  });
  // Kategori sayfasında, telefonda yana kayan konu satırında seçili düğme ortaya gelir
  document.querySelectorAll<HTMLElement>('.ks-s > div').forEach((d) => {
    const a = d.querySelector<HTMLElement>('[aria-current]');
    if (!a || d.scrollWidth <= d.clientWidth) return;
    const r = a.getBoundingClientRect(), k = d.getBoundingClientRect();
    d.scrollLeft += r.left + r.width / 2 - k.left - k.width / 2;
  });
  listeAc();
}
// Adresteki çapa kapalı bir listeyi gösteriyorsa (ör. /mevzuat#standartlar) liste açılır ve başına gidilir
function listeAc() {
  const d = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (d && d.matches('details.ara-dizin') && !(d as HTMLDetailsElement).open) { (d as HTMLDetailsElement).open = true; d.scrollIntoView(); }
}
addEventListener('hashchange', listeAc);

// Özet metni baştan nettir, yalnız yanındaki çizgi kaydırmayı izler; zaman çizgisi kaydırdıkça dolar
function scrollStory() {
  const scrubs = [...document.querySelectorAll<HTMLElement>('[data-scrub]')];
  const tls = [...document.querySelectorAll<HTMLElement>('[data-tl]')];
  const stages = [...document.querySelectorAll<HTMLElement>('[data-stage]')];
  if (!scrubs.length && !tls.length && !stages.length) return;
  const still = reduce();
  const f = () => {
    const vh = innerHeight, yaz: (() => void)[] = [];
    if (!still) scrubs.forEach((el) => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.88 - r.top) / (r.height + vh * 0.3)));
      // İlerleme yalnız onu kullanan çizgiye yazılır (üst öğeye yazılınca bütün kelimelerin stili yenileniyordu)
      yaz.push(() => { el.parentElement?.querySelectorAll<HTMLElement>('.ozx-rule i').forEach((i) => degisken(i, '--sp', p.toFixed(3))); });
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
  if (still) { stages.forEach((st) => st.style.setProperty('--p', '1')); }
  simdi(f);
  cleanups.push(kaydirinca(f));
}

// Kahraman sahnesi: masaüstünde sabitlenmiş bölümde kaydırma ilerlemesi (--hp), dört rakamın sırayla gelişi,
// imleç ışığı. Mobilde/hareket azaltıldığında rakamlar ekrana girince açılır.
function heroScroll() {
  const hx = document.querySelector<HTMLElement>('[data-hx]');
  if (!hx) return;
  const specs = [...hx.querySelectorAll<HTMLElement>('.hx-s')];
  const cv = hx.querySelector<HTMLCanvasElement>('#hero-cv');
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
  // Hesap ve yazı sayfalarında kayan düğme yok: tutar, uyarı ve tablo hücrelerinin üstüne gelirdi, yolu bölüm şeridindeki okta (pagefx.ts → subnav)
  if (document.querySelector('main .calc, main .engine, main .prose')) document.querySelector('.totop')?.remove();
  const top = document.querySelector<HTMLElement>('.totop');
  const onScroll = () => { const g = scrollY > innerHeight * 1.2; return () => { top?.classList.toggle('show', g); }; };
  simdi(onScroll);
  const off = kaydirinca(onScroll, false);
  top?.addEventListener('click', (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
  const fr = document.querySelector<HTMLElement>('[data-fresh]');
  if (fr) {
    const B = import.meta.env.BASE_URL.replace(/\/?$/, '/');
    const ay = (ym: string) => new Intl.DateTimeFormat(yerel(), { month: 'long', year: 'numeric' }).format(new Date(ym + '-15'));
    const gun = (d: string) => new Intl.DateTimeFormat(yerel(), { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(d));
    Promise.all([fetch(`${B}data/piyasa.json`, { cache: 'no-cache' }).then((r) => r.json()), fetch(`${B}data/endeks.json`, { cache: 'no-cache' }).then((r) => r.json())]).then(([p, e]) => {
      const last = (o: any) => Object.keys(o || {}).sort().pop() || '';
      const tufe = Array.isArray(p.tufe?.seri) ? p.tufe.seri[p.tufe.seri.length - 1]?.[0] : last(p.tufe?.seri);
      const yi = last(e.kodlar?.GENEL?.seri);
      fr.querySelector('[data-f-txt]')!.textContent = [m('TCMB kuru: {a}', 'CBRT rate: {a}', gun(p.kur.tarih)), m('TÜFE: {a}', 'CPI: {a}', ay(tufe)), m('Yİ-ÜFE alt endeksleri: {a}', 'D-PPI sub-indices: {a}', ay(yi))].join(' · ');
      fr.classList.add('ok');
    }).catch(() => { fr.querySelector('[data-f-txt]')!.textContent = m('Güncel verilere ulaşılamadı. Son kayıt tarihini kontrol edin.', 'Current data could not be reached. Check the date of the last record.'); });
  }
  return () => { document.removeEventListener('click', onClick); off(); };
}

// Tema: sistem → elle seçim (localStorage). Sayfa geçişlerinde korunur.
const themeKey = 'ay-theme';
const curTheme = () => document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
function applyTheme(doc: Document = document) {
  try { const v = localStorage.getItem(themeKey); if (v) doc.documentElement.dataset.theme = v; } catch {}
}
document.addEventListener('astro:after-swap', () => { applyTheme(); document.documentElement.classList.add('js'); });
function themeBtn() {
  document.querySelectorAll<HTMLButtonElement>('.nav .theme').forEach((b) => {
    const sync = () => { const d = curTheme() === 'dark'; b.setAttribute('aria-checked', String(d)); };
    sync();
    b.onclick = () => {
      const next = curTheme() === 'dark' ? 'light' : 'dark';
      const go = () => { document.documentElement.dataset.theme = next; try { localStorage.setItem(themeKey, next); } catch {} sync(); };
      const d = document as any;
      const bildir = () => toast((next === 'dark' ? b.dataset.bDark : b.dataset.bLight) || '');
      if (d.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) d.startViewTransition(go).finished.then(bildir, bildir); else { go(); bildir(); }
    };
  });
}

// Dil seçici: mevcut dil görünür, tıklayınca diğer dil seçenekleri açılır
function langMenu() {
  document.querySelectorAll<HTMLElement>('.langsw').forEach((w) => {
    const b = w.querySelector('button')!, ul = w.querySelector<HTMLElement>('.lsm')!;
    const set = (o: boolean) => { w.classList.toggle('open', o); ul.toggleAttribute('inert', !o); b.setAttribute('aria-expanded', String(o)); };
    b.onclick = () => { const o = !w.classList.contains('open'); set(o); if (o) ul.querySelector<HTMLElement>('a')?.focus({ preventScroll: true }); };
    const out = (e: Event) => { if (!w.contains(e.target as Node)) set(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape' && w.classList.contains('open')) { set(false); b.focus(); } };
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

// Açılan hesap aracı tarayıcıda saklanır; ana sayfada son kullanılanlar öne geçer (landing.ts)
function sonArac() {
  const s = document.querySelector<HTMLElement>('[data-arac]')?.dataset.arac;
  if (!s) return;
  try { const l: string[] = JSON.parse(localStorage.getItem('ay-son-arac') || '[]'); localStorage.setItem('ay-son-arac', JSON.stringify([s, ...l.filter((x) => x !== s)].slice(0, 3))); } catch {}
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
  (window as unknown as { __ay: boolean }).__ay = true;
  cleanups.forEach((c) => c()); cleanups = [];
  document.documentElement.classList.add('js');
  const steps: (() => void)[] = [
    () => { const cv = document.getElementById('hero-cv') as HTMLCanvasElement | null; if (cv) cleanups.push(hero(cv)); },
    () => cleanups.push(landing(), kaya()),
    intro, ambient, autoReveal, () => cleanups.push(sectionGates()),
    () => cleanups.push(stage(), flyStage()),
    () => { cleanups.push(edu(), certs(), split(), marquee()); window.__sig?.(true); },
    () => cleanups.push(tilt(), spotlight()), () => cleanups.push(rails(), scrollFx()),
    () => cleanups.push(ripple(), approach(), tlFollow()),
    () => { themeBtn(); langMenu(); cleanups.push(araKutu()); langSuggest(); skipLink(); nav(); sonArac(); }, reveal, typer, progress,
    () => { magnetic(); spy(); filters(); cleanups.push(acilir(), extras()); },
    scrollStory, heroScroll,
    () => cleanups.push(interact()), () => cleanups.push(subnav(), filterInk(), liveOut()),
    () => cleanups.push(wideTables(), postImages(), buyut(), kontrol(), prose(), sonBolum(), calcFx(), okuma(), listen()),
    () => cleanups.push(uyku(), ciz()),
    () => cleanups.push(bulUygula()),
  ];
  // İlk açılışta önce içerik ekrana gelir, etkileşim ve çizimler ardından kurulur
  if (my === 1) { await boyandi(); if (my !== gen) return; }
  for (let i = 0; i < steps.length; i++) {
    if (i) { await pause(); if (my !== gen) return; }
    steps[i]();
  }
}

// İmleç sayfanın yüklenmesini, görselleri ya da açılış animasyonlarını beklemez
imlec();
gecis();
document.addEventListener('astro:page-load', init);
