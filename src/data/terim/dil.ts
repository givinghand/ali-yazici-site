// 66 iş yönetimi teriminin dile göre metni. TR/EN sozluk.ts, terim/{a,b,c}.ts ve puf.ts içindedir; öbür diller terim/<dil>.ts.
import { TERMS, GROUPS, ORNEK } from '../sozluk';
import { DETAY } from './index';
import { PUF } from '../puf';
import { ui, isX, type Lang } from '../../i18n';
// ad, tanım, ne işe yarar, örnek ('' olabilir), ikinci örnek ('' olabilir), uygulamada, sık hata, sorular, püf noktası
export type TerimCeviri = [string, string, string, string, string, string[], string, [string, string][], string];
export type TerimMetni = { id: string; g: string; post?: string; tool?: string; b: string[]; s?: string; ad: string; tan: string; u: string; o: string; o2: string; n: string[]; h: string; f: [string, string][]; puf: string };
const X = Object.fromEntries(Object.entries(import.meta.glob<{ default: Record<string, TerimCeviri> }>('./{de,fr,es,ar,ru}.ts', { eager: true })).map(([y, m]) => [y.slice(2, 4), m.default]));
const cache = new Map<string, TerimMetni[]>();
export function terimDil(lang: Lang): TerimMetni[] {
  if (cache.has(lang)) return cache.get(lang)!;
  const l = TERMS.map((t): TerimMetni => {
    const dt = DETAY[t.id], ort = { id: t.id, g: t.g, post: t.post, tool: t.tool, b: dt.b, s: dt.s };
    if (isX(lang)) {
      const c = X[lang]?.[t.id];
      if (!c) throw new Error(`Sözlük çevirisi yok: ${lang} ${t.id}`);
      const [ad, tan, u, o, o2, n, h, f, puf] = c;
      return { ...ort, ad, tan, u, o, o2, n, h, f, puf };
    }
    const d = dt[lang], or = ORNEK[t.id]?.[lang], o = or || d.o || '';
    return { ...ort, ad: t[lang][0], tan: t[lang][1], u: d.u, o, o2: or && d.o && d.o !== o ? d.o : '', n: d.n, h: d.h, f: d.f, puf: PUF[t.id][lang === 'tr' ? 0 : 1] };
  });
  cache.set(lang, l);
  return l;
}
export const bolumAd = (id: string, lang: Lang) => { const g = GROUPS.find((x) => x.id === id)!; return lang === 'tr' ? g.tr : ui(lang, g.en); };
