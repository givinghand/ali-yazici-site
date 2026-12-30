// Okuma sayfalarının sırası: sık sorulan sorular en sonda durur (ardından yalnız kapanış kartı gelir),
// not kartları ("saha notu", "kısa örnek") da mümkün oldukça aralarında metin olacak biçimde dağıtılır.

const BOS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const ETIKET = /<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>|<(\/?)([a-zA-Z][\w:-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g;

// HTML'i en üst düzeydeki öğelerine böler; aradaki metin ve boşluk bir sonraki öğeyle birlikte gider
function parcala(html: string) {
  const out: string[] = [];
  let derin = 0, bas = 0;
  for (const m of html.matchAll(ETIKET)) {
    const [t, ham, kapa, ad, oz] = m;
    if (!ad && !ham) continue;
    const son = m.index! + t.length;
    if (!ham) {
      if (kapa) derin--;
      else if (!BOS.has(ad.toLowerCase()) && !oz.endsWith('/')) { derin++; continue; }
    }
    if (derin === 0) { out.push(html.slice(bas, son)); bas = son; }
  }
  if (bas < html.length) out.push(html.slice(bas));
  return out;
}

const not = (p: string) => /^\s*<aside\b[^>]*class="(not |anlati)/.test(p);
// Notun hemen ardına konabileceği metin blokları (başlığın ardına not konmaz, başlık metninden ayrılmaz)
const metin = (p: string) => /^\s*<(p|ul|ol|div|figure|table|blockquote|pre)\b/.test(p) && !/[:：]\s*<\/p>\s*$/.test(p);

// Yan yana gelen iki nottan ikincisi ilk uygun metin bloğunun arkasına kayar
export function seyrelt(html: string) {
  const out: string[] = [], bekleyen: string[] = [];
  const p = parcala(html);
  p.forEach((x, i) => {
    if (not(x)) {
      if (out.length && not(out[out.length - 1])) bekleyen.push(x); else out.push(x);
      return;
    }
    out.push(x);
    if (bekleyen.length && metin(x) && !(p[i + 1] && not(p[i + 1]))) out.push(bekleyen.shift()!);
  });
  // Sona kalanlar geriye doğru boş bulunan ilk aralığa girer; yer yoksa sonda kalır
  for (const n of bekleyen) {
    let i = out.length - 1;
    while (i > 0 && !(metin(out[i - 1]) && !not(out[i]))) i--;
    if (i > 0) out.splice(i, 0, n); else out.push(n);
  }
  return out.join('');
}

const SSS = /<h2[^>]*>\s*(Sık sorulan sorular|Frequently asked questions|Häufige Fragen|Questions fréquentes|Preguntas frecuentes|أسئلة شائعة|Частые вопросы)\s*<\/h2>/;

// Yazı gövdesi: sorulardan sonra yazılmış her şey (indirme bağlantısı, kaynaklar, uyarı, görsel) soruların
// üstüne alınır; ardından notlar aralanır
export function yaziSirasi(html: string) {
  const p = parcala(html);
  const i = p.findIndex((x) => SSS.test(x));
  if (i < 0) return seyrelt(html);
  let son = i + 1;
  while (son < p.length && !/class="ac-grup sss"/.test(p[son])) son++;
  if (son === p.length) return seyrelt(html);
  return seyrelt([...p.slice(0, i), ...p.slice(son + 1)].join('')) + p.slice(i, son + 1).join('');
}

// İçindekiler de aynı sırayı izler
export const sorularSonda = <T extends { text: string }>(basliklar: T[]) => {
  const sss = (h: T) => SSS.test(`<h2>${h.text}</h2>`);
  return [...basliklar.filter((h) => !sss(h)), ...basliklar.filter(sss)];
};
