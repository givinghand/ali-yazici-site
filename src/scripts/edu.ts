// Eğitim vitrini: geniş ekranda bölüm sabitlenir ve dikey kaydırma okulları yatay kaydırır.
// Her panel etkin panele uzaklığına göre (--d) parallax, ölçek ve madalyon dönüşü alır.
// Dar ekranda ya da hareket azaltma tercihinde paneller alt alta durur, görününce canlanır.
import { kaydirinca, birak, iste, simdi, degisken } from './kare';
type Clean = () => void;
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function edu(): Clean {
  const box = document.querySelector<HTMLElement>('[data-edx]');
  if (!box) return () => {};
  const track = box.querySelector<HTMLElement>('.edx-track')!;
  const panels = [...box.querySelectorAll<HTMLElement>('.edx-p')];
  const marks = [...box.querySelectorAll<HTMLElement>('.edx-mk')];
  const n = panels.length;
  // Zaman çizgisi: dolgu okul başlangıçlarından bugüne, kaydırmayla ilerler
  // Sıra yakından uzağa: çizgi solda bugünden başlar, her okulun başlangıcına doğru sağa dolar
  const stops = [box.querySelector<HTMLElement>('.edx-now'), ...marks].filter(Boolean).map((e) => parseFloat(e!.style.left) || 0);
  const mq = matchMedia('(min-width: 900px) and (min-height: 560px)');
  const ipucu = box.querySelector<HTMLElement>('.edx-hint'), dolgu = box.querySelector<HTMLElement>('.edx-fill');
  let pinned = false;

  // Görününce canlanma (her iki düzende de halka, madalyon ve maddeler için)
  const io = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in'); }), { threshold: 0.35 });
  panels.forEach((p) => io.observe(p));

  const frame = () => {
    if (!pinned) return;
    const r = box.getBoundingClientRect();
    const span = box.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / span));
    const dist = track.scrollWidth - document.documentElement.clientWidth;
    const f = p * (n - 1);
    const act = Math.round(f);
    return () => {
    const t = `translate3d(${(-p * dist).toFixed(1)}px,0,0)`;
    if (track.style.transform !== t) track.style.transform = t;
    degisken(ipucu, '--p', p.toFixed(4));
    panels.forEach((el, i) => {
      degisken(el, '--d', Math.max(-1, Math.min(1, i - f)).toFixed(3));
      el.classList.toggle('act', i === act);
      if (Math.abs(i - f) < 0.6) el.classList.add('in');
    });
    marks.forEach((mk, i) => mk.classList.toggle('act', i <= act));
    const g = Math.min(stops.length - 1, f + Math.min(1, p / 0.15)), k = Math.max(0, Math.min(stops.length - 2, Math.floor(g)));
    degisken(dolgu, '--fill', `${(stops[k] + (stops[k + 1] - stops[k]) * (g - k)).toFixed(2)}%`);
    };
  };

  const setup = () => {
    pinned = mq.matches && !reduce();
    // Ekran genişliği kaydırma çubuğu düşülerek verilir; 100vw çubuk kadar yana taşırıyordu
    box.style.setProperty('--ew', `${document.documentElement.clientWidth}px`);
    box.classList.toggle('pin', pinned);
    if (!pinned) { track.style.transform = ''; panels.forEach((el) => el.style.removeProperty('--d')); return; }
    simdi(frame);
  };
  setup();
  const off = kaydirinca(frame, false);
  addEventListener('resize', setup);
  mq.addEventListener('change', setup);

  // İmleçle madalyon ve fotoğraf hafifçe eğilir
  const move = (e: PointerEvent) => {
    const el = e.currentTarget as HTMLElement, r = el.getBoundingClientRect();
    el.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const leave = (e: PointerEvent) => { const el = e.currentTarget as HTMLElement; el.style.setProperty('--mx', '0'); el.style.setProperty('--my', '0'); };
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduce()) panels.forEach((p) => { p.addEventListener('pointermove', move); p.addEventListener('pointerleave', leave); });

  return () => {
    io.disconnect();
    off();
    removeEventListener('resize', setup);
    mq.removeEventListener('change', setup);
    panels.forEach((p) => { p.removeEventListener('pointermove', move); p.removeEventListener('pointerleave', leave); });
  };
}

