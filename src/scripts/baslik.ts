// Başlıklar en fazla 2 satır: sığmayan başlıkta önce harf genişliği daraltılır, sonra punto küçültülür.
// .fly-h ve üç cümleli sahne başlığında her cümle ayrı bir başlıktır, ayrı sığdırılır.
const SECICI = 'main h1, main h2:not(.fly-h, :has(> span:nth-child(3))), main h2 > :is(b.fl, span:nth-child(-n+3):first-child:nth-last-child(3), span:nth-child(3):last-child, span:nth-child(2):nth-last-child(2)), main h3:not(.ak-t > h3), main h4, main a.kk strong, main .sk-m strong';

// Satır sayısı iki yoldan okunur, küçüğü alınır: yükseklik (en az yüksekliği olan kutuda fazla çıkar) ve
// yazı kutuları (kelime kelime açılan animasyon sürerken fazla çıkar)
const satir = (e: HTMLElement) => {
  const s = getComputedStyle(e), boy = parseFloat(s.fontSize);
  let h = e.offsetHeight - parseFloat(s.paddingTop) - parseFloat(s.paddingBottom) - parseFloat(s.borderTopWidth) - parseFloat(s.borderBottomWidth);
  for (const p of ['::before', '::after']) {
    const c = getComputedStyle(e, p);
    if (c.content !== 'none' && c.display === 'block' && c.position === 'static') h -= (parseFloat(c.height) || 0) + parseFloat(c.marginTop) + parseFloat(c.marginBottom);
  }
  const yuk = Math.round(h / (parseFloat(s.lineHeight) || boy * 1.2));
  if (yuk <= 2) return yuk;
  const g = document.createRange(); g.selectNodeContents(e);
  const orta: number[] = [];
  for (const r of g.getClientRects()) {
    if (r.width < 2 || r.height < 6) continue;
    const c = r.top + r.height / 2;
    if (!orta.some((t) => Math.abs(t - c) < boy * 0.6)) orta.push(c);
  }
  return Math.min(yuk, orta.length || yuk);
};

// Uzun tek kelime kutudan taşıyorsa da küçültülür (gizli .sr metni olan başlıkta bakılmaz)
const sigmiyor = (e: HTMLElement) => satir(e) > 2 || (e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 2 && !e.querySelector('.sr'));

const ilk = new WeakMap<HTMLElement, string>();
const sigdir = (e: HTMLElement) => {
  // Bileşenin kendi satır içi stili korunur
  if (!ilk.has(e)) ilk.set(e, e.style.cssText);
  else e.style.cssText = ilk.get(e)!;
  // 40 pikselden dar başlıklar süs ya da henüz açılmamış kutudur
  if ((e.offsetWidth && e.offsetWidth < 40) || !e.getClientRects().length || !sigmiyor(e)) return;
  // Stil dosyalarındaki !important kuralları da geçilir
  const yaz = (k: string, v: string) => e.style.setProperty(k, v, 'important');
  yaz('font-stretch', '100%');
  if (!sigmiyor(e)) return;
  const ust = parseFloat(getComputedStyle(e).fontSize);
  // Verilen alt sınıra kadar sığan en büyük punto; sığmazsa false
  const dene = (az: number) => {
    let cok = ust;
    while (cok - az > 0.5) {
      const orta = (az + cok) / 2;
      yaz('font-size', `${orta}px`);
      if (sigmiyor(e)) cok = orta; else az = orta;
    }
    yaz('font-size', `${az}px`);
    return !sigmiyor(e);
  };
  if (e.tagName === 'H1') { dene(20); return; }
  if (dene(15)) return;
  // Dar kart: başlık alanı kartın iç boşluğuna doğru açılır, punto en az 13 olur
  yaz('letter-spacing', '-0.022em');
  const bosluk = e.parentElement ? parseFloat(getComputedStyle(e.parentElement).paddingLeft) : 0;
  if (bosluk >= 18) yaz('margin-inline', `-${Math.min(20, bosluk - 8)}px`);
  dene(13);
};

export function basliklar() {
  const en = new WeakMap<Element, number>();
  // Yalnız genişliği değişen başlık yeniden ölçülür (kapalı kutu açılınca, ekran dönünce)
  const goz = new ResizeObserver((l) => l.forEach(({ target }) => {
    const e = target as HTMLElement, g = e.parentElement?.clientWidth || 0;
    if (en.get(e) === g) return;
    en.set(e, g); sigdir(e);
  }));
  const hepsi = [...document.querySelectorAll<HTMLElement>(SECICI)];
  hepsi.forEach((e) => goz.observe(e));
  // Yazı tipi sonradan gelince satır sayısı değişebilir
  document.fonts.ready.then(() => hepsi.forEach(sigdir));
  return () => goz.disconnect();
}
