// İçindekiler etiketleri en çok 2 kelimedir; başlığın kendisi değişmez (aramada o görünür).
// Uzun başlığın kısası src/data/kisa/<dil>.json içindedir; yoksa derleme durur.
import tr from '../data/kisa/tr.json';
import en from '../data/kisa/en.json';
import de from '../data/kisa/de.json';
import fr from '../data/kisa/fr.json';
import es from '../data/kisa/es.json';
import ar from '../data/kisa/ar.json';
import ru from '../data/kisa/ru.json';
import type { Lang } from '../i18n';
const SOZ: Record<Lang, Record<string, string>> = { tr, en, de, fr, es, ar, ru };
export function kisaBaslik(baslik: string, lang: Lang) {
  const b = baslik.replace(/\s+/g, ' ').trim().replace(/^\d+\.\s+/, '');
  if (b.split(' ').length <= 2) return b;
  const k = SOZ[lang][b];
  if (!k) throw new Error(`İçindekiler için kısa başlık yok (src/data/kisa/${lang}.json): "${b}"`);
  return k;
}
export const kisaHarita = (basliklar: { depth: number; slug: string; text: string }[], lang: Lang) =>
  JSON.stringify(Object.fromEntries(basliklar.filter((h) => h.depth === 2).map((h) => [h.slug, kisaBaslik(h.text, lang)])));
