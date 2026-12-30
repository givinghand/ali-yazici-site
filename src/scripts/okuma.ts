// Yazıların etkileşimli parçaları: açılır sorular ve "sık hata" kartları (lib/govde.ts → acilirlar),
// yazı sonundaki tamamlama kartı ve okunan yazıların işareti. Kayıt yalnız bu tarayıcıda tutulur.
import { m } from './dil';
import { kapi } from './kapi';
import { kutla } from './kutlama';

const AD = 'ay-okunan';
const SABLON = 'ay-okunan-sablon';
const TERIM = 'ay-okunan-terim';
const okunanlar = (ad = AD): string[] => { try { return JSON.parse(localStorage.getItem(ad) || '[]'); } catch { return []; } };
const yol = (p: string) => p.replace(/\/$/, '');

function gruplar(): () => void {
  const offs: (() => void)[] = [];
  document.querySelectorAll<HTMLElement>('main .ac-grup').forEach((g) => {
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
      say.textContent = g.classList.contains('sss') ? m('{b} sorudan {a} tanesi açıldı', '{a} of {b} questions opened', gorulen.size, d.length) : m('{b} karttan {a} tanesi açıldı', '{a} of {b} opened', gorulen.size, d.length);
      bar.style.setProperty('--o', String(gorulen.size / d.length));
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
  const once = () => { kapali = [...document.querySelectorAll<HTMLDetailsElement>('main .ac-grup details:not([open])')]; kapali.forEach((x) => { x.open = true; }); };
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
    bar.style.setProperty('--o', String(d.length / kutu.length));
    try { if (d.length) localStorage.setItem(ad, JSON.stringify(d)); else localStorage.removeItem(ad); } catch {}
  };
  g.addEventListener('change', yaz);
  yaz();
  return () => { g.removeEventListener('change', yaz); bar.remove(); };
}

function isaretle() {
  const l = new Set([...okunanlar(), ...okunanlar(TERIM)]);
  if (!l.size) return;
  document.querySelectorAll<HTMLAnchorElement>('main a.kk, main a.post').forEach((a) => a.classList.toggle('okundu', l.has(yol(a.pathname))));
}

// Tamamlananların sayacı: büyük rakam, sıradaki eşiğe kadar dolan ölçek. Kart açılınca mevcut durum görünür,
// sayfa tamamlanmış sayılınca bir basamak daha dolar.
const ESIK = [5, 10, 25, 50, 100, 250, 500, 1000];
function sayac(kutu: HTMLElement, tur: string, n: number, artti: boolean) {
  const hedef = ESIK.find((e) => e > n) ?? Math.ceil((n + 1) / 500) * 500;
  const tam = ESIK.includes(n);
  // Eşiğe tam ulaşıldığında ölçek dolu gösterilir
  const son = tam ? n : hedef;
  kutu.querySelector('b span')!.textContent = String(n);
  kutu.querySelector('p')!.textContent = tur === 'sablon' ? m('Bu cihazda incelediğiniz şablon', 'Templates you have viewed on this device') : tur === 'terim' ? m('Bu cihazda tamamladığınız terim', 'Terms you have completed on this device') : m('Bu cihazda tamamladığınız yazı', 'Posts you have completed on this device');
  kutu.querySelector('small')!.textContent = tam ? m('{a} eşiği tamam. Sıradaki: {b}', 'Milestone {a} reached. Next: {b}', n, hedef) : m('{b} eşiğine {a} kaldı', '{a} to go until {b}', hedef - n, hedef);
  const olcek = kutu.querySelector<HTMLElement>('.bt-olcek')!;
  olcek.style.setProperty('--n', String(Math.min(son, 10)));
  olcek.style.setProperty('--o', String(n / son));
  kutu.classList.add('var');
  kutu.classList.toggle('arti', artti);
  kutu.classList.toggle('esik', tam);
}

function bitis(): () => void {
  const kart = document.querySelector<HTMLElement>('.bitti');
  if (!kart) return () => {};
  const t0 = Date.now();
  let z = 0, an = 0;
  const tur = kart.dataset.tur || 'yazi', ad = tur === 'sablon' ? SABLON : tur === 'terim' ? TERIM : AD, p = yol(location.pathname);
  const kutu = kart.querySelector<HTMLElement>('[data-bitti-say]')!;
  // Kart yüksekliği ölçülmeden önce doldurulur
  sayac(kutu, tur, okunanlar(ad).length, false);
  const birak = kapi(kart, () => {
    kart.classList.add('in');
    // Onay işareti çizilip ışınlar yayılırken
    an = window.setTimeout(kutla, 1250);
    // Sayfanın sonuna atlayan sayılmaz: yazıda en az 20 saniye kalınmış olmalı
    z = window.setTimeout(() => {
      const l = okunanlar(ad), yeni = !l.includes(p);
      if (yeni) { l.push(p); try { localStorage.setItem(ad, JSON.stringify(l)); } catch {} }
      sayac(kutu, tur, l.length, yeni);
      isaretle();
    }, Math.max(0, 20000 - (Date.now() - t0)));
  });
  return () => { birak(); clearTimeout(z); clearTimeout(an); };
}

// Sözlük terimine fareyle gelince ya da klavyeyle odaklanınca kısa açıklama; dokunmatikte bağlantı doğrudan açılır
function onizleme(): () => void {
  const linkler = [...document.querySelectorAll<HTMLAnchorElement>('.prose a.trm[data-tt]')];
  if (!linkler.length) return () => {};
  const kutu = document.createElement('div');
  kutu.className = 'trm-on';
  kutu.id = 'trm-on';
  kutu.setAttribute('role', 'tooltip');
  kutu.hidden = true;
  const ad = document.createElement('b'), soz = document.createElement('span');
  kutu.append(ad, soz);
  document.body.append(kutu);
  let z = 0, acik: HTMLAnchorElement | null = null;
  const kapat = () => { clearTimeout(z); acik?.removeAttribute('aria-describedby'); acik = null; kutu.classList.remove('ac'); kutu.hidden = true; };
  const goster = (a: HTMLAnchorElement) => {
    kapat();
    z = window.setTimeout(() => {
      acik = a;
      ad.textContent = a.dataset.ta!;
      soz.textContent = a.dataset.tt!;
      kutu.hidden = false;
      // Satır sonunda bölünen bağlantıda ilk parça esas alınır
      const r = a.getClientRects()[0], g = kutu.offsetWidth, y = kutu.offsetHeight;
      kutu.style.left = `${Math.max(12, Math.min(document.documentElement.clientWidth - g - 12, r.left + r.width / 2 - g / 2))}px`;
      kutu.style.top = `${r.bottom + y + 20 > innerHeight ? r.top - y - 10 : r.bottom + 10}px`;
      a.setAttribute('aria-describedby', kutu.id);
      kutu.classList.add('ac');
    }, 140);
  };
  const gir = (e: Event) => { if ((e as PointerEvent).pointerType === 'mouse') goster(e.currentTarget as HTMLAnchorElement); };
  const odak = (e: Event) => { const a = e.currentTarget as HTMLAnchorElement; if (a.matches(':focus-visible')) goster(a); };
  const tus = (e: KeyboardEvent) => { if (e.key === 'Escape') kapat(); };
  linkler.forEach((a) => { a.addEventListener('pointerenter', gir); a.addEventListener('pointerleave', kapat); a.addEventListener('focus', odak); a.addEventListener('blur', kapat); });
  addEventListener('scroll', kapat, { passive: true });
  addEventListener('keydown', tus);
  return () => { kapat(); kutu.remove(); removeEventListener('scroll', kapat); removeEventListener('keydown', tus); };
}

function okunanSayisi() {
  const el = document.querySelector<HTMLElement>('[data-okunan]');
  if (!el) return;
  const toplam = Number(el.dataset.okunan);
  // Aynı yazı iki dilde okunduysa bir kez sayılır
  const n = Math.min(toplam, new Set(okunanlar().map((p) => p.split('/').pop())).size);
  el.hidden = !n;
  if (n) el.textContent = m('Bu cihazda tamamladığınız yazı sayısı: {a}', 'Posts you have completed on this device: {a}', `${n} / ${toplam}`);
}

export function okuma(): () => void {
  isaretle();
  okunanSayisi();
  const a = gruplar(), b = bitis(), c = onizleme();
  return () => { a(); b(); c(); };
}
