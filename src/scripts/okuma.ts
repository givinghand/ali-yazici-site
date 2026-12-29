// Yazıların etkileşimli parçaları: açılır sorular ve "sık hata" kartları (lib/govde.ts → acilirlar),
// yazı sonundaki tamamlama kartı ve okunan yazıların işareti. Kayıt yalnız bu tarayıcıda tutulur.
import { m } from './dil';

const AD = 'ay-okunan';
const okunanlar = (): string[] => { try { return JSON.parse(localStorage.getItem(AD) || '[]'); } catch { return []; } };
const yol = (p: string) => p.replace(/\/$/, '');

function gruplar(): () => void {
  const offs: (() => void)[] = [];
  document.querySelectorAll<HTMLElement>('.prose .ac-grup').forEach((g) => {
    const d = [...g.querySelectorAll('details')];
    const kutu = [...g.querySelectorAll<HTMLInputElement>('input')];
    if (kutu.length) { offs.push(isaretKartlari(g, kutu)); return; }
    const bar = document.createElement('div');
    bar.className = 'ac-bar';
    const say = document.createElement('span'), hepsi = document.createElement('button');
    say.setAttribute('role', 'status');
    hepsi.type = 'button';
    bar.append(say, hepsi);
    g.before(bar);
    const gorulen = new Set<HTMLDetailsElement>();
    const yaz = () => {
      d.forEach((x) => { if (x.open) { gorulen.add(x); x.classList.add('gorulen'); } });
      say.textContent = m('{b} karttan {a} tanesi açıldı', '{a} of {b} opened', gorulen.size, d.length);
      hepsi.textContent = d.every((x) => x.open) ? m('Hepsini kapat', 'Close all') : m('Hepsini aç', 'Open all');
      bar.classList.toggle('tam', gorulen.size === d.length);
    };
    const tikla = () => { const ac = !d.every((x) => x.open); d.forEach((x) => { x.open = ac; }); yaz(); };
    hepsi.addEventListener('click', tikla);
    d.forEach((x) => x.addEventListener('toggle', yaz));
    yaz();
    offs.push(() => { d.forEach((x) => x.removeEventListener('toggle', yaz)); bar.remove(); });
  });
  // Baskıda tüm cevaplar açık çıkar
  let kapali: HTMLDetailsElement[] = [];
  const once = () => { kapali = [...document.querySelectorAll<HTMLDetailsElement>('.prose .ac-grup details:not([open])')]; kapali.forEach((x) => { x.open = true; }); };
  const sonra = () => { kapali.forEach((x) => { x.open = false; }); kapali = []; };
  addEventListener('beforeprint', once);
  addEventListener('afterprint', sonra);
  offs.push(() => { removeEventListener('beforeprint', once); removeEventListener('afterprint', sonra); });
  return () => offs.forEach((o) => o());
}

// Açıklaması olmayan "sık hata" listeleri: okur kontrol ettiğini işaretler, işaretler sayfa başına saklanır
function isaretKartlari(g: HTMLElement, kutu: HTMLInputElement[]) {
  const ad = `ay-hata:${location.pathname}`;
  const bar = document.createElement('div');
  bar.className = 'ac-bar';
  const say = document.createElement('span');
  say.setAttribute('role', 'status');
  bar.append(say);
  g.before(bar);
  try { (JSON.parse(localStorage.getItem(ad) || '[]') as number[]).forEach((i) => { if (kutu[i]) kutu[i].checked = true; }); } catch {}
  const yaz = () => {
    const d = kutu.flatMap((k, i) => (k.checked ? [i] : []));
    say.textContent = m('{b} maddeden {a} işaretli', '{a} of {b} checked', d.length, kutu.length);
    bar.classList.toggle('tam', d.length === kutu.length);
    try { if (d.length) localStorage.setItem(ad, JSON.stringify(d)); else localStorage.removeItem(ad); } catch {}
  };
  g.addEventListener('change', yaz);
  yaz();
  return () => { g.removeEventListener('change', yaz); bar.remove(); };
}

function isaretle() {
  const l = new Set(okunanlar());
  if (!l.size) return;
  document.querySelectorAll<HTMLAnchorElement>('main a.kk, main a.post').forEach((a) => a.classList.toggle('okundu', l.has(yol(a.pathname))));
}

function bitis(): () => void {
  const kart = document.querySelector<HTMLElement>('.bitti');
  if (!kart) return () => {};
  const t0 = Date.now();
  let z = 0;
  const io = new IntersectionObserver((es) => {
    if (!es[0].isIntersecting) { clearTimeout(z); return; }
    kart.classList.add('in');
    // Sayfanın sonuna atlayan sayılmaz: yazıda en az 20 saniye kalınmış olmalı
    z = window.setTimeout(() => {
      const l = okunanlar(), p = yol(location.pathname);
      if (!l.includes(p)) { l.push(p); try { localStorage.setItem(AD, JSON.stringify(l)); } catch {} }
      const say = kart.querySelector<HTMLElement>('[data-bitti-say]')!;
      say.textContent = m('Bu cihazda tamamladığınız yazı sayısı: {a}', 'Posts you have completed on this device: {a}', l.length);
      say.classList.add('var');
      isaretle();
    }, Math.max(0, 20000 - (Date.now() - t0)));
  }, { threshold: 0.45 });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) kart.classList.add('bekle');
  io.observe(kart);
  return () => { io.disconnect(); clearTimeout(z); };
}

export function okuma(): () => void {
  isaretle();
  const a = gruplar(), b = bitis();
  return () => { a(); b(); };
}
