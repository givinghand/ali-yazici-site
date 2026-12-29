// AKY danışmanlık sayfasının kaya yüzeyi (görseller src/assets/aky, stiller styles/aky.css).
// Girişte aynı yüzeyin iki ışık yönü üst üstedir: imleç sağa gittikçe ve sayfa kaydıkça ışık yer değiştirir.
// Konularda kaya duvarı 6 tabakadır; okunan konunun tabakası aydınlanıp metne doğru çıkar.
import { degisken, kaydirinca, simdi } from './kare';

export function kaya(): () => void {
  const kok = document.querySelector<HTMLElement>('[data-kaya]');
  if (!kok) return () => {};
  const isik = kok.querySelector<HTMLElement>('.ak-isik'), konu = [...kok.querySelectorAll('[data-katman]')], tabaka = [...kok.querySelectorAll('.ak-tabaka')];
  const sakin = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let mx = 0.25, etkin = -2;
  const f = () => {
    const orta = innerHeight * 0.6, kay = Math.min(1, scrollY / innerHeight);
    let e = -1; konu.forEach((el, i) => { if (el.getBoundingClientRect().top < orta) e = i; });
    return () => {
      if (!sakin) degisken(isik, 'opacity', Math.min(1, mx * 0.75 + kay * 0.6).toFixed(2));
      if (e !== etkin) { etkin = e; tabaka.forEach((t, i) => t.classList.toggle('on', i === e)); kok.classList.toggle('sec', e >= 0); }
    };
  };
  const mv = (ev: PointerEvent) => { if (ev.pointerType !== 'mouse' || scrollY > innerHeight) return; mx = ev.clientX / innerWidth; degisken(isik, 'opacity', Math.min(1, mx * 0.75 + scrollY / innerHeight * 0.6).toFixed(2)); };
  simdi(f);
  const off = kaydirinca(f);
  if (!sakin) addEventListener('pointermove', mv, { passive: true });
  return () => { off(); removeEventListener('pointermove', mv); };
}
