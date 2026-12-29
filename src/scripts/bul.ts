// Aramadan açılan sayfada aranan sözcüğün geçtiği yere gider ve orayı işaretler.
// Üst menü araması (ara-kutu.ts) ile yazı, sözlük ve yayın listelerindeki arama kutuları kullanır.
import { kayit, sozcukler, yerler } from '../lib/ara';

const KEY = 'ay-bul';
// İçeriğin kendisi olmayan yerler: menüler, içindekiler, ilgili sayfa listeleri, düğmeler, sayfa başlığı
const ATLA = 'nav, h1, svg, button, select, script, style, footer, .sr, .listen, .ptoc, .related, .bt-kapi, .bitti, .dt-s, .ph-foot, [hidden]';
const BLOK = 'p, li, h2, h3, h4, td, th, dt, dd, summary, caption, figcaption, blockquote';
const yol = (p: string) => p.replace(/\/$/, '');

// Bağlantıya gidilmeden önce çağrılır. Bağlantı açık sayfayı gösteriyorsa hemen uygular ve true döner.
export function bulNiyet(a: HTMLAnchorElement, q: string): boolean {
  if (q.trim().length < 2 || a.origin !== location.origin) return false;
  const bolum = decodeURIComponent(a.hash.slice(1));
  if (yol(a.pathname) === yol(location.pathname)) { setTimeout(() => git(q, bolum)); return true; }
  try { sessionStorage.setItem(KEY, JSON.stringify({ yol: yol(a.pathname), q, bolum, t: Date.now() })); } catch {}
  return false;
}

// Liste sayfalarında arama doluyken bir sonuca tıklanırsa sorgu gidilen sayfaya taşınır
document.addEventListener('click', (e) => {
  if (e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const a = (e.target as HTMLElement).closest?.<HTMLAnchorElement>('main a[href]');
  const q = a && document.querySelector<HTMLInputElement>('main input[data-search]')?.value;
  if (a && q && yol(a.pathname) !== yol(location.pathname)) bulNiyet(a, q);
}, true);

let birak = () => {};

export function bulUygula(): () => void {
  try {
    const o = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    sessionStorage.removeItem(KEY);
    if (o && o.yol === yol(location.pathname) && Date.now() - o.t < 30000) git(o.q, o.bolum);
  } catch {}
  return () => birak();
}

function git(q: string, bolum: string) {
  birak();
  const kok = document.getElementById('main'), w = sozcukler(q), tam = kayit(q.trim()).duz;
  if (!kok || !w.length) return;
  kok.querySelectorAll('mark.bul').forEach((m) => { const p = m.parentNode!; m.replaceWith(...m.childNodes); p.normalize(); });
  // Metin, içinde durduğu paragraf, madde ya da hücreye göre toplanır
  const gez = document.createTreeWalker(kok, NodeFilter.SHOW_TEXT), bloklar = new Map<Element, Text[]>();
  while (gez.nextNode()) {
    const t = gez.currentNode as Text, ust = t.parentElement!;
    if (!t.data.trim() || ust.closest(ATLA)) continue;
    const b = ust.closest(BLOK) || ust;
    bloklar.get(b)?.push(t) || bloklar.set(b, [t]);
  }
  // Menü sonucunda gösterilen bölüm (ara başlık ile sonraki ara başlık arası) önceliklidir
  const bas = bolum ? document.getElementById(bolum) : null;
  const son = bas && [...kok.querySelectorAll('h2, h3')].find((h) => h !== bas && bas.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING);
  const bolumde = (b: Element) => !!bas && (b === bas || !!(bas.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING)) && !(son && (b === son || son.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING));
  const adaylar = [...bloklar].map(([b, ts], i) => {
    const d = kayit(ts.map((t) => t.data).join('')).duz, say = w.filter((x) => d.includes(x)).length;
    return { b, ts, i, puan: say && say * 10 + (d.includes(tam) ? 100 : 0) + (bolumde(b) ? 50 : 0) + (b.closest('.prose, .dt-m') ? 1 : 0) };
  }).filter((x) => x.puan).sort((a, b) => b.puan - a.puan || a.i - b.i);

  for (const { b, ts } of adaylar) {
    // Kapalı açılır kutunun içindeyse açılır
    for (let d = b.closest('details'); d; d = d.parentElement!.closest('details')) d.open = true;
    if (!b.getClientRects().length) continue;
    const isaretler: HTMLElement[] = [];
    for (const t of ts) {
      const y = yerler(t.data, q);
      if (!y.length) continue;
      const f = document.createDocumentFragment();
      let s = 0;
      for (const [a, z] of y) {
        const m = document.createElement('mark');
        m.className = 'bul'; m.textContent = t.data.slice(a, z);
        f.append(t.data.slice(s, a), m); s = z; isaretler.push(m);
      }
      f.append(t.data.slice(s));
      t.replaceWith(f);
    }
    if (!isaretler.length) continue;
    ortala(isaretler[0]);
    b.classList.add('bul-blok');
    return;
  }
}

// Sözcüğü ekranın üst üçte birine getirir. Üstteki görseller sonradan yüklenip yer değiştirirse
// okur dokunmadığı sürece konum düzeltilir.
function ortala(el: HTMLElement) {
  const kaydir = () => {
    el.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
    scrollTo({ top: scrollY + el.getBoundingClientRect().top - innerHeight * 0.34, behavior: 'instant' });
  };
  const olaylar = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
  const sayac = [60, 350, 900].map((ms) => window.setTimeout(kaydir, ms));
  const dur = () => { sayac.forEach(clearTimeout); olaylar.forEach((o) => removeEventListener(o, dur)); };
  olaylar.forEach((o) => addEventListener(o, dur, { passive: true }));
  birak = dur;
  kaydir();
}
