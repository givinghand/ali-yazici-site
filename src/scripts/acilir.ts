// Açılır konu listesi (Acilir.astro): yazılar ve sözlük.
// 1. Aynı düzeyde tek başlık açık kalır; üstteki kapanınca dokunulan başlık ekranda yerinden oynamaz.
// 2. Açılan alt konunun kartları yan yana durur. Geniş ekranda şerit sabitlenir, aşağı kaydırdıkça kartlar yana
//    kayar; telefonda parmakla kaydırılır. Kapalıyken hiçbir sabitleme yoktur.
// 3. Arama yazılınca konular gizlenir, eşleşen kartlar alt alta çıkar; silinince konular olduğu gibi döner.
// Açık konu adreste (?konu=betonarme/beton) ve sekmede saklanır: yazıdan geri dönünce aynı kart önünüzdedir.
import { kayit, puan, sira } from '../lib/ara';
import { kaydirinca, birak, iste, simdi, degisken } from './kare';
import { m } from './dil';
import { vurgula } from './vurgula';

const KEY = 'ay-arsiv';
const az = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const akis = (): ScrollBehavior => (az() ? 'auto' : 'smooth');

// Tek şerit: ölçü, sabitleme, oklar, sayaç. Döndürdüğü nesneyle dışarıdan yenilenir ya da bir karta gidilir.
function serit(sec: HTMLElement) {
  const st = sec.querySelector<HTMLElement>('.ser-st')!, tr = sec.querySelector<HTMLElement>('.ser-t')!;
  const kart = [...tr.children] as HTMLElement[];
  const no = sec.querySelector<HTMLElement>('[data-ser-i]')!, bar = sec.querySelector<HTMLElement>('.csx-bar i')!;
  const rtl = getComputedStyle(tr).direction === 'rtl';
  const mq = matchMedia('(min-width: 900px) and (min-height: 560px)');
  let sabit = false, ust = 0, max = 0, adim = 1, gor = 1;
  const x = () => Math.abs(tr.scrollLeft);
  const f = () => {
    if (!max) return;
    // Sabitken konum sayfanın kaydırmasından, değilse şeridin kendisinden okunur
    const y = sabit ? Math.min(max, Math.max(0, ust - sec.getBoundingClientRect().top)) : x();
    return () => {
      if (sabit) tr.scrollLeft = rtl ? -y : y;
      const s = String(max - y < 4 ? kart.length : Math.min(kart.length, Math.round(y / adim) + 1));
      if (no.textContent !== s) no.textContent = s;
      degisken(bar, '--x', `${(y / max) * ((1 - gor) / gor) * 100}%`);
    };
  };
  const kur = () => {
    sec.style.height = ''; st.style.top = '';
    max = Math.max(0, tr.scrollWidth - tr.clientWidth);
    adim = kart.length > 1 ? Math.abs(kart[1].offsetLeft - kart[0].offsetLeft) : 1;
    gor = tr.scrollWidth ? Math.min(1, tr.clientWidth / tr.scrollWidth) : 1;
    const nav = document.querySelector<HTMLElement>('.nav')?.offsetHeight || 68, h = st.offsetHeight;
    sabit = max > 4 && mq.matches && !az() && h + nav + 16 <= innerHeight;
    sec.classList.toggle('sabit', sabit);
    sec.classList.toggle('sigar', max <= 4);
    degisken(bar, '--w', `${gor * 100}%`);
    if (sabit) {
      ust = Math.max(nav + 8, Math.round((innerHeight - h + nav) / 2));
      st.style.top = `${ust}px`;
      sec.style.height = `${h + max}px`;
    }
    simdi(f);
  };
  const git = (hedef: number, b: ScrollBehavior) => {
    const y = Math.min(max, Math.max(0, hedef));
    if (sabit) scrollTo({ top: scrollY + sec.getBoundingClientRect().top - ust + y, behavior: b });
    else tr.scrollTo({ left: rtl ? -y : y, behavior: b });
  };
  const karta = (k: HTMLElement, b: ScrollBehavior = 'instant') => git(Math.abs(k.offsetLeft - kart[0].offsetLeft), b);
  const dur = () => iste(f);
  tr.addEventListener('scroll', dur, { passive: true });
  // Klavyeyle gezerken odaklanan kart görünür kalır
  tr.addEventListener('focusin', (e) => {
    const k = (e.target as HTMLElement).closest<HTMLElement>('.kk');
    if (!k || !k.matches(':focus-visible')) return;
    const r = k.getBoundingClientRect();
    if (sabit || r.left < 0 || r.right > innerWidth) karta(k);
  });
  sec.querySelectorAll<HTMLButtonElement>('[data-ser-g]').forEach((b) => b.addEventListener('click', () => {
    const y = x(), yon = +b.dataset.serG!;
    // Uçtayken aynı yöne basınca başa ya da sona döner
    git(yon > 0 && max - y < 4 ? 0 : yon < 0 && y < 4 ? max : (Math.round(y / adim) + yon) * adim, akis());
  }));
  const cik = kaydirinca(() => (sabit ? f() : undefined), false);
  // Sabit şeritte ilk kartın durduğu sayfa konumu
  const basi = () => (sabit ? scrollY + sec.getBoundingClientRect().top - ust : null);
  return { kur, karta, basi, sec, birak: () => { cik(); birak(f); sec.classList.remove('sabit'); sec.style.height = ''; st.style.top = ''; sabit = false; } };
}

