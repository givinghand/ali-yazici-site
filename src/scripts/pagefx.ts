// İç sayfa efektleri: içerik blokları kaydırdıkça sırayla gelir, yazılarda yan içindekiler
// rayı, filtrelerde kayan seçim hapı, hesap araçlarında yeni sonucu belirten kenar. Hepsi "prefers-reduced-motion" tercihine uyar.

import { m } from './dil';
import { kaydirinca, simdi, iste, degisken } from './kare';
import { buyutAc } from './buyut';
import { yol, okumaCizgisi } from './ilerleme';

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
  // Yazı gövdesi, formlar ve sonuçlar baştan görünür: okunan metin kaydırmanın gerisinde kalmaz
  document.querySelectorAll('main .related, main .cs-ref').forEach((el) => add(el));
  document.querySelectorAll('main .cs-rel li, main .rel-grid > *').forEach((el, i) => add(el, (i % 4) * 0.07));
  // Düğmeler mıknatıs gibi imlece yaklaşır (site.ts → magnetic)
  document.querySelectorAll('main .btn, main .nf-links a, main .cs-nav a').forEach((b) => b.classList.add('mag'));
}

// ------------------------------------------------------------------ üst menü altında takip eden içindekiler
// Her sayfada, sayfanın bölümlerinden (ana sayfa içindekiler listesi, yazı başlıkları, araç
// bölümleri, kartlar…) bir çubuk kurulur. Sahne/kahraman geçilince menünün altına kayarak
// iner; ekrandaki bölüm kayan bir hapla işaretlenir, tıklanınca o bölüme kaydırır.
type Item = { el: HTMLElement; label: string; id: string };
const slug = (s: string) => s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'bolum';
function sections(): Item[] {
  const txt = (el: Element | null) => (el?.textContent || '').replace(/\s+/g, ' ').trim();
  const ensure = (el: HTMLElement, label: string, i: number) => { if (!el.id) el.id = `b-${i + 1}-${slug(label)}`; return el.id; };
  const fromLinks = (links: HTMLAnchorElement[]) => links.map((a) => {
    const el = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    const label = txt(a).replace(/^\d{2}\s*/, '');
    return el ? { el, label, id: el.id } : null;
  }).filter(Boolean) as Item[];
  const fromEls = (els: HTMLElement[], lab: (el: HTMLElement) => string) => els.map((el, i) => { const label = lab(el); return { el, label, id: ensure(el, label, i) }; }).filter((x) => x.label);
  // Ana sayfa: içindekiler listesi
  let links = [...document.querySelectorAll<HTMLAnchorElement>('main nav.toc a[href^="#"]')];
  if (links.length) return fromLinks(links);
  // ASRS motoru: kendi bölüm çubuğu
  links = [...document.querySelectorAll<HTMLAnchorElement>('main .snav a[href^="#"]')];
  if (links.length) return fromLinks(links);
  const prose = [...document.querySelectorAll<HTMLElement>('.prose h2')];
  // Yazılarda başlığın 2 kelimelik kısası kullanılır (lib/kisa.ts → data-kisa)
  const kisa: Record<string, string> = JSON.parse(document.querySelector<HTMLElement>('.prose[data-kisa]')?.dataset.kisa || '{}');
  if (prose.length) return fromEls(prose, (h) => kisa[h.id] || txt(h));
  const cs = [...document.querySelectorAll<HTMLElement>('.cs-kpi, .cs-main h2')];
  if (cs.length > 1) return fromEls(cs, (h) => (h.classList.contains('cs-kpi') ? txt(h.querySelector('.kicker')) : txt(h)));
  const fs = [...document.querySelectorAll<HTMLElement>('main .inputs > fieldset, main .inputs > .sec')];
  if (fs.length) {
    return fromEls(fs, (f) => txt(f.querySelector('legend')).replace(/^\d{2}\s*/, ''));
  }
  const cards = [...document.querySelectorAll<HTMLElement>('main .grid3 > .tool, main #pubs > .pub')];
  if (cards.length) return fromEls(cards, (c) => txt(c.querySelector('h3')));
  return [];
}

