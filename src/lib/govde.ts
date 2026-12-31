// Yazı ve makale gövdesinin son hâli (PostPage.astro, PubPage.astro):
// - her tablo kendi kaydırma bölgesine alınır, adı bağlı olduğu başlıktan gelir;
// - ilk sütunu grup adı olan tablolara grup satırı eklenir (dar ekranda görünür, baskıda gizli);
// - <div data-gorsel="ad"> yerine karşılaştırma çizimi konur, kontrol-ac/kapa arasındaki listeler işaretlenebilir olur;
// - SVG şemalar büyütülebilir bağlantıya çevrilir, altına şemadan çıkan karar yazılır.
import fs from 'node:fs';
import { SEMALAR } from '../data/semalar';
import { YAZI_GORSEL, YAZI_SVG } from '../data/yazi-gorsel';
import { gorselHtml, type S } from './gorsel';
import { cizimTerimHtml } from './terim-kisa';
import { arsivHtml, kisaltmaHtml } from './arsiv';
import { tt, type Lang } from '../i18n';

const duz = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const nitelik = (s: string) => s.replace(/&(?!\w+;|#)/g, '&amp;').replace(/"/g, '&quot;');

// Grup sütunu: ilk hücre bir kez yazılmış, altındaki satırlarda boş bırakılmış
function grupla(tablo: string) {
  const satir = [...tablo.matchAll(/<tr[^>]*>[\s\S]*?<\/tr>/g)].map((m) => m[0]).slice(1);
  const ilk = satir.map((r) => duz(r.match(/<td[^>]*>([\s\S]*?)<\/td>/)?.[1] || ''));
  if (satir.length < 4 || !ilk[0] || ilk.filter((x) => !x).length < 3) return tablo;
  const n = (satir[0].match(/<td/g) || []).length;
  let i = 0;
  const out = tablo.replace(/(<tbody>)([\s\S]*?)(<\/tbody>)/, (_, a, ic, b) => a + ic.replace(/<tr[^>]*>[\s\S]*?<\/tr>/g, (r: string) => {
    const g = ilk[i++];
    return g ? `<tr class="grp"><th colspan="${n}" scope="rowgroup">${g}</th></tr>${r}` : r;
  }) + b);
  return out.replace('<table', '<table class="gruplu"');
}

// Tabloda tutar ile para birimi aynı satırda kalır
const tekParca = (h: string) => h.replace(/(\d) (?=€|₺|TL(?![\p{L}]))/gu, '$1\u00a0');

function tablolar(html: string, lang: Lang) {
  let ad = '', fig = 0;
  return html.replace(/<h[2-4][^>]*>[\s\S]*?<\/h[2-4]>|<div class="tbl-cap">[\s\S]*?<\/div>|<\/?figure[^>]*>|<table[\s\S]*?<\/table>/g, (p) => {
    if (p.startsWith('<h') || p.startsWith('<div')) { ad = duz(p); return p; }
    if (p.startsWith('<figure')) { fig++; return p; }
    if (p.startsWith('</figure')) { fig--; return p; }
    if (fig) return p;
    return `<div class="tbx" data-ad="${nitelik(`${tt(lang)('Tablo', 'Table')}: ${ad.replace(/^(Tablo|Table|Tabelle|Tableau|Tabla|الجدول|Таблица)\s*/, '')}`)}">${tekParca(grupla(p))}</div>`;
  });
}

function semalar(html: string, lang: Lang) {
  return html.replace(/<p>\s*<img ([^>]*src="([^"]+\.svg)"[^>]*)>\s*<\/p>/g, (p, _a, src: string) => {
    const alt = p.match(/alt="([^"]*)"/)?.[1] || '';
    const boy = fs.readFileSync(`public${src}`, 'utf8').slice(0, 400).match(/viewBox="0 0 (\d+) (\d+)"/);
    if (!boy) return p;
    const anahtar = src.split('/').pop()!.replace(/-[a-z]{2}\.svg$/, ''), k = SEMALAR[anahtar], karar = k && tt(lang)(k[0], k[1]);
    const s = src.match(/^\/sozluk\/(?:[a-z]{2}\/)?([\w-]+)\.svg$/)?.[1] ?? src.match(/^\/yazilar\/((?:saha|taseron)\/[\w-]+)-[a-z]{2}\.svg$/)?.[1];
    return `<figure class="sema"><a class="sema-a" href="${src}" data-buyut data-w="${boy[1]}" data-h="${boy[2]}" aria-haspopup="dialog"><img src="${src}" width="${boy[1]}" height="${boy[2]}" alt="${alt}" loading="lazy" decoding="async"><span class="byt-et">${tt(lang)('Büyüt', 'Enlarge')}</span></a>${karar ? `<figcaption>${karar}</figcaption>` : ''}${s ? cizimTerimHtml(s, lang) : ''}</figure>`;
  });
}

