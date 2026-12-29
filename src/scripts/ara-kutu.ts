// Üst menüdeki site araması: küçük pencere, yazdıkça sonuç. Dizin: scripts/arama-dizin.mjs
import { kayit, sade, sozcukler, yerler } from '../lib/ara';
import { bulNiyet } from './bul';

type Bas = [string, string];
type Sayfa = { u: string; t: string; k: number; h: Bas[]; dt: string; dh: string[]; m?: string[]; dm?: string[] };
type Dizin = { s: Sayfa[]; baslik: Promise<void>; metin?: Promise<void> };

const B = import.meta.env.BASE_URL.replace(/\/$/, '');
const onbellek: Record<string, Dizin> = {};
const al = async (ad: string) => { const r = await fetch(`${B}/data/ara/${ad}.json`); if (!r.ok) throw new Error(); return r.json(); };
const duz = (s: string) => kayit(s).duz;
const nefes = () => new Promise<void>((r) => setTimeout(r, 0));

// Önce başlıklar gelir (küçük), metinler arkasından; her ikisi de dil başına bir kez yüklenir
function yukle(dil: string): Dizin {
  if (onbellek[dil]) return onbellek[dil];
  const d = { s: [] } as unknown as Dizin;
  d.baslik = al(dil).then((l: [string, string, number, Bas[]][]) => {
    d.s = l.map(([u, t, k, h]) => ({ u, t, k, h, dt: duz(t), dh: h.map((x) => duz(x[1])) }));
  });
  d.baslik.catch(() => delete onbellek[dil]);
  return (onbellek[dil] = d);
}
function metinYukle(dil: string, d: Dizin) {
  return (d.metin ||= Promise.all([al(`${dil}-metin`), d.baslik]).then(async ([l]: [string[][], void]) => {
    let t = performance.now();
    for (let i = 0; i < d.s.length; i++) {
      d.s[i].m = l[i]; d.s[i].dm = l[i].map(duz);
      if (performance.now() - t > 12) { await nefes(); t = performance.now(); }
    }
  }));
}

const sozcukBasi = (s: string, w: string) => s.startsWith(w) || s.includes(' ' + w) || s.includes('(' + w) || s.includes('-' + w);

type Sonuc = { p: Sayfa; puan: number; bol: number };
function ara(s: Sayfa[], q: string): Sonuc[] {
  const w = sozcukler(q), tam = sade(q.trim()), ham = q.trim().toLocaleLowerCase('tr');
  const ozel = /[çğöşüâî]/.test(ham);
  const out: Sonuc[] = [];
  for (const p of s) {
    let puan = 0, ok = true;
    for (const x of w) {
      if (p.dt.includes(x)) puan += sozcukBasi(p.dt, x) ? 100 : 50;
      else if (p.dh.some((h) => h.includes(x))) puan += 24;
      else if (p.dm?.some((m) => m.includes(x))) puan += 5;
      else { ok = false; break; }
    }
    if (!ok) continue;
    if (p.dt === tam) puan += 300; else if (p.dt.startsWith(tam)) puan += 80; else if (p.dt.includes(tam)) puan += 40;
    // Türkçe harfle yazılan sorguda harfi birebir geçen başlık öne gelir (kür ile kur ayrılır)
    if (ozel && p.t.toLocaleLowerCase('tr').includes(ham)) puan += 60;
    // En iyi bölüm: sorgu sözcüklerini en çok taşıyan; ara başlıkta geçen ağır basar
    let bol = -1, en = 0;
    const n = p.dm?.length || p.dh.length + 1;
    for (let i = 0; i < n; i++) {
      const h = i ? p.dh[i - 1] || '' : '', m = p.dm?.[i] || '';
      let v = 0;
      for (const x of w) v += h.includes(x) ? 3 : m.includes(x) ? 1 : 0;
      if (w.length > 1 && m.includes(tam)) v += 3;
      if (v > en) { en = v; bol = i; }
    }
    out.push({ p, puan: puan + en * 2 - p.t.length / 100, bol });
  }
  return out.sort((a, b) => b.puan - a.puan);
}

const isaretle = (el: HTMLElement, s: string, q: string) => {
  let i = 0;
  for (const [a, z] of yerler(s, q)) {
    const m = document.createElement('mark');
    m.textContent = s.slice(a, z);
    el.append(s.slice(i, a), m);
    i = z;
  }
  el.append(s.slice(i));
};
// Metinde eşleşmenin çevresinden kısa bir alıntı
const alinti = (s: string, q: string) => {
  const y = yerler(s, q)[0];
  if (!y) return s.slice(0, 110);
  let a = Math.max(0, y[0] - 40);
  if (a) a = s.indexOf(' ', a) + 1 || a;
  return (a ? '… ' : '') + s.slice(a, a + 130);
};

