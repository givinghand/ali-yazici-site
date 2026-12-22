// İşaretlenebilir kontrol listeleri (.kl): işaretler bu tarayıcıda sayfa başına saklanır, "Temizle" ile silinir.
export function kontrol(): () => void {
  const kutu = [...document.querySelectorAll<HTMLInputElement>('.kl input')], bar = document.querySelector<HTMLElement>('[data-kl-bar]');
  if (!kutu.length || !bar) return () => {};
  const en = document.documentElement.lang !== 'tr', ad = 'ay-kl:' + location.pathname;
  const say = document.createElement('span'), sil = document.createElement('button');
  say.setAttribute('role', 'status');
  sil.type = 'button';
  sil.textContent = en ? 'Clear' : 'Temizle';
  bar.replaceChildren(say, sil);
  try { const d: number[] = JSON.parse(localStorage.getItem(ad) || '[]'); d.forEach((i) => { if (kutu[i]) kutu[i].checked = true; }); } catch { /* saklama kapalı */ }
  const yaz = () => {
    const d = kutu.flatMap((k, i) => (k.checked ? [i] : []));
    say.textContent = en ? `${d.length} of ${kutu.length} checked` : `${kutu.length} maddeden ${d.length} işaretli`;
    sil.disabled = !d.length;
    try { if (d.length) localStorage.setItem(ad, JSON.stringify(d)); else localStorage.removeItem(ad); } catch { /* saklama kapalı */ }
  };
  const temiz = () => { kutu.forEach((k) => { k.checked = false; }); yaz(); kutu[0].focus({ preventScroll: true }); };
  kutu.forEach((k) => k.addEventListener('change', yaz));
  sil.addEventListener('click', temiz);
  yaz();
  return () => { kutu.forEach((k) => k.removeEventListener('change', yaz)); sil.removeEventListener('click', temiz); };
}