function gorseller(html: string, lang: Lang) {
  const t = (s: S) => tt(lang)(s[0], s[1]);
  const im = (ad: string) => `<div data-gorsel="${ad}"></div>`;
  return html
    .replace(new RegExp(`${im('kontrol-ac')}([\\s\\S]*?)${im('kontrol-kapa')}`), (_, ic: string) => `<div data-kl-bar></div>${ic.replace(/<ul>/g, '<ul class="kl">').replace(/<li>([\s\S]*?)<\/li>/g, `<li><label><input type="checkbox"><span>$1</span></label><span class="kl-ony" aria-hidden="true">${tt(lang)('Evet ☐ Hayır ☐ Paraf', 'Yes ☐ No ☐ Initials')}</span></li>`)}`)
    // <div data-foto="dosya" data-alt="açıklama"></div>: 820×613 fotoğraf, altında açıklaması
    .replace(/<div data-foto="([\w-]+)" data-alt="([^"]+)"><\/div>/g, (_, f: string, alt: string) => `<figure class="pimg pfoto" data-noix><div class="pimg-f"><img src="/gorseller/yazilar/${f}.webp" alt="${alt}" width="820" height="613" loading="lazy" decoding="async"></div><figcaption>${alt}</figcaption></figure>`)
    // <div data-sema="ad"></div>: src/data/cizim-alt içindeki dilsiz SVG çizimi (numaraların karşılığı yazıda)
    .replace(/<div data-sema="([\w-]+)"><\/div>/g, (_, ad: string) => `<figure class="sema sema-no" data-noix>${fs.readFileSync(`src/data/sema/${ad}.svg`, 'utf8')}</figure>`)
    .replace(/<div data-arsiv><\/div>/g, () => arsivHtml(lang))
    .replace(/<div data-kisaltma><\/div>/g, () => kisaltmaHtml(lang))
    .replace(/<div data-gorsel="([\w-]+)"><\/div>/g, (_, ad: string) => {
      if (YAZI_SVG[ad]) return YAZI_SVG[ad](t, lang);
      if (YAZI_GORSEL[ad]) return gorselHtml(YAZI_GORSEL[ad], t);
      throw new Error(`yazı görseli yok: ${ad}`);
    });
}

// Yazılardaki "Sık sorulan sorular" açılır soru olur, "Sık yapılan hatalar" maddeleri dokununca açılan kart olur.
// Metin Markdown'daki gibi kalır; yalnız sarmalayıcı eklenir.
const SSS = /^(Sık sorulan sorular|Frequently asked questions|Häufige Fragen|Questions fréquentes|Preguntas frecuentes|أسئلة شائعة|Частые вопросы)$/;
const HATA = /^(Sık yapılan hatalar|Common mistakes|Häufige Fehler|Erreurs courantes|Errores habituales|أخطاء شائعة|Частые ошибки)$/;

// Soru: kalın paragraf başı, soru işaretiyle biter (içinde sözlük bağlantısı olabilir)
const SORU = /^<p><strong>((?:(?!<\/strong>)[\s\S])*?[?？؟])<\/strong>\s*([\s\S]*?)<\/p>([\s\S]*)$/;
function sorular(ic: string) {
  const parca = ic.split(/(?=<p><strong>)/);
  let out = parca.shift()!, liste = '';
  const kapat = () => (liste ? `<div class="ac-grup sss">${liste}</div>` : '');
  for (let i = 0; i < parca.length; i++) {
    const x = parca[i].match(SORU);
    if (!x) return out + kapat() + parca.slice(i).join('');
    let [, soru, cevap, kalan] = x;
    const sonraki = SORU.test(parca[i + 1] || '');
    // Sorudan sonraki paragraflar, ardından yeni soru geliyorsa aynı cevaba aittir; son sorudan sonrakiler açıkta kalır
    let ek = '';
    if (sonraki) { ek = kalan; kalan = ''; }
    liste += `<details><summary>${soru}</summary><div>${cevap.trim() ? `<p>${cevap}</p>` : ''}${ek}</div></details>`;
    if (!sonraki) return out + kapat() + kalan + parca.slice(i + 1).join('');
  }
  return out + kapat();
}
// Her maddenin açıklaması varsa açılır kart, yoksa "kontrol ettim" diye işaretlenen kart
function hatalar(ic: string) {
  return ic.replace(/<(ol|ul)>([\s\S]*?)<\/\1>/, (liste, _t: string, li: string) => {
    const m = [...li.matchAll(/<li>\s*(?:<p>)?([\s\S]*?)(?:<\/p>)?\s*<\/li>/g)].map((x) => x[1].trim());
    if (!m.length || m.length !== (li.match(/<li[\s>]/g) || []).length || /<(ul|ol|li)[\s>]/.test(m.join())) return liste;
    const ayir = m.map((t) => t.match(/^<strong>([\s\S]*?)<\/strong>\s*([\s\S]+)$/) || t.match(/^([^<]{12,}?[.!?؟])\s+([\s\S]+)$/));
    if (ayir.every(Boolean)) return `<ol class="ac-grup hatalar">${ayir.map((x) => `<li><details><summary><strong>${x![1]}</strong></summary> <div>${x![2]}</div></details></li>`).join('')}</ol>`;
    return `<ol class="ac-grup hatalar isaretli">${m.map((t) => `<li><label><input type="checkbox"><span>${t}</span></label></li>`).join('')}</ol>`;
  });
}
export const acilirlar = (html: string) => html.replace(/(<h2[^>]*>([^<]*)<\/h2>)([\s\S]*?)(?=<h2[\s>]|$)/g, (p, h2: string, ad: string, ic: string) =>
  SSS.test(ad.trim()) ? h2 + sorular(ic) : HATA.test(ad.trim()) ? h2 + hatalar(ic) : p);

export const govde = (html: string, lang: Lang) => semalar(tablolar(gorseller(html, lang), lang), lang);
