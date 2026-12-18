// İç sayfa efektleri: içerik blokları kaydırdıkça sırayla gelir, yazılarda yan içindekiler
// rayı, filtrelerde kayan seçim hapı, hesap araçlarında değişen sonuçların parlaması ve
// çubukların büyüyerek gelmesi. Hepsi "prefers-reduced-motion" tercihine uyar.

type Clean = () => void;
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// ------------------------------------------------------------------ otomatik sırayla gelme
// reveal() çalışmadan önce çağrılır: .rv sınıfı alan öğeler ekranın altındaysa gizlenip gelir.
export function autoReveal() {
  const add = (el: Element, d = 0) => {
    const h = el as HTMLElement;
    if (h.classList.contains('rv') || h.closest('.rv, .ph, [data-noix]')) return;
    h.classList.add('rv');
    if (d) h.style.setProperty('--rd', `${d}s`);
  };
  document.querySelectorAll('.prose > *').forEach((el) => add(el));
  document.querySelectorAll('main .inputs > fieldset, main .inputs > .sec, main .ticker, main .snav, main .out > :not(.total), main .ptoc, main .related, main .empty, main .filters, main .psearch, main .cs-ref, main .cs-steps, main footer.article > *, main .boq, main .crew, main .how').forEach((el) => add(el));
  document.querySelectorAll('main .cs-rel li, main .rel-grid > *').forEach((el, i) => add(el, (i % 4) * 0.07));
  // Düğmeler mıknatıs gibi imlece yaklaşır (site.ts → magnetic)
  document.querySelectorAll('main .btn, main .nf-links a, main .cs-nav a').forEach((b) => b.classList.add('mag'));
}

// ------------------------------------------------------------------ yazılarda yan içindekiler rayı
export function tocDock(): Clean {
  const hs = [...document.querySelectorAll<HTMLElement>('.prose h2[id]')];
  if (hs.length < 3) return () => {};
  const tr = document.documentElement.lang !== 'en';
  const dock = document.createElement('nav');
  dock.className = 'tocdock';
  dock.setAttribute('aria-label', tr ? 'Bölümler' : 'Sections');
  dock.innerHTML = `<b class="td-n">01</b><ol>${hs.map((h, i) => `<li><a href="#${h.id}" style="--i:${i}"><i></i><span>${(h.textContent || '').trim().replace(/</g, '&lt;')}</span></a></li>`).join('')}</ol>`;
  document.body.append(dock);
  const links = [...dock.querySelectorAll('a')], inline = [...document.querySelectorAll<HTMLAnchorElement>('.ptoc a')];
  const n = dock.querySelector<HTMLElement>('.td-n')!;
  const art = document.querySelector<HTMLElement>('.prose')!;
  let raf = 0;
  const f = () => {
    raf = 0;
    const r = art.getBoundingClientRect();
    dock.classList.toggle('show', r.top < innerHeight * 0.4 && r.bottom > innerHeight * 0.5);
    let cur = 0;
    hs.forEach((h, i) => { if (h.getBoundingClientRect().top < innerHeight * 0.35) cur = i; });
    links.forEach((a, i) => a.classList.toggle('on', i === cur));
    inline.forEach((a) => a.classList.toggle('on', a.hash === `#${hs[cur].id}`));
    n.textContent = String(cur + 1).padStart(2, '0');
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight * 0.6)));
    dock.style.setProperty('--p', p.toFixed(3));
  };
  const on = () => { if (!raf) raf = requestAnimationFrame(f); };
  f();
  addEventListener('scroll', on, { passive: true });
  return () => { removeEventListener('scroll', on); dock.remove(); };
}

// ------------------------------------------------------------------ filtrelerde kayan seçim hapı
export function filterInk(): Clean {
  const offs: Clean[] = [];
  document.querySelectorAll<HTMLElement>('.filters').forEach((bar) => {
    let ink = bar.querySelector<HTMLElement>('.f-ink');
    if (!ink) { ink = document.createElement('i'); ink.className = 'f-ink'; ink.setAttribute('aria-hidden', 'true'); bar.prepend(ink); }
    bar.classList.add('has-ink');
    const place = () => {
      const b = bar.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (!b) return;
      ink!.style.cssText = `width:${b.offsetWidth}px;height:${b.offsetHeight}px;transform:translate(${b.offsetLeft}px,${b.offsetTop}px)`;
    };
    const click = (e: Event) => {
      if (!(e.target as Element).closest('button')) return;
      requestAnimationFrame(place);
      // Görünen kartlar sırayla yeniden gelsin
      if (reduce()) return;
      const target = document.querySelector(bar.dataset.for || '');
      [...(target?.querySelectorAll<HTMLElement>('[data-cat]:not([hidden])') || [])].forEach((el, i) => {
        el.animate([{ opacity: 0, transform: 'translateY(26px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 650, delay: i * 55, easing: 'cubic-bezier(.2,.7,.1,1)', fill: 'backwards' });
      });
    };
    place();
    bar.addEventListener('click', click);
    addEventListener('resize', place);
    offs.push(() => { bar.removeEventListener('click', click); removeEventListener('resize', place); });
  });
  return () => offs.forEach((o) => o());
}

// ------------------------------------------------------------------ hesap araçları: sonuç parlaması ve çubuklar
export function liveOut(): Clean {
  const outs = [...document.querySelectorAll<HTMLElement>('main .out, main .ticker')];
  if (!outs.length) return () => {};
  const offs: Clean[] = [];
  const still = reduce();
  // Değeri değişen sayı kısa bir parlama ile vurgulanır
  const last = new WeakMap<Element, string>();
  const mo = new MutationObserver((ms) => {
    if (still) return;
    const seen = new Set<HTMLElement>();
    ms.forEach((m) => {
      const el = (m.type === 'characterData' ? m.target.parentElement : m.target) as HTMLElement | null;
      if (!el || !el.matches?.('strong, b, dd, [data-o], .v, .pv')) return;
      if (seen.has(el)) return;
      const txt = el.textContent || '';
      if (last.get(el) === txt) return;
      const first = !last.has(el); last.set(el, txt);
      if (first && txt === '—') return;
      seen.add(el);
      el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
    });
  });
  outs.forEach((o) => mo.observe(o, { subtree: true, childList: true, characterData: true }));
  offs.push(() => mo.disconnect());
  // Çubuk grafikler ekrana ilk girişte sıfırdan büyür
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting || still) return;
    io.unobserve(e.target);
    e.target.querySelectorAll<HTMLElement>('.t i, .bar i').forEach((i, n) => {
      i.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 1100, delay: n * 70, easing: 'cubic-bezier(.2,.7,.1,1)', fill: 'backwards' });
    });
  }), { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('main .bars').forEach((b) => io.observe(b));
  offs.push(() => io.disconnect());
  // Sonuç kutusunda imleci izleyen ışık
  document.querySelectorAll<HTMLElement>('main .out .total').forEach((t) => {
    const mv = (e: PointerEvent) => { const r = t.getBoundingClientRect(); t.style.setProperty('--gx', `${e.clientX - r.left}px`); t.style.setProperty('--gy', `${e.clientY - r.top}px`); };
    t.addEventListener('pointermove', mv);
    offs.push(() => t.removeEventListener('pointermove', mv));
  });
  return () => offs.forEach((o) => o());
}