// ------------------------------------------------------------------ bölüm geçişleri
// İçindekilerdeki her bölümün başına numaralı bir pafta cetveli konur ("05 / 13 ───── EĞİTİM");
// ana sayfada sırayla bir bölüm düz zemin, bir bölüm tonlu bant olur. Böylece kaydırırken yeni
// bölüme girildiği zeminden ve cetvelden anlaşılır. Yazı ve proje sayfalarında başlık numarasına
// toplam bölüm sayısı eklenir.
export function sectionGates(): Clean {
  const made: Element[] = [];
  const io = reduce() ? null : new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io!.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  const pad = (n: number) => String(n).padStart(2, '0');
  const toc = [...document.querySelectorAll<HTMLAnchorElement>('main nav.toc a[href^="#"]')];
  if (toc.length) {
    const items = toc.map((a) => ({ el: document.getElementById(decodeURIComponent(a.hash.slice(1))), label: (a.querySelector('span')?.textContent || '').trim() })).filter((x) => x.el) as { el: HTMLElement; label: string }[];
    items.forEach(({ el, label }, i) => {
      if (el.querySelector(':scope > .sgate')) return;
      const g = document.createElement('div');
      g.className = 'sgate';
      g.setAttribute('aria-hidden', 'true');
      // Bölüm kendisi .wrap değilse (ya da .wrap içinde değilse) cetvel içerik genişliğine oturur
      if (!el.classList.contains('wrap') && !el.parentElement?.closest('.wrap')) g.classList.add('wrap');
      g.innerHTML = `<span class="sg-n">${pad(i + 1)}</span><span class="sg-of">/ ${pad(items.length)}</span><i class="sg-r"></i><span class="sg-l"></span>`;
      g.querySelector('.sg-l')!.textContent = label;
      el.prepend(g);
      el.classList.add('sx-sec');
      // Bölümün kendi zemini yoksa (koyu sahne, pafta mavisi hariç) tek numaralılar tonlu bant olur
      const bg = getComputedStyle(el).backgroundColor;
      const clear = bg === 'transparent' || /rgba\(.*,\s*0\)$/.test(bg);
      if (clear && i % 2 === 1 && !el.classList.contains('contact')) el.classList.add('sx-alt');
      // Bölüm başındaki üst etiket cetvelle aynıysa gizlenir (tekrar olmasın)
      el.querySelectorAll<HTMLElement>('.kicker').forEach((k) => { if (k.textContent?.trim().toLocaleLowerCase() === label.toLocaleLowerCase()) k.classList.add('sx-dup'); });
      made.push(g);
      if (io) io.observe(g); else g.classList.add('in');
    });
  }
  // Yazı ve proje dosyası başlıkları: "02 / 08"
  document.querySelectorAll<HTMLElement>('.prose, .cs-main').forEach((box) => {
    const hs = [...box.querySelectorAll<HTMLElement>(':scope > h2')];
    hs.forEach((h) => h.setAttribute('data-of', pad(hs.length)));
  });
  return () => { io?.disconnect(); made.forEach((g) => { const s = g.parentElement; s?.classList.remove('sx-sec', 'sx-alt'); s?.querySelectorAll('.sx-dup').forEach((k) => k.classList.remove('sx-dup')); g.remove(); }); };
}