export function araKutu(): () => void {
  const dugme = document.querySelector<HTMLButtonElement>('.nav .ara-d'), kutu = document.querySelector<HTMLElement>('.ara-k');
  if (!dugme || !kutu) return () => {};
  const inp = kutu.querySelector('input')!, liste = kutu.querySelector<HTMLElement>('.ara-l')!, durum = kutu.querySelector<HTMLElement>('.ara-n')!;
  const yazi = JSON.parse(kutu.dataset.yazi!) as { tur: string[]; yok: string; bekle: string; hata: string; sayi: string };
  const dil = document.documentElement.lang;
  let secili = 0, sira = 0, hata = false;

  const sec = (i: number) => {
    const a = [...liste.querySelectorAll<HTMLElement>('a')];
    if (!a.length) return inp.removeAttribute('aria-activedescendant');
    secili = (i + a.length) % a.length;
    a.forEach((x, j) => x.setAttribute('aria-selected', String(j === secili)));
    inp.setAttribute('aria-activedescendant', a[secili].id);
    a[secili].scrollIntoView({ block: 'nearest' });
  };

  const ciz = () => {
    const q = inp.value.trim(), d = onbellek[dil];
    liste.textContent = '';
    inp.removeAttribute('aria-activedescendant');
    durum.hidden = true;
    inp.setAttribute('aria-expanded', 'false');
    if (q.length < 2) return;
    const tam = !!d?.s[d.s.length - 1]?.dm;
    const l = d?.s.length ? ara(d.s, q) : [];
    l.slice(0, 20).forEach(({ p, bol }, i) => {
      const a = document.createElement('a');
      const ust = document.createElement('span'), t = document.createElement('b'), tur = document.createElement('small');
      a.id = `ara-s${i}`; a.setAttribute('role', 'option');
      const h = bol > 0 ? p.h[bol - 1] : undefined;
      a.href = B + p.u + (h?.[0] ? '#' + h[0] : '');
      t.dir = 'auto'; isaretle(t, p.t, q); tur.textContent = yazi.tur[p.k];
      ust.append(t, tur); a.append(ust);
      if (h) { const e = document.createElement('em'); e.dir = 'auto'; isaretle(e, h[1], q); a.append(e); }
      const m = p.m?.[Math.max(bol, 0)];
      if (m) { const e = document.createElement('span'); e.dir = 'auto'; isaretle(e, alinti(m, q), q); a.append(e); }
      liste.append(a);
    });
    // Sonuç yoksa boş kalmasın: hesap araçları önerilir (dizinden gelir, her dilde kendi adıyla)
    if (tam && !l.length) d.s.filter((p) => p.k === 3 && p.u.split('/').filter(Boolean).length > (dil === 'tr' ? 1 : 2)).slice(0, 5).forEach((p, i) => {
      const a = document.createElement('a'), ust = document.createElement('span'), t = document.createElement('b'), tur = document.createElement('small');
      a.id = `ara-s${i}`; a.setAttribute('role', 'option'); a.href = B + p.u;
      t.dir = 'auto'; t.textContent = p.t; tur.textContent = yazi.tur[p.k];
      ust.append(t, tur); a.append(ust); liste.append(a);
    });
    liste.scrollTop = 0;
    inp.setAttribute('aria-expanded', String(!!liste.childElementCount));
    const not = hata ? yazi.hata : !tam && !l.length ? yazi.bekle : !l.length ? yazi.yok : l.length > 20 ? yazi.sayi.replace('{0}', String(l.length)) : '';
    durum.textContent = not; durum.hidden = !not;
    sec(0);
  };

  const hazirla = () => {
    const d = yukle(dil), no = ++sira;
    const yenile = () => { if (no === sira && !kutu.hidden) ciz(); };
    hata = false;
    const bozuk = () => { hata = true; d.metin = undefined; yenile(); };
    d.baslik.then(yenile, bozuk);
    metinYukle(dil, d).then(yenile, bozuk);
  };

  const ac = (odakGeri = false) => (o: boolean) => {
    if (o === !kutu.hidden) { if (o) inp.focus(); return; }
    kutu.hidden = !o;
    dugme.setAttribute('aria-expanded', String(o));
    if (o) {
      // Telefon menüsü açıksa önce kapanır
      const n = document.querySelector('.nav');
      if (n?.classList.contains('open')) n.querySelector<HTMLElement>('.menu-btn')!.click();
      hazirla(); ciz(); inp.focus({ preventScroll: true }); inp.select();
    } else if (odakGeri) dugme.focus({ preventScroll: true });
  };
  const goster = ac(), kapat = () => goster(false), kapatOdak = () => ac(true)(false);

  dugme.onclick = () => (kutu.hidden ? goster(true) : kapat());
  // İmleç düğmeye geldiğinde dizin inmeye başlar; pencere açıldığında hazır olur
  const onyukle = () => { yukle(dil).baslik.catch(() => {}); };
  dugme.onpointerenter = onyukle; dugme.onfocus = onyukle;
  inp.oninput = ciz;
  inp.onkeydown = (e) => {
    if (e.isComposing) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sec(secili + (e.key === 'ArrowDown' ? 1 : -1)); }
    else if (e.key === 'Enter') { e.preventDefault(); liste.querySelectorAll<HTMLElement>('a')[secili]?.click(); }
  };
  liste.onpointermove = (e) => {
    const a = (e.target as HTMLElement).closest('a');
    if (a && a.getAttribute('aria-selected') !== 'true') sec([...liste.querySelectorAll('a')].indexOf(a));
  };
  liste.onclick = (e) => {
    const a = (e.target as HTMLElement).closest('a');
    if (!a) return;
    kapat();
    // Gidilen sayfada aranan sözcüğün yeri açılır; aynı sayfadaysa yeniden yüklenmez
    if (!e.ctrlKey && !e.metaKey && !e.shiftKey && bulNiyet(a, inp.value)) e.preventDefault();
  };
  kutu.querySelector<HTMLButtonElement>('.ara-x')!.onclick = kapatOdak;

  const tus = (e: KeyboardEvent) => {
    const t = e.target as HTMLElement;
    if (e.key === 'Escape' && !kutu.hidden) { e.preventDefault(); kapatOdak(); }
    else if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !e.ctrlKey && !e.metaKey && !t.closest('input, textarea, select, [contenteditable]'))) { e.preventDefault(); goster(true); }
  };
  const dis = (e: Event) => { const t = e.target as Node; if (!kutu.hidden && !kutu.contains(t) && !dugme.contains(t)) kapat(); };
  document.addEventListener('keydown', tus);
  document.addEventListener('pointerdown', dis);
  return () => { document.removeEventListener('keydown', tus); document.removeEventListener('pointerdown', dis); };
}
