// Kısa sözlük maddeleri ve çizim altındaki terim listesi. Veri: scripts/sozluk/kisa/*.txt → src/data/terim-kisa.json
import VERI from '../data/terim-kisa.json' with { type: 'json' };
import { terimDil } from '../data/terim/dil';
import { genelDil } from '../data/genel/dil';
import { href, type Lang } from '../i18n';

export type Kisa = { id: string; konu: string[]; en: string; ciz: string; dil: Record<Lang, [string, string, string]> };
export const KISA = VERI.terimler as unknown as Kisa[];
const KIMLIK = new Map(KISA.map((t) => [t.id, t]));
const CIZIM = VERI.cizim as Record<string, string[]>;
export const kisa = (id: string) => KIMLIK.get(id);
export const kisaDil = (lang: Lang) => KISA.map((t) => ({ id: t.id, ad: t.dil[lang][0], tan: t.dil[lang][1], saha: t.dil[lang][2] }));

export const KISA_YAZI = {
  liste: { tr: 'Çizimde geçen terimler', en: 'Terms in this drawing', de: 'Begriffe in dieser Zeichnung', fr: 'Termes de ce dessin', es: 'Términos del dibujo', ar: 'مصطلحات في هذا الرسم', ru: 'Термины на чертеже' },
  sahada: { tr: 'Sahada', en: 'On site', de: 'Auf der Baustelle', fr: 'Sur le chantier', es: 'En obra', ar: 'في الموقع', ru: 'На площадке' },
  gectigi: { tr: 'Terimin geçtiği çizimler', en: 'Drawings that show this term', de: 'Zeichnungen mit diesem Begriff', fr: 'Dessins montrant ce terme', es: 'Dibujos con este término', ar: 'الرسوم التي يظهر فيها المصطلح', ru: 'Чертежи с этим термином' },
} satisfies Record<string, Record<Lang, string>>;

const ADLAR = new Map<Lang, Map<string, string>>();
export const terimAdlari = (lang: Lang) => {
  let m = ADLAR.get(lang);
  if (!m) ADLAR.set(lang, m = new Map([...terimDil(lang), ...genelDil(lang), ...kisaDil(lang)].map((t) => [t.id, t.ad])));
  return m;
};
const kacir = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
// Çizimin kendi terimi ve çizimde geçen terimler. anahtar: sözlük çizimi kimliği ya da "saha/ad", "taseron/ad"
export const cizimTerimleri = (anahtar: string) => [...new Set([anahtar, ...(CIZIM[anahtar] || [])])];
export const gectigiCizimler = (id: string) => Object.keys(CIZIM).filter((c) => !c.includes('/') && c !== id && CIZIM[c].includes(id));
export function cizimTerimHtml(anahtar: string, lang: Lang, haric?: string) {
  const ad = terimAdlari(lang), l = cizimTerimleri(anahtar).filter((x) => x !== haric && ad.has(x));
  if (!l.length) return '';
  return `<div class="czt"><p class="czt-bas">${KISA_YAZI.liste[lang]}</p><ul>${l.map((x) => `<li><a href="${href(`/sozluk/${x}`, lang)}">${kacir(ad.get(x)!.replace(/ \([^)]*\)$/, ''))}</a></li>`).join('')}</ul></div>`;
}
