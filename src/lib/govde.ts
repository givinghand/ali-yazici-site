// Yazı ve makale gövdesinin son hâli (PostPage.astro, PubPage.astro):
// - her tablo kendi kaydırma bölgesine alınır, adı bağlı olduğu başlıktan gelir;
// - ilk sütunu grup adı olan tablolara grup satırı eklenir (dar ekranda görünür, baskıda gizli);
// - <div data-gorsel="ad"> yerine karşılaştırma çizimi konur, kontrol-ac/kapa arasındaki listeler işaretlenebilir olur;
// - SVG şemalar büyütülebilir bağlantıya çevrilir, altına şemadan çıkan karar yazılır.
import fs from 'node:fs';
import { SEMALAR } from '../data/semalar';
import { YAZI_GORSEL, YAZI_SVG } from '../data/yazi-gorsel';
import { gorselHtml, type S } from './gorsel';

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

function tablolar(html: string, en: boolean) {
  let ad = '', fig = 0;
  return html.replace(/<h[2-4][^>]*>[\s\S]*?<\/h[2-4]>|<div class="tbl-cap">[\s\S]*?<\/div>|<\/?figure[^>]*>|<table[\s\S]*?<\/table>/g, (p) => {
    if (p.startsWith('<h') || p.startsWith('<div')) { ad = duz(p); return p; }
    if (p.startsWith('<figure')) { fig++; return p; }
    if (p.startsWith('</figure')) { fig--; return p; }
    if (fig) return p;
    return `<div class="tbx" data-ad="${nitelik(`${en ? 'Table' : 'Tablo'}: ${ad.replace(/^(Tablo|Table)\s*/, '')}`)}">${tekParca(grupla(p))}</div>`;
  });
}

function semalar(html: string, en: boolean) {
  return html.replace(/<p>\s*<img ([^>]*src="([^"]+\.svg)"[^>]*)>\s*<\/p>/g, (p, _a, src: string) => {
    const alt = p.match(/alt="([^"]*)"/)?.[1] || '';
    const boy = fs.readFileSync(`public${src}`, 'utf8').slice(0, 400).match(/viewBox="0 0 (\d+) (\d+)"/);
    if (!boy) return p;
    const anahtar = src.split('/').pop()!.replace(/-(tr|en)\.svg$/, ''), karar = SEMALAR[anahtar]?.[en ? 1 : 0];
    return `<figure class="sema"><a class="sema-a" href="${src}" data-buyut data-w="${boy[1]}" data-h="${boy[2]}" aria-haspopup="dialog"><img src="${src}" width="${boy[1]}" height="${boy[2]}" alt="${alt}" loading="lazy" decoding="async"><span class="byt-et">${en ? 'Enlarge' : 'Büyüt'}</span></a>${karar ? `<figcaption>${karar}</figcaption>` : ''}</figure>`;
  });
}

function gorseller(html: string, en: boolean) {
  const t = (s: S) => s[en ? 1 : 0];
  const im = (ad: string) => `<div data-gorsel="${ad}"></div>`;
  return html
    .replace(new RegExp(`${im('kontrol-ac')}([\\s\\S]*?)${im('kontrol-kapa')}`), (_, ic: string) => `<div data-kl-bar></div>${ic.replace(/<ul>/g, '<ul class="kl">').replace(/<li>([\s\S]*?)<\/li>/g, `<li><label><input type="checkbox"><span>$1</span></label><span class="kl-ony" aria-hidden="true">${en ? 'Yes ☐ No ☐ Initials' : 'Evet ☐ Hayır ☐ Paraf'}</span></li>`)}`)
    .replace(/<div data-gorsel="([\w-]+)"><\/div>/g, (_, ad: string) => {
      if (YAZI_SVG[ad]) return YAZI_SVG[ad](t);
      if (YAZI_GORSEL[ad]) return gorselHtml(YAZI_GORSEL[ad], t);
      throw new Error(`yazı görseli yok: ${ad}`);
    });
}

export const govde = (html: string, en: boolean) => semalar(tablolar(gorseller(html, en), en), en);
