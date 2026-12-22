// Tutar yazımı: sayı ile birimi kopmayan boşlukla bağlar, yazı boyutu için karakter sayısını
// (--n) öğeye verir. Metin tek seferde yazılır; görünen ve kopyalanan değer her karede aynıdır.
export function tutar(el: HTMLElement | null, metin: string) {
  if (!el) return;
  const m = metin.replace(/ /g, '\u00a0');
  if (el.textContent !== m) el.textContent = m;
  el.style.setProperty('--n', String(Math.max(m.length, 4)));
}