// Sertifika şeridi: ilerleme çubuğu, sayaç, oklar, fareyle sürükleme; dar ekranda ortadaki kart öne çıkar.
export function certs(): Clean {
  const offs: Clean[] = [];
  document.querySelectorAll<HTMLElement>('[data-csx]').forEach((box) => {
    const tr = box.querySelector<HTMLElement>('.csx-track')!;
    const cards = [...tr.children] as HTMLElement[];
    const bar = box.querySelector<HTMLElement>('.csx-bar i')!;
    const num = box.querySelector<HTMLElement>('[data-csx-i]')!;
    const prev = box.querySelector<HTMLButtonElement>('[data-csx-prev]')!;
    const next = box.querySelector<HTMLButtonElement>('[data-csx-next]')!;
    const rtl = getComputedStyle(tr).direction === 'rtl';
    const pos = () => Math.abs(tr.scrollLeft);
    const f = () => {
      const max = tr.scrollWidth - tr.clientWidth;
      const yer = pos(), vis = Math.min(1, tr.clientWidth / tr.scrollWidth), p = max > 0 ? yer / max : 0;
      const r = tr.getBoundingClientRect(), mid = r.left + r.width / 2;
      const cs = getComputedStyle(tr), start = rtl ? r.right - parseFloat(cs.paddingRight) : r.left + parseFloat(cs.paddingLeft);
      let first = 0, best = Infinity;
      const orta = cards.map((c, i) => {
        const b = c.getBoundingClientRect();
        const d = Math.abs((rtl ? b.right : b.left) - start);
        if (d < best) { best = d; first = i; }
        return b.left < mid && b.right > mid;
      });
      if (max - yer < 4) first = cards.length - 1;
      return () => {
        degisken(bar, '--w', `${vis * 100}%`);
        degisken(bar, '--x', `${p * ((1 - vis) / vis) * 100}%`);
        cards.forEach((c, i) => c.classList.toggle('on', orta[i]));
        const s = String(Math.max(1, first + 1)).padStart(2, '0');
        if (num.textContent !== s) num.textContent = s;
        box.classList.toggle('end', max - yer < 4);
      };
    };
    const on = () => iste(f);
    const cw = () => cards[0].offsetWidth + (parseFloat(getComputedStyle(tr).columnGap) || 16);
    // Geniş ekranda bölüm eğitim gibi sabitlenir: aşağı kaydırdıkça kartlar yana kayar (K: dikey/yatay oran)
    const sec = box.closest<HTMLElement>('[data-csx-pin]');
    const stick = sec?.querySelector<HTMLElement>('.csx-stick');
    const mq = matchMedia('(min-width: 900px) and (min-height: 560px)');
    const K = 1.25;
    let pinned = false, top = 0, pad = 0;
    const sync = () => {
      if (!pinned || !sec) return;
      const max = tr.scrollWidth - tr.clientWidth;
      const x = Math.min(max, Math.max(0, (top - sec.getBoundingClientRect().top - pad) / K));
      return () => { tr.scrollLeft = rtl ? -x : x; };
    };
    const onWin = () => { if (pinned) iste(sync); };
    const layout = () => {
      if (!sec || !stick) return;
      pinned = !box.classList.contains('liste') && mq.matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
      tr.style.setProperty('--ew', `${document.documentElement.clientWidth}px`);
      sec.classList.toggle('pin', pinned);
      sec.style.height = '';
      stick.style.top = '';
      if (!pinned) return;
      const max = tr.scrollWidth - tr.clientWidth;
      const nav = document.querySelector<HTMLElement>('.nav')?.offsetHeight || 68;
      const h = stick.offsetHeight;
      pad = stick.getBoundingClientRect().top - sec.getBoundingClientRect().top;
      top = Math.max(nav + 24, (innerHeight - h) / 2);
      stick.style.top = `${top}px`;
      sec.style.height = `${Math.ceil(sec.offsetHeight + max * K)}px`;
      simdi(sync);
    };
    const step = (dir: number) => pinned
      ? scrollBy({ top: dir * (cw()) * K, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
      : tr.scrollBy({ left: dir * (rtl ? -1 : 1) * (cw()), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    // Sıra uçta biterse başa ya da sona döner; onuncudan sonra yine birinci gelir
    const yumusak = (): ScrollBehavior => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
    const uca = (son: boolean) => {
      const max = tr.scrollWidth - tr.clientWidth;
      if (pinned) scrollBy({ top: (son ? max - pos() : -pos()) * K, behavior: yumusak() });
      else tr.scrollTo({ left: son ? (rtl ? -max : max) : 0, behavior: yumusak() });
    };
    const goPrev = () => (pos() < 4 ? uca(true) : step(-1));
    const goNext = () => (tr.scrollWidth - tr.clientWidth - pos() < 4 ? uca(false) : step(1));
    // Tümünü listele: kartlar alt alta sade satırlara döner, sabitleme kapanır
    const hepsi = box.querySelector<HTMLButtonElement>('[data-csx-all]')!;
    const kart = hepsi.dataset.kart!, liste = hepsi.textContent!;
    const listele = () => {
      const a = box.classList.toggle('liste');
      hepsi.setAttribute('aria-pressed', String(a));
      hepsi.textContent = a ? kart : liste;
      layout();
      tr.scrollLeft = 0;
      (sec || box).scrollIntoView({ block: 'start', behavior: 'auto' });
      dispatchEvent(new Event('resize'));
    };
    // Bölüm ekrandayken yukarı dönüş düğmesi denetimlerin üstüne binmez
    const gor = new IntersectionObserver(([e]) => document.documentElement.classList.toggle('csx-gor', e.isIntersecting), { rootMargin: '0px 0px -10% 0px' });
    gor.observe(box);
    // Fareyle sürükleme (dokunmatik zaten yerel kaydırır)
    let x0 = 0, s0 = 0, moved = false, id = -1;
    const down = (e: PointerEvent) => { if (pinned || e.pointerType !== 'mouse' || e.button) return; id = e.pointerId; x0 = e.clientX; s0 = tr.scrollLeft; moved = false; };
    const move = (e: PointerEvent) => {
      if (e.pointerId !== id) return;
      const dx = e.clientX - x0;
      if (!moved && Math.abs(dx) > 5) { moved = true; tr.classList.add('drag'); tr.setPointerCapture(id); }
      if (moved) tr.scrollLeft = s0 - dx;
    };
    const up = (e: PointerEvent) => {
      if (e.pointerId !== id) return;
      id = -1;
      if (!moved) return;
      const left = tr.scrollLeft, dx = e.clientX - x0;
      tr.classList.remove('drag');
      // Bırakınca en yakın karta yumuşakça otur
      tr.scrollLeft = left;
      const w = cw();
      // Kısa bir çekiş bile sürüklenen yöndeki karta geçirir
      const k = Math.abs(dx) > 40 ? (left / w) + (dx < 0 ? 0.5 : -0.5) : left / w;
      tr.scrollTo({ left: Math.round(k) * w, behavior: 'smooth' });
    };
    const click = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    simdi(f);
    layout();
    if (document.readyState !== 'complete') addEventListener('load', layout, { once: true });
    document.fonts?.ready.then(layout);
    tr.addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    addEventListener('resize', layout);
    addEventListener('scroll', onWin, { passive: true });
    mq.addEventListener('change', layout);
    prev.addEventListener('click', goPrev);
    next.addEventListener('click', goNext);
    hepsi.addEventListener('click', listele);
    tr.addEventListener('pointerdown', down);
    tr.addEventListener('pointermove', move);
    tr.addEventListener('pointerup', up);
    tr.addEventListener('pointercancel', up);
    tr.addEventListener('click', click, true);
    offs.push(() => {
      birak(f);
      birak(sync);
      tr.removeEventListener('scroll', on);
      removeEventListener('resize', on);
      removeEventListener('resize', layout);
      removeEventListener('scroll', onWin);
      removeEventListener('load', layout);
      mq.removeEventListener('change', layout);
      if (sec) { sec.classList.remove('pin'); sec.style.height = ''; }
      prev.removeEventListener('click', goPrev);
      next.removeEventListener('click', goNext);
      hepsi.removeEventListener('click', listele);
      gor.disconnect();
      document.documentElement.classList.remove('csx-gor');
      tr.removeEventListener('pointerdown', down);
      tr.removeEventListener('pointermove', move);
      tr.removeEventListener('pointerup', up);
      tr.removeEventListener('pointercancel', up);
      tr.removeEventListener('click', click, true);
    });
  });
  return () => offs.forEach((o) => o());
}
