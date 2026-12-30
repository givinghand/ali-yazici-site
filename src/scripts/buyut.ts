// Büyütme penceresi: şemalar, şablon önizlemeleri ve geniş tablolar.
// [data-buyut] taşıyan bağlantı pencereyi açar; betik yoksa bağlantı görselin kendisine gider.
// - Vektör kaynak olduğu gibi kalır, yalnız genişliği değişir; kaydırma tarayıcının kendi kaydırmasıdır.
// - Klavye: + ve − yakınlaştırır, 0 sığdırır, R döndürür, ok tuşları gezdirir, Escape kapatır.
// - Kapanınca odak ve kaydırma konumu açıldığı yere döner.
import { m, dil } from './dil';
type Clean = () => void;

let pencere: HTMLDialogElement | null = null;

export function buyutAc(kaynak: { img?: string; w?: number; h?: number; tablo?: HTMLTableElement; ad: string; not?: string }, geri?: HTMLElement | null) {
  pencere?.close();
  const d = document.createElement('dialog');
  pencere = d;
  d.className = 'byt' + (kaynak.tablo ? ' byt-tb' : '');
  d.setAttribute('aria-label', kaynak.ad);
  d.innerHTML = `<div class="byt-ust"><b class="byt-ad"></b><span class="byt-dgm">
    <button type="button" data-k="-" aria-label="${m('Küçült', 'Zoom out')}">−</button><output aria-live="polite">%100</output><button type="button" data-k="+" aria-label="${m('Yakınlaştır', 'Zoom in')}">+</button>
    <button type="button" data-k="0">${m('Sığdır', 'Fit')}</button>${kaynak.tablo ? '' : `<button type="button" data-k="r">${m('Döndür', 'Rotate')}</button>`}
    <button type="button" data-k="x" class="byt-kapat">${m('Kapat', 'Close')}</button></span></div>
    <div class="byt-alan" tabindex="0" role="group"><div class="byt-ic"></div></div><p class="byt-not"></p>`;
  const $ = <T extends HTMLElement>(s: string) => d.querySelector<T>(s)!;
  $('.byt-ad').textContent = kaynak.ad;
  $('.byt-not').textContent = kaynak.not || '';
  $('.byt-not').hidden = !kaynak.not;
  const alan = $('.byt-alan'), ic = $('.byt-ic'), cikti = $('output');
  alan.setAttribute('aria-label', m('{a}. Ok tuşlarıyla gezinin.', '{a}. Use the arrow keys to move around.', kaynak.ad));
  let img: HTMLImageElement | null = null, W = kaynak.w || 1000, H = kaynak.h || 600;
  if (kaynak.tablo) { const t = kaynak.tablo.cloneNode(true) as HTMLElement; t.removeAttribute('id'); ic.append(t); }
  else { img = new Image(); img.alt = kaynak.ad; img.src = kaynak.img!; img.draggable = false; ic.append(img);
    // Görsel inene kadar boş beyaz kutu yerine dönen halka
    if (!img.complete) { alan.classList.add('yukleniyor'); const bitti = () => alan.classList.remove('yukleniyor'); img.addEventListener('load', bitti); img.addEventListener('error', bitti); } }
  document.body.append(d);

  let z = 1, aci = 0;
  const sigdir = () => { const w = alan.clientWidth - 24, h = alan.clientHeight - 24, [a, b] = aci % 180 ? [H, W] : [W, H]; return Math.min(w / a, h / b, 2); };
  const enAz = () => (kaynak.tablo ? 0.6 : Math.min(sigdir(), 0.5)), enCok = () => (kaynak.tablo ? 2.4 : 4);
  // Yakınlaştırırken görünen nokta yerinde kalır
  const ayarla = (yeni: number, x = alan.clientWidth / 2, y = alan.clientHeight / 2) => {
    const k = Math.min(enCok(), Math.max(enAz(), yeni)), o = k / z;
    const sx = alan.scrollLeft + x, sy = alan.scrollTop + y;
    z = k;
    if (img) {
      const w = W * z, h = H * z, yan = aci % 180 !== 0;
      ic.style.width = `${yan ? h : w}px`; ic.style.height = `${yan ? w : h}px`;
      img.style.cssText = `width:${w}px;height:${h}px;transform:translate(-50%,-50%) rotate(${aci}deg)`;
    } else ic.style.fontSize = `${16 * z}px`;
    alan.scrollLeft = sx * o - x; alan.scrollTop = sy * o - y;
    cikti.textContent = dil() !== 'tr' ? `${Math.round(z * 100)}%` : `%${Math.round(z * 100)}`;
  };
  // İlk açılış: masaüstünde tamamı görünür, telefonda yazılar okunacak kadar yakın durur
  const ilk = () => { if (kaynak.tablo) return ayarla(1); const s = sigdir(); if (alan.clientWidth > 700) return ayarla(s); ayarla(Math.max(s, Math.min(0.82, (alan.clientHeight - 24) / (aci % 180 ? W : H)))); };
  const komut = (k: string) => {
    if (k === '+') ayarla(z * 1.25); else if (k === '-') ayarla(z / 1.25);
    else if (k === '0') { ayarla(kaynak.tablo ? 1 : sigdir()); alan.scrollTo(0, 0); }
    else if (k === 'r' && img) { aci = (aci + 90) % 360; ilk(); }
    else if (k === 'x') d.close();
  };
  d.addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-k]'); if (b) komut(b.dataset.k!); else if (e.target === d) d.close(); });
  d.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = ({ '+': '+', '=': '+', '-': '-', '−': '-', '0': '0', r: 'r', R: 'r' } as Record<string, string>)[e.key];
    if (k) { e.preventDefault(); komut(k); }
  });
  alan.addEventListener('wheel', (e) => { if (!e.ctrlKey) return; e.preventDefault(); const r = alan.getBoundingClientRect(); ayarla(z * Math.exp(-e.deltaY / 300), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  // İki parmakla yakınlaştırma
  let ara = 0, z0 = 1;
  const olcu = (t: TouchList) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  alan.addEventListener('touchstart', (e) => { if (e.touches.length === 2) { ara = olcu(e.touches); z0 = z; } }, { passive: true });
  alan.addEventListener('touchmove', (e) => { if (e.touches.length !== 2 || !ara) return; e.preventDefault(); const r = alan.getBoundingClientRect(); ayarla((z0 * olcu(e.touches)) / ara, (e.touches[0].clientX + e.touches[1].clientX) / 2 - r.left, (e.touches[0].clientY + e.touches[1].clientY) / 2 - r.top); }, { passive: false });
  alan.addEventListener('touchend', () => { ara = 0; });
  // Fareyle tutup sürükleme
  alan.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button || kaynak.tablo) return;
    const x = e.clientX + alan.scrollLeft, y = e.clientY + alan.scrollTop;
    const m = (v: PointerEvent) => { alan.scrollLeft = x - v.clientX; alan.scrollTop = y - v.clientY; };
    const b = () => { removeEventListener('pointermove', m); alan.classList.remove('tut'); };
    alan.classList.add('tut');
    addEventListener('pointermove', m); addEventListener('pointerup', b, { once: true });
  });
  alan.addEventListener('dblclick', () => { const s = sigdir(); if (img) ayarla(z > s * 1.3 ? s : Math.max(1, s * 2)); });
  const boyut = () => ilk();
  addEventListener('resize', boyut);
  const konum = scrollY;
  d.addEventListener('close', () => {
    removeEventListener('resize', boyut);
    document.documentElement.classList.remove('byt-acik');
    d.remove(); if (pencere === d) pencere = null;
    if (Math.abs(scrollY - konum) > 1) scrollTo({ top: konum, behavior: 'instant' });
    geri?.focus({ preventScroll: true });
  }, { once: true });
  document.documentElement.classList.add('byt-acik');
  d.showModal();
  alan.focus();
  ilk();
  if (img && (!kaynak.w || !kaynak.h)) img.decode().then(() => { W = img!.naturalWidth; H = img!.naturalHeight; ilk(); }).catch(() => {});
}

export function buyut(): Clean {
  const tik = (e: MouseEvent) => {
    const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[data-buyut]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault();
    const im = a.querySelector('img');
    buyutAc({ img: a.getAttribute('href')!, w: Number(a.dataset.w) || 0, h: Number(a.dataset.h) || 0, ad: a.dataset.ad || im?.alt || '', not: a.closest('figure')?.querySelector('figcaption')?.textContent || '' }, a);
  };
  // Sayfa geçişini yöneten dinleyiciden önce çalışsın diye yakalama aşamasında dinlenir
  document.addEventListener('click', tik, true);
  return () => { document.removeEventListener('click', tik, true); pencere?.close(); };
}
