// Tutar yazımı: sayı ile birimi kopmayan boşlukla bağlar, yazı boyutu için karakter sayısını
// (--n) öğeye verir. Metin tek seferde yazılır; görünen ve kopyalanan değer her karede aynıdır.
export function tutar(el: HTMLElement | null, metin: string) {
  if (!el) return;
  const m = metin.replace(/ /g, '\u00a0');
  if (el.textContent !== m) {
    el.textContent = m;
    // Yalnız ziyaretçi bir şey değiştirdikten sonra oynar; sayfa açılışında ve hareket azaltılmışsa durağan
    if (navigator.userActivation?.hasBeenActive && !matchMedia('(prefers-reduced-motion: reduce)').matches)
      el.animate?.([{ filter: 'brightness(1.6)', opacity: 0.45 }, { filter: 'none', opacity: 1 }], { duration: 320, easing: 'ease-out' });
  }
  el.style.setProperty('--n', String(Math.max(m.length, 4)));
}