export function subnav(): Clean {
  const items = sections();
  if (items.length < 2) return () => {};
  // Numara, bölümün ekrandaki sırasını izler (form tek sütuna indiğinde de ileri doğru artar)
  items.sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
  // Hesap araçlarında sonuç numaralı sıraya girmez, ayrı kısayoldur; yanında başa dön bağlantısı durur
  const sonuc = document.querySelector<HTMLElement>('main .calc .out, main .engine .out');
  if (sonuc && !sonuc.id) sonuc.id = 'sonuc';
  const yazi = document.querySelector<HTMLElement>('main .prose');
  const root = document.documentElement;
  const U = JSON.parse(root.dataset.ui || '{}');
  const nav = document.querySelector<HTMLElement>('.nav');
  const bar = document.createElement('nav');
  bar.className = 'subnav';
  bar.setAttribute('aria-label', U.on || 'On this page');
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  bar.innerHTML = `<div class="sn-in"><span class="sn-k"><i></i>${U.toc || 'Contents'}<b class="sn-n">01/${String(items.length).padStart(2, '0')}</b></span><div class="sn-rail"><span class="sn-ink" aria-hidden="true"></span><ol>${items.map((it, i) => `<li style="--i:${i}"><a href="#${it.id}"><small>${String(i + 1).padStart(2, '0')}</small><span class="sn-t">${esc(it.label.replace(/^\d+\.\s+/, ''))}</span></a></li>`).join('')}</ol></div>${sonuc || yazi ? `<span class="sn-x">${sonuc ? `<a class="sn-res" href="#${sonuc.id}">${U.res || 'Result'}</a>` : ''}<a class="sn-up" href="#main" aria-label="${U.top || 'Back to top'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></a></span>` : ''}</div>`;
  document.body.append(bar);
  root.classList.add('has-sub');
  const rail = bar.querySelector<HTMLElement>('.sn-rail')!;
  const ink = bar.querySelector<HTMLElement>('.sn-ink')!;
  const num = bar.querySelector<HTMLElement>('.sn-n')!;
  const links = [...bar.querySelectorAll<HTMLAnchorElement>('ol a')];
  const ptoc = [...document.querySelectorAll<HTMLAnchorElement>('.ptoc a, main .snav a')];
  const stage = document.querySelector<HTMLElement>('.ph, .hero, .cs-stage');
  // Okunan bölümler içindekilerde de işaretlenir
  const ptocSira = items.map((it) => ptoc.find((a) => a.hash === `#${it.id}`)!);
  const ciz = yol(bar, items.map((it) => it.el), [links, ptocSira]);
  let cur = -1, shown = false, lock = 0;
  const top = () => (nav?.getBoundingClientRect().bottom || 68);
  const place = () => {
    const a = links[cur]; if (!a) return;
    // Konum ol'a göre ölçülür (li'lerin giriş dönüşümü offsetLeft'i bozabilir)
    const ol = a.closest('ol')!, x = a.getBoundingClientRect().left - ol.getBoundingClientRect().left, w = a.getBoundingClientRect().width;
    ink.style.cssText = `width:${w}px;transform:translateX(${x}px)`;
    // Etkin bağlantıyı çubukta ortala
    const target = x - rail.clientWidth / 2 + w / 2;
    rail.scrollTo({ left: target, behavior: reduce() ? 'auto' : 'smooth' });
  };
  const f = () => {
    const t = top();
    const first = items[0].el.getBoundingClientRect().top;
    const past = stage ? stage.getBoundingClientRect().bottom < t + 10 : first < innerHeight * 0.6;
    const show = past && !root.classList.contains('open-menu');
    const line = t + bar.offsetHeight + 24;
    // Etkin bölüm ilerleme çubuklarıyla aynı okuma çizgisinden gelir
    const olcum = ciz(t + bar.offsetHeight);
    let c = olcum.c;
    if (Date.now() < lock) c = cur;
    const sonucta = !!res && getComputedStyle(sonuc!).position !== 'sticky' && sonuc!.getBoundingClientRect().top <= line + 60 && sonuc!.getBoundingClientRect().bottom > line;
    return () => {
    const ust = `${t - 1}px`;
    if (bar.style.top !== ust) bar.style.top = ust;
    if (show !== shown) { shown = show; bar.classList.toggle('show', show); root.classList.toggle('sub-on', show); if (show) { requestAnimationFrame(place); setTimeout(place, 700); } }
    res?.classList.toggle('on', sonucta);
    if (c !== cur) {
      cur = c;
      links.forEach((a, i) => { a.classList.toggle('on', i === c); if (i === c) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      ptoc.forEach((a) => { const on = a.hash === `#${items[c].id}`; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      num.textContent = `${String(c + 1).padStart(2, '0')}/${String(items.length).padStart(2, '0')}`;
      num.classList.remove('flip'); void num.offsetWidth; num.classList.add('flip');
      place();
    }
    olcum.yaz();
    };
  };
  const res = bar.querySelector<HTMLAnchorElement>('.sn-res');
  // Üstte duran çubukların toplam yüksekliği: menü ve bu şerit.
  // Başlıkların scroll-margin-top değeri de aynı sayıdan gelir (pages.css → --ust).
  const ustler = () => (nav?.offsetHeight || 68) + bar.offsetHeight;
  // Değişken yalnız onu kullanan öğelere yazılır: kök öğeye yazılınca bütün sayfanın stili yeniden hesaplanıyordu
  const ustHedef = [...document.querySelectorAll<HTMLElement>('main :is(.prose, .cs-main, .dt-s.dt-yazi)')];
  const ustYaz = () => { if (ustHedef.length) { const v = `${ustler()}px`; ustHedef.forEach((el) => degisken(el, '--ust', v)); } };
  ustYaz();
  const git = (el: HTMLElement) => {
    // Giriş animasyonunun kaydırmasını (transform) hesaba katmadan gerçek konum
    let y = -ustler() - 18;
    for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) y += n.offsetTop;
    return y;
  };
  const click = (e: Event) => {
    const x = (e.target as Element).closest<HTMLAnchorElement>('.sn-x a');
    if (x) {
      e.preventDefault();
      const yukari = x.classList.contains('sn-up');
      // Yapışkan sonuç sütununun kendi konumu kaydırmayla değişir; bölümün başı esas alınır
      const yapisik = sonuc && getComputedStyle(sonuc).position === 'sticky';
      scrollTo({ top: yukari ? 0 : git(yapisik ? sonuc!.parentElement! : sonuc!), behavior: reduce() ? 'auto' : 'smooth' });
      if (!yukari) { sonuc!.tabIndex = -1; sonuc!.focus({ preventScroll: true }); }
      return;
    }
    const a = (e.target as Element).closest<HTMLAnchorElement>('ol a');
    if (!a) return;
    e.preventDefault();
    const i = links.indexOf(a), el = items[i].el;
    let y = git(el);
    // Kısa bölümde sonu ortaya gelecek kadar aşağıda bırakılır; yoksa bir sonraki bölüm seçili görünürdü
    const son = items[i + 1]?.el;
    if (son) {
      const boy = son.getBoundingClientRect().top - el.getBoundingClientRect().top;
      const pay = okumaCizgisi(ustler()) - boy + 8 - (ustler() + 18);
      if (boy > 0 && pay > 0) y -= pay;
    }
    cur = i; lock = Date.now() + 900;
    links.forEach((l, j) => l.classList.toggle('on', j === i));
    num.textContent = `${String(i + 1).padStart(2, '0')}/${String(items.length).padStart(2, '0')}`;
    place();
    scrollTo({ top: y, behavior: reduce() ? 'auto' : 'smooth' });
    history.replaceState(history.state, '', `#${items[i].id}`);
  };
  bar.addEventListener('click', click);
  simdi(f);
  const off = kaydirinca(f, false);
  const rs = () => { iste(f); place(); ustYaz(); };
  addEventListener('resize', rs);
  const boy = new ResizeObserver(() => iste(f));
  boy.observe(document.getElementById('main')!);
  return () => { off(); boy.disconnect(); removeEventListener('resize', rs); bar.remove(); root.classList.remove('has-sub', 'sub-on'); ustHedef.forEach((el) => el.style.removeProperty('--ust')); };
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
    // Kaç kartın göründüğünü yaz: süzmenin çalıştığı her an belli olsun
    const target0 = document.querySelector(bar.dataset.for || '');
    let cnt = bar.querySelector<HTMLElement>('.f-count');
    if (!cnt) { cnt = document.createElement('span'); cnt.className = 'f-count'; cnt.setAttribute('aria-live', 'polite'); bar.append(cnt); }
    const count = () => {
      const all = target0?.querySelectorAll('[data-cat]').length || 0;
      const n = target0?.querySelectorAll('[data-cat]:not([hidden])').length || 0;
      cnt!.textContent = n === all ? m('{a} kayıt', '{a} items', all) : m('{a} / {b} gösteriliyor', '{a} / {b} shown', n, all);
      cnt!.classList.remove('flip'); void cnt!.offsetWidth; cnt!.classList.add('flip');
    };
    count();
    const inp = document.querySelector<HTMLInputElement>(`[data-search="${bar.dataset.for}"]`);
    inp?.addEventListener('input', count);
    offs.push(() => inp?.removeEventListener('input', count));
    const click = (e: Event) => {
      if (!(e.target as Element).closest('button')) return;
      count();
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

// ------------------------------------------------------------------ hesap araçları: yeni sonuç
// Tutar, katsayı ve yüzde tek seferde yazılır; sayma ya da ara değer yoktur. Sonuç değişince
// yalnız kartın ince kenarı kısa süre belirir.
export function liveOut(): Clean {
  const offs: Clean[] = [];
  document.querySelectorAll<HTMLElement>('main .out .total').forEach((t) => {
    const el = t.querySelector('strong');
    let son = el?.textContent || '', z = 0;
    if (el) {
      const mo = new MutationObserver(() => {
        const y = el.textContent || '';
        if (y === son) return;
        const ilk = !son || son === '—';
        son = y;
        if (ilk || y === '—') return;
        t.classList.add('yeni');
        clearTimeout(z);
        z = window.setTimeout(() => t.classList.remove('yeni'), 700);
      });
      mo.observe(el, { childList: true, characterData: true, subtree: true });
      offs.push(() => { mo.disconnect(); clearTimeout(z); });
    }
    // Sonuç kutusunda imleci izleyen ışık
    const mv = (e: PointerEvent) => { const r = t.getBoundingClientRect(); t.style.setProperty('--gx', `${e.clientX - r.left}px`); t.style.setProperty('--gy', `${e.clientY - r.top}px`); };
    t.addEventListener('pointermove', mv);
    offs.push(() => t.removeEventListener('pointermove', mv));
  });
  return () => offs.forEach((o) => o());
}

// ------------------------------------------------------------------ geniş tablolar
// Ekrana sığmayan tablo, adı okunan ve klavyeyle gezilen bir kaydırma bölgesi olur: ilk sütun yerinde
// kalır (buyut.css), üstüne kısa ipucu ile tabloyu tam ekranda açan düğme gelir.
export function wideTables(): Clean {
  const offs: Clean[] = [];
  document.querySelectorAll<HTMLElement>('.tbx, .dt-tw, .ym-scroll').forEach((kutu) => {
    const tb = kutu.querySelector('table');
    if (!tb) return;
    let ust: HTMLElement | null = null;
    const ad = kutu.dataset.ad || (tb.caption?.textContent || '').trim() || (() => { let n: Element | null = kutu; while (n && !(n = n.previousElementSibling)?.matches('h2, h3, :has(h2, h3)') && n); return `${m('Tablo', 'Table')}: ${(n?.textContent || document.title).trim().slice(0, 90)}`; })();
    const check = () => {
      const wide = kutu.scrollWidth > kutu.clientWidth + 2;
      return () => {
        kutu.classList.toggle('wide', wide);
        if (wide) { kutu.tabIndex = 0; kutu.setAttribute('role', 'region'); kutu.setAttribute('aria-label', ad); }
        else { kutu.removeAttribute('tabindex'); kutu.removeAttribute('role'); kutu.removeAttribute('aria-label'); }
        if (wide && !ust && kutu.matches('.tbx, .dt-tw')) {
          ust = document.createElement('div');
          ust.className = 'tb-ust';
          ust.innerHTML = `<span aria-hidden="true">${m('Yana kaydırın →', 'Scroll sideways →')}</span><button type="button" aria-haspopup="dialog">${m('Tabloyu aç', 'Open table')}</button>`;
          const d = ust.querySelector('button')!;
          d.addEventListener('click', () => buyutAc({ tablo: tb, ad }, d));
          kutu.before(ust);
        } else if (!wide && ust) { ust.remove(); ust = null; }
      };
    };
    check()();
    // Ok tuşları tabloyu kaydırır, Home ve End uçlara götürür
    const tus = (e: KeyboardEvent) => {
      if (e.target !== kutu) return;
      const x = { ArrowRight: 120, ArrowLeft: -120, Home: -1e5, End: 1e5 }[e.key];
      if (x === undefined) return;
      e.preventDefault(); kutu.scrollBy({ left: x, behavior: 'instant' });
    };
    const ro = new ResizeObserver(() => check()());
    ro.observe(kutu); ro.observe(tb);
    kutu.addEventListener('keydown', tus);
    offs.push(() => { ro.disconnect(); kutu.removeEventListener('keydown', tus); ust?.remove(); });
  });
  return () => offs.forEach((f) => f());
}

// ------------------------------------------------------------------ yazı görselleri
// .pimg ekrana girince .in alır (açılış efekti CSS'te); ekrandayken kaydırmayla hafif paralaks.
export function postImages() {
  const figs = [...document.querySelectorAll<HTMLElement>('.prose figure.pimg')];
  if (!figs.length) return () => {};
  figs.forEach((f) => {
    if (f.dataset.fx === 'blinds' && !f.querySelector('.pimg-b')) {
      const b = document.createElement('div'); b.className = 'pimg-b'; b.setAttribute('aria-hidden', 'true');
      b.innerHTML = Array.from({ length: 6 }, (_, i) => `<i style="--i:${i}"></i>`).join('');
      f.querySelector('.pimg-f')?.append(b);
    }
  });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const vis = new Set<HTMLElement>();
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const f = e.target as HTMLElement;
    if (e.isIntersecting) { vis.add(f); if (e.intersectionRatio > 0.18) f.classList.add('in'); } else vis.delete(f);
  }), { threshold: [0, 0.18, 0.4], rootMargin: '0px 0px -6% 0px' });
  figs.forEach((f) => io.observe(f));
  const tick = () => {
    const vh = innerHeight, yaz: (() => void)[] = [];
    vis.forEach((f) => {
      const r = f.getBoundingClientRect();
      const k = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); // -1 … 1
      yaz.push(() => degisken(f.querySelector('img'), '--py', `${(-k * 6).toFixed(2)}%`));
    });
    return () => yaz.forEach((y) => y());
  };
  if (!reduce) simdi(tick);
  const off = reduce ? () => {} : kaydirinca(tick, false);
  return () => { io.disconnect(); off(); };
}
