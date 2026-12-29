// Saha notları: şantiye püf noktası, sık hata, teknik ofis notu, tasarruf noktası, şantiye notu.
// Metinler src/data/notlar/<dil>.txt içinde satır satır durur: anahtar|tür|metin
// Anahtar sözlükte terim kimliği, yazılarda "y:<adres>"; yazı notları sayfadaki sırasıyla yazılır.
import type { Lang } from '../i18n';

export type NotTur = 'P' | 'H' | 'O' | 'T' | 'S';
const SINIF: Record<NotTur, string> = { P: 'puf', H: 'hata', O: 'ofis', T: 'tasarruf', S: 'saha' };
const AD: Record<NotTur, Record<Lang, string>> = {
  P: { tr: 'Şantiye püf noktası', en: 'Site tip', de: 'Baustellentipp', fr: 'Astuce de chantier', es: 'Truco de obra', ar: 'نصيحة من الموقع', ru: 'Совет с площадки' },
  H: { tr: 'Sık hata', en: 'Common mistake', de: 'Häufiger Fehler', fr: 'Erreur fréquente', es: 'Error frecuente', ar: 'خطأ شائع', ru: 'Частая ошибка' },
  O: { tr: 'Teknik ofis notu', en: 'Office note', de: 'Aus dem Baubüro', fr: 'Note du bureau', es: 'Nota de oficina técnica', ar: 'ملاحظة المكتب الفني', ru: 'Заметка ПТО' },
  T: { tr: 'Tasarruf noktası', en: 'Where to save', de: 'Sparpotenzial', fr: 'Piste d’économie', es: 'Punto de ahorro', ar: 'نقطة توفير', ru: 'Где сэкономить' },
  S: { tr: 'Şantiye notu', en: 'Site note', de: 'Baustellennotiz', fr: 'Note de chantier', es: 'Nota de obra', ar: 'ملاحظة ميدانية', ru: 'Заметка с площадки' },
};

const ham = import.meta.glob<string>('../data/notlar/*.txt', { eager: true, query: '?raw', import: 'default' });
const bellek = new Map<Lang, Map<string, [NotTur, string][]>>();
function notlar(lang: Lang) {
  let m = bellek.get(lang);
  if (m) return m;
  m = new Map();
  for (const satir of (ham[`../data/notlar/${lang}.txt`] || '').split('\n')) {
    if (!satir.trim() || satir.startsWith('#')) continue;
    const [anahtar, tur, ...r] = satir.split('|');
    if (!(tur in SINIF) || !r.join('|').trim()) throw new Error(`saha notu satırı bozuk (${lang}): ${satir}`);
    m.set(anahtar, [...(m.get(anahtar) || []), [tur as NotTur, r.join('|').trim()]]);
  }
  bellek.set(lang, m);
  return m;
}
export const sahaNot = (anahtar: string, lang: Lang) => notlar(lang).get(anahtar) || [];
export const terimNot = (id: string, tur: NotTur, lang: Lang) => sahaNot(id, lang).find(([t]) => t === tur)?.[1];

const kacis = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// İlk cümle büyük başlık olur, gerisi altında açıklama
export function notHtml(tur: NotTur, metin: string, lang: Lang) {
  const m = metin.match(/^(.{12,}?[.!?؟])\s+(?=[\p{Lu}\p{Lo}“"«¿])/u);
  const bas = m ? m[1] : metin, son = m ? metin.slice(m[0].length) : '';
  return `<aside class="not not-${SINIF[tur]}"><p class="not-ad">${AD[tur][lang]}</p><p class="not-bas">${kacis(bas)}</p>${son ? `<p class="not-son">${kacis(son)}</p>` : ''}</aside>`;
}

// Yazı notları bölüm sonlarına aralıklı dağıtılır; iki not hiçbir zaman yan yana gelmez.
export function notlariDagit(html: string, anahtar: string, lang: Lang) {
  const liste = sahaNot(anahtar, lang);
  if (!liste.length) return html;
  // Ekleme yerleri: ikinci ve sonraki h2 başlıklarının önü ile metnin sonu
  const sss = /<h2[^>]*>[^<]*(Sık sorulan sorular|Frequently asked questions|Häufige Fragen|Questions fréquentes|Preguntas frecuentes|أسئلة شائعة|Частые вопросы)/i;
  const govde = html.search(sss), ust = govde < 0 ? html.length : govde;
  const yerler = [...html.slice(0, ust).matchAll(/<h2[\s>]/g)].map((x) => x.index!).filter((i) => i > 0);
  yerler.push(ust);
  // Yeterli başlık yoksa paragraf aralarına da bakılır
  if (yerler.length < liste.length + 1) {
    const ek = [...html.slice(0, ust).matchAll(/<\/p>\s*(?=<p[\s>])/g)].map((x) => x.index! + x[0].length);
    for (const i of ek) if (yerler.every((y) => Math.abs(y - i) > 500)) yerler.push(i);
    yerler.sort((a, b) => a - b);
  }
  const n = Math.min(liste.length, yerler.length);
  const secilen = liste.slice(0, n).map((_, i) => yerler[Math.min(yerler.length - 1, Math.floor(((i + 0.5) * yerler.length) / n))]);
  let out = html;
  for (let i = n - 1; i >= 0; i--) out = out.slice(0, secilen[i]) + notHtml(liste[i][0], liste[i][1], lang) + out.slice(secilen[i]);
  return out;
}
