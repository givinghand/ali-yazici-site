// Değişken içeren cümleler: E`Up to ${n} m²` → { k: 'Up to {0} m²', a: [n] }. Çeviride {0}, {1} … yer tutucudur ve sırası değişebilir.
export type Cumle = { k: string; a: unknown[] };
export const E = (p: TemplateStringsArray, ...a: unknown[]): Cumle => ({ k: p.reduce((t, x, i) => (i ? `${t}{${i - 1}}${x}` : x), ''), a });
// Cümle içindeki sayı: İngilizce yazımıyla taşınır, çeviride sayfa dilinin biçimini alır
export class Sayi { s: string; constructor(s: string) { this.s = s; } toString() { return this.s; } }
const cumleMi = (x: unknown): x is Cumle => !!x && typeof x === 'object' && 'k' in x && 'a' in x;
const doldur = (t: string, a: unknown[]) => t.replace(/\{(\d+)\}/g, (_, i) => { const x = a[Number(i)]; return cumleMi(x) ? duz(x) : String(x ?? ''); });
export const duz = (en: string | Cumle): string => (typeof en === 'string' ? en : doldur(en.k, en.a));
const SAYI = /\d[\d,]*(?:\.\d+)?/g;
// Önce cümlenin kendisi, yoksa sayıları {0}, {1} … ile değiştirilmiş hâli aranır. bicim: İngilizce yazılmış sayıyı sayfa diline çevirir.
const nokta = (s: string) => s.replace(/(г|тыс|млн)\.\./g, '$1.');
export function cevir(en: string | Cumle, bak: (k: string) => string | undefined, bicim: (s: string) => string, eksik: (k: string) => void): string {
  if (typeof en === 'string') {
    if (!en) return en;
    if (!/[A-Za-z]/.test(en)) { const m = en.match(/^([+−-]?)(\d[\d,]*(?:\.\d+)?)(%?)$/); return m ? m[1] + (m[3] ? doldur(bak('{0}%') ?? '{0}%', [bicim(m[2])]) : bicim(m[2])) : en; }
    const v = bak(en); if (v !== undefined) return v;
    const a: string[] = [], k = en.replace(SAYI, (s) => `{${a.push(bicim(s)) - 1}}`);
    if (a.length) { const w = bak(k); if (w !== undefined) return nokta(doldur(w, a)); }
    eksik(en); return en;
  }
  const v = bak(en.k); if (v === undefined) eksik(en.k);
  return nokta(doldur(v ?? en.k, en.a.map((x) => (x instanceof Sayi ? bicim(x.s) : cumleMi(x) ? cevir(x, bak, bicim, eksik) : typeof x === 'string' && /[A-Za-z]{2}/.test(x) ? cevir(x, bak, bicim, () => {}) : x))));
}
// '1,234.5' → sayfa dilinin yazımı
export const sayiBicim = (yerel: string) => (s: string) => { const d = s.split('.')[1]?.length || 0, n = Number(s.replace(/,/g, '')); return s.includes(',') || d ? n.toLocaleString(yerel, { minimumFractionDigits: d, maximumFractionDigits: d }) : s; };
