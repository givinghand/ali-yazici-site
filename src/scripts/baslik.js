// Başlıklar en fazla 2 satır: sığmayan başlıkta önce harf genişliği daraltılır, sonra punto küçültülür.
// .fly-h ve üç cümleli sahne başlığında her cümle ayrı bir başlıktır, ayrı sığdırılır.
// Bu dosya <head> içine satır içi konur (Base.astro): başlık ekrana ilk kez doğru boyda çizilsin diye
// her boyamadan önce (requestAnimationFrame) ve sayfa geçişinde yeni sayfa görünmeden çalışır.
(() => {
if (window.__sig) return;
const SECICI = 'main h1, main h2:not(.fly-h, :has(> span:nth-child(3))), main h2 > :is(b.fl, span:nth-child(-n+3):first-child:nth-last-child(3), span:nth-child(3):last-child, span:nth-child(2):nth-last-child(2)), main h3:not(.ak-t > h3), main h4, main a.kk strong, main .sk-m strong';

// Satır sayısı iki yoldan okunur, küçüğü alınır: yükseklik (en az yüksekliği olan kutuda fazla çıkar) ve
// yazı kutuları (kelime kelime açılan animasyon sürerken fazla çıkar)
const satir = (e) => {
  const s = getComputedStyle(e), boy = parseFloat(s.fontSize);
  let h = e.offsetHeight - parseFloat(s.paddingTop) - parseFloat(s.paddingBottom) - parseFloat(s.borderTopWidth) - parseFloat(s.borderBottomWidth);
  for (const p of ['::before', '::after']) {
    const c = getComputedStyle(e, p);
    if (c.content !== 'none' && c.display === 'block' && c.position === 'static') h -= (parseFloat(c.height) || 0) + parseFloat(c.marginTop) + parseFloat(c.marginBottom);
  }
  const yuk = Math.round(h / (parseFloat(s.lineHeight) || boy * 1.2));
  if (yuk <= 2) return yuk;
  const g = document.createRange(); g.selectNodeContents(e);
  const orta = [];
  for (const r of g.getClientRects()) {
    if (r.width < 2 || r.height < 6) continue;
    const c = r.top + r.height / 2;
    if (!orta.some((t) => Math.abs(t - c) < boy * 0.6)) orta.push(c);
  }
  return Math.min(yuk, orta.length || yuk);
};

// Uzun tek kelime kutudan taşıyorsa da küçültülür (gizli .sr metni olan başlıkta bakılmaz)
const sigmiyor = (e) => satir(e) > 2 || (e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 2 && !e.querySelector('.sr'));

const ilk = new WeakMap();
const sigdir = (e) => {
  // Bileşenin kendi satır içi stili korunur
  if (!ilk.has(e)) ilk.set(e, e.style.cssText);
  else e.style.cssText = ilk.get(e);
  // 40 pikselden dar başlıklar süs ya da henüz açılmamış kutudur
  if ((e.offsetWidth && e.offsetWidth < 40) || !e.getClientRects().length || !sigmiyor(e)) return;
  // Stil dosyalarındaki !important kuralları da geçilir
  const yaz = (k, v) => e.style.setProperty(k, v, 'important');
  yaz('font-stretch', '100%');
  if (!sigmiyor(e)) return;
  const ust = parseFloat(getComputedStyle(e).fontSize);
  // Verilen alt sınıra kadar sığan en büyük punto; sığmazsa false
  const dene = (az) => {
    let cok = ust;
    while (cok - az > 0.5) {
      const orta = (az + cok) / 2;
      yaz('font-size', `${orta}px`);
      if (sigmiyor(e)) cok = orta; else az = orta;
    }
    // 1 piksel pay: yazı tipi sonradan gelince ya da kelimeler tek tek sarılınca boy yeniden oynamasın
    yaz('font-size', `${Math.max(az - 1, 12)}px`);
    return !sigmiyor(e);
  };
  if (e.tagName === 'H1') {
    if (dene(20)) return;
    yaz('letter-spacing', '-0.022em');
    dene(16);
    return;
  }
  if (dene(15)) return;
  // Dar kart: başlık alanı kartın iç boşluğuna doğru açılır, punto en az 13 olur
  yaz('letter-spacing', '-0.022em');
  const bosluk = e.parentElement ? parseFloat(getComputedStyle(e.parentElement).paddingLeft) : 0;
  if (bosluk >= 18) yaz('margin-inline', `-${Math.min(20, bosluk - 8)}px`);
  dene(13);
};

const son = new WeakMap();
// Yalnız yeni gelen ya da metni, kutu genişliği değişen başlık ölçülür
const gerek = (e) => {
  const k = e.textContent.length + '|' + (e.parentElement ? e.parentElement.clientWidth : 0);
  if (son.get(e) === k) return false;
  son.set(e, k);
  return true;
};
const goz = new ResizeObserver((l) => l.forEach(({ target }) => { if (gerek(target)) sigdir(target); }));
const sig = (hepsi) => document.querySelectorAll(SECICI).forEach((e) => {
  const yeni = !son.has(e);
  // Yeniden denetimde yalnız artık sığmayan küçültülür; sığan başlığın boyu gözün önünde değişmez
  if (gerek(e) || (hepsi && e.offsetWidth >= 40 && sigmiyor(e))) sigdir(e);
  if (yeni) goz.observe(e);
});
window.__sig = sig;
const dongu = () => { sig(); if (document.readyState === 'loading') requestAnimationFrame(dongu); };
requestAnimationFrame(dongu);
// Yazı tipi sonradan gelince satır sayısı değişebilir
const bitince = () => { sig(); document.fonts.ready.then(() => sig(true)); };
addEventListener('DOMContentLoaded', bitince);
document.addEventListener('astro:after-swap', bitince);
document.fonts.addEventListener('loadingdone', () => sig(true));
})();