export function acilir(): () => void {
  const kok = document.querySelector<HTMLElement>('[data-acilir]');
  const yol = location.pathname;
  if (!kok) {
    // Yazı ve terim sayfasından geri dönünce liste kaldığı yerden sürer; başka bölüme geçilince unutulur
    try { if (!/\/(yazilar|posts|sozluk|glossary)\/./.test(yol)) sessionStorage.removeItem(KEY); } catch {}
    return () => {};
  }
  const hepsi = [...kok.querySelectorAll<HTMLDetailsElement>('details')];
  const inp = document.querySelector<HTMLInputElement>(`[data-search="#${kok.id}"]`);
  const durum = document.querySelector<HTMLElement>(`.ara-durum[data-for="#${kok.id}"]`);
  const sonuc = document.querySelector<HTMLElement>(`[data-acilir-sonuc="#${kok.id}"]`)!;
  const yok = document.querySelector<HTMLElement>('.psearch-none');
  let etkin: ReturnType<typeof serit> | null = null;

  const seridiKur = () => {
    const s = kok.querySelector<HTMLElement>('.ac-k[open] > .ac-ic > .ac-a[open] > [data-ser]');
    if (etkin && etkin.sec !== s) { etkin.birak(); etkin = null; }
    if (s && !kok.hidden) { etkin ||= serit(s); etkin.kur(); }
  };
  const acik = () => (kok.querySelector('.ac-k[open] > .ac-ic > .ac-a[open]') || kok.querySelector('.ac-k[open]'))?.getAttribute('data-k') || '';
  const sakla = () => {
    const q = (inp?.value || '').trim(), k = acik(), u = new URLSearchParams();
    if (q) u.set('q', q); if (k) u.set('konu', k);
    const son = u.toString().replace(/%2F/g, '/');
    if (location.search.slice(1) !== son || location.hash) history.replaceState(history.state, '', yol + (son ? `?${son}` : ''));
    try { sessionStorage.setItem(KEY, JSON.stringify({ yol, q, k })); } catch {}
  };
  // Bir başlığı açar ya da kapatır; aynı düzeydeki öbürleri kapanır, tek alt konusu olan konu alt konusuyla açılır
  const ayarla = (d: HTMLDetailsElement, ac: boolean) => {
    if (ac) for (const o of d.parentElement!.children) if (o !== d && o instanceof HTMLDetailsElement) o.open = false;
    d.open = ac;
    if (ac && d.matches('.ac-k')) { const a = d.querySelectorAll<HTMLDetailsElement>('.ac-a'); if (a.length === 1) a[0].open = true; }
  };
  const ac = (k: string) => {
    const [ust, alt] = k.split('/');
    const d = hepsi.find((x) => x.dataset.k === ust); if (!d) return null;
    ayarla(d, true);
    const a = alt ? hepsi.find((x) => x.dataset.k === `${ust}/${alt}`) : null;
    if (a) ayarla(a, true);
    seridiKur();
    return a || d;
  };
  const navY = () => (document.querySelector<HTMLElement>('.nav')?.offsetHeight || 68) + 12;
  // Başlığı menünün altına getirir; şerit sabitlenmişse ilk karttan başlayacak kadar kaydırır
  const goster = (el: HTMLElement, b: ScrollBehavior) => {
    const y = scrollY + el.getBoundingClientRect().top - navY();
    const s = etkin && el.parentElement!.contains(etkin.sec) ? etkin.basi() : null;
    scrollTo({ top: Math.max(0, s === null ? y : Math.min(y, s)), behavior: b });
  };

  const tikla = (e: MouseEvent) => {
    const h = e.target as HTMLElement, s = h.closest<HTMLElement>('summary');
    if (s) {
      e.preventDefault();
      const d = s.parentElement as HTMLDetailsElement, once = s.getBoundingClientRect().top;
      ayarla(d, !d.open); seridiKur();
      // Üstteki uzun bölüm kapandıysa başlık parmağın altında kalır
      scrollBy({ top: s.getBoundingClientRect().top - once, behavior: 'instant' });
      if (d.open) {
        const alt = d.querySelector<HTMLElement>('.ac-a[open] .ser-st') || d;
        if (alt.getBoundingClientRect().bottom > innerHeight || s.getBoundingClientRect().top < navY()) goster(s, akis());
      }
      sakla();
      return;
    }
    if (h.closest('[data-ser-k]')) {
      const d = h.closest<HTMLDetailsElement>('.ac-a')!, b = d.querySelector<HTMLElement>('summary')!;
      ayarla(d, false); seridiKur();
      goster(d.closest<HTMLElement>('.ac-k')!.querySelector('summary')!, 'instant');
      b.focus({ preventScroll: true }); sakla();
    }
  };
  kok.addEventListener('click', tikla);

  // ── Arama ──
  const kartlar = [...kok.querySelectorAll<HTMLElement>('.kk[data-q]')];
  const kayitlar = kartlar.map((k) => kayit(k.dataset.q!, k.dataset.ad));
  const ara = () => {
    const q = (inp?.value || '').trim(), once = kok.hidden;
    kok.hidden = !!q; sonuc.hidden = !q; sonuc.textContent = '';
    let n = kartlar.length;
    if (q) {
      const p = kayitlar.map((k) => puan(k, q));
      // Türkçe harfiyle birebir eşleşen kayıt varsa yalnız onlar gösterilir (kür yazınca döviz kuru gelmez)
      const alt = /[çğıöşüâî]/i.test(q) && p.some((x) => x > 1) ? 1 : 0;
      const l = kartlar.map((k, i) => ({ k, i, p: p[i] })).filter((x) => x.p > alt)
        .sort((a, b) => sira(a.k.dataset.ad!, q) - sira(b.k.dataset.ad!, q) || a.i - b.i);
      n = l.length;
      sonuc.append(...l.map(({ k }) => { const c = k.cloneNode(true) as HTMLElement; c.removeAttribute('id'); vurgula(c, q); return c; }));
    }
    if (yok) yok.hidden = n > 0;
    if (durum) {
      const say = `${n} ${n === 1 ? durum.dataset.birim1 : durum.dataset.birim}`;
      durum.querySelector('b')!.textContent = q ? `“${q}” · ${say}` + m(' (toplam {a} içinde)', ' (out of {a})', kok.dataset.toplam!) : m('Toplam {a}', 'All {a}', say);
      durum.querySelector<HTMLElement>('[data-is=sil]')!.hidden = !q;
    }
    if (once !== kok.hidden) seridiKur();
    // Aşağıdayken yazmaya başlanırsa sonuçların başı görünür
    if (q && inp && inp.getBoundingClientRect().top < navY()) scrollTo({ top: scrollY + inp.getBoundingClientRect().top - navY() - 20, behavior: 'instant' });
  };
  const yaz = () => { ara(); sakla(); };
  inp?.addEventListener('input', yaz);
  durum?.querySelector('[data-is=sil]')?.addEventListener('click', () => { if (inp) { inp.value = ''; inp.focus({ preventScroll: true }); } yaz(); });

  // ── Adres: #k-betonarme-beton konuyu, #radye-temel terimin kartını açar ──
  const adresten = () => {
    const el = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
    if (!el || !kok.contains(el)) return false;
    const d = el.closest<HTMLDetailsElement>('.ac-a, .ac-k')!;
    if (inp?.value) { inp.value = ''; ara(); }
    ac(d.dataset.k!);
    goster(d.querySelector('summary')!, 'instant');
    if (el.matches('.kk')) { etkin?.karta(el); kok.querySelectorAll('.kk.secili').forEach((x) => x.classList.remove('secili')); el.classList.add('secili'); }
    sakla();
    return true;
  };
  addEventListener('hashchange', adresten);
  // Üst menüden aynı sayfadaki bir konu seçilince sayfa yenilenmez (site içi geçiş hashchange üretmez)
  const menuden = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest?.<HTMLAnchorElement>('a[href*="#"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || a.pathname !== yol || !kok.contains(document.getElementById(decodeURIComponent(a.hash.slice(1))))) return;
    e.preventDefault(); e.stopPropagation();
    history.replaceState(history.state, '', yol + a.hash);
    adresten();
  };
  document.addEventListener('click', menuden, true);

  // ── Açılış: önce adres, yoksa bu sekmede son bırakılan yer ──
  const u = new URLSearchParams(location.search);
  let q = u.get('q') || '', k = u.get('konu') || u.get('yapi') || '', y = 0, geri = '';
  try {
    const o = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    if (o?.yol === yol) { if (!q && !k && !location.hash) { q = o.q || ''; k = o.k || ''; } if (k === (o.k || '')) { y = o.y || 0; geri = o.kart || ''; } }
  } catch {}
  if (!adresten()) {
    const d = k ? ac(k) : null;
    if (q && inp) { inp.value = q; ara(); }
    if (y) requestAnimationFrame(() => {
      scrollTo({ top: y, behavior: 'instant' });
      const c = geri && etkin && [...etkin.sec.querySelectorAll<HTMLAnchorElement>('.kk')].find((x) => x.pathname === geri);
      if (c && !etkin!.sec.classList.contains('sabit')) etkin!.karta(c);
    });
    else if (d) requestAnimationFrame(() => goster(d.querySelector('summary')!, 'instant'));
  }
  // Karta gidilirken konum saklanır
  const ayril = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href]');
    if (!a) return;
    try { sessionStorage.setItem(KEY, JSON.stringify({ yol, q: (inp?.value || '').trim(), k: acik(), y: Math.round(scrollY), kart: a.pathname })); } catch {}
  };
  const bolum = kok.parentElement!;
  bolum.addEventListener('click', ayril, true);

  // Yalnız genişlik ya da masaüstünde yükseklik değişince ölçülür (telefonda adres çubuğu her kaydırmada yüksekliği değiştirir)
  let en = innerWidth, boy = innerHeight;
  const boyut = () => { if (innerWidth === en && (innerWidth < 900 || innerHeight === boy)) return; en = innerWidth; boy = innerHeight; seridiKur(); };
  addEventListener('resize', boyut);
  document.fonts?.ready.then(() => etkin?.kur());
  return () => { etkin?.birak(); removeEventListener('hashchange', adresten); document.removeEventListener('click', menuden, true); removeEventListener('resize', boyut); };
}
