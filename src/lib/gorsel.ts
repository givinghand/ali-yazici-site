// Karşılaştırma çizimleri: çubuk, ölçek ve bağ satırları (proje sayfalarındaki örnek işler ve yazılar).
// Çizim HTML ve CSS'tir; değerler metin olarak durur, büyütülebilir ve okunabilir. Stil: styles/gorsel.css.
export type S = [string, string]; // [Türkçe, İngilizce]
export type Parca = { v: number; t?: 'a' | 'b' | 'c' | 'g' }; // a: esas, b: karşı, c: eklenen, g: gri
export type Satir = { ad: S; p: Parca[]; txt: S; not?: S };
export type Gorsel = {
  baslik: S;
  satir?: S[]; // üstte tek satırlık değerler
  olcek?: { son: number; birim: string; im: { v: number; ad: S; t: 'a' | 'b' | 'g' }[] };
  cubuk?: { ad?: S; son: number; sat: Satir[]; cizgi?: { v: number; ad: S } }[];
  bag?: { a: S; b: S; ad: S };
  adim?: { ad: S; txt: S }[]; // numaralı yol
  fark?: S;
  not?: S;
};
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

// Arapça sayfada Latin birimli değerler (1,200 m³) soldan sağa yazılır
const ltr = (s: string) => /[\u0600-\u06ff]/.test(s) || !/\d/.test(s) ? s : `<bdi dir="ltr">${s}</bdi>`;

export function gorselHtml(g: Gorsel, y: (s: S) => string) {
  const t = (s: S) => esc(y(s));
  const o: string[] = [`<p class="gr-h">${t(g.baslik)}</p>`];
  if (g.satir) o.push(`<p class="gr-u">${g.satir.map((x) => `<b>${t(x)}</b>`).join('<span aria-hidden="true"> / </span>')}</p>`);
  if (g.olcek) {
    const { son, im, birim } = g.olcek;
    o.push(`<ol class="gr-o">${[...im].sort((a, b) => a.v - b.v).map((m, i) => `<li class="${m.t}" style="--v:${(m.v / son) * 100}%;--i:${i}"><b>${ltr(`${m.v} ${birim}`)}</b> <span>${t(m.ad)}</span></li>`).join('')}</ol>`);
  }
  (g.cubuk || []).forEach((c) => {
    o.push(`<div class="gr-c">${c.ad ? `<p class="gr-a">${t(c.ad)}</p>` : ''}<ul${c.cizgi ? ` class="ciz" style="--z:${(c.cizgi.v / c.son) * 100}%"` : ''}>${c.sat.map((r) => `<li><span class="gr-l">${t(r.ad)}</span><span class="gr-t" aria-hidden="true">${r.p.map((p) => `<i class="${p.t || 'a'}" style="width:${((p.v / c.son) * 100).toFixed(2)}%"></i>`).join('')}</span><b class="gr-v">${ltr(t(r.txt))}</b>${r.not ? `<small>${t(r.not)}</small>` : ''}</li>`).join('')}</ul>${c.cizgi ? `<p class="gr-z">${t(c.cizgi.ad)}</p>` : ''}</div>`);
  });
  if (g.adim) o.push(`<ol class="gr-y">${g.adim.map((a) => `<li><b>${t(a.ad)}</b><span>${t(a.txt)}</span></li>`).join('')}</ol>`);
  if (g.bag) o.push(`<p class="gr-b"><b>${t(g.bag.a)}</b><span>${t(g.bag.ad)}</span><b>${t(g.bag.b)}</b></p>`);
  if (g.fark) o.push(`<p class="gr-f">${t(g.fark)}</p>`);
  if (g.not) o.push(`<p class="gr-n">${t(g.not)}</p>`);
  return `<figure class="gr">${o.join('')}</figure>`;
}
