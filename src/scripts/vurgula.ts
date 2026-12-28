import { yerler } from '../lib/ara';

// Eşleşen sözcükleri <mark> ile gösterir; sorgu değişince eski işaretler sökülür
export function vurgula(el: HTMLElement, q: string) {
  el.querySelectorAll('mark').forEach((m) => { const p = m.parentNode!; m.replaceWith(...m.childNodes); p.normalize(); });
  if (!q) return;
  const gez = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), ds: Text[] = [];
  while (gez.nextNode()) if (!(gez.currentNode.parentElement as Element).closest('svg, .sr')) ds.push(gez.currentNode as Text);
  ds.forEach((d) => {
    const t = d.data, y = yerler(t, q);
    if (!y.length) return;
    const f = document.createDocumentFragment();
    let son = 0;
    y.forEach(([a, b]) => { const m = document.createElement('mark'); m.textContent = t.slice(a, b); f.append(t.slice(son, a), m); son = b; });
    f.append(t.slice(son));
    d.replaceWith(f);
  });
}
