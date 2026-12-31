// Yazı görselleri: post-images.json'daki görseller, yazının bölümleri arasına eşit aralıkla yerleştirilir.
// Markdown dosyalarına dokunulmaz; TR ve EN sürümü aynı görselleri kullanır (alt metni dile göre).
// Yerleşim: her h2'nin önü ve yazının sonu birer "yuva"dır; n görsel bu yuvalara yayılır.
import elle from './post-images.json';
import OTO from './otomatik.json' with { type: 'json' };
import { tt, type Lang } from '../i18n';

type Img = { f: string; w: number; h: number; tr?: string; en?: string; alt?: Partial<Record<Lang, string>>; sabit?: boolean };
// sabit: görsel yazı metninde <div data-foto> ile yerleştirilmiştir; burada yalnız kapak ve liste için tutulur, tek dosyadır
// Haftalık içerik üretiminin yazıları: görselin üstünde yazı olduğu için her dilin kendi dosyası vardır (alt metni de)
const data: Record<string, Img[]> = { ...elle, ...Object.fromEntries((OTO.yazilar as { slug: string; resim: Img[] }[]).map((y) => [y.slug, y.resim])) };
const altMetin = (im: Img, lang: Lang) => (im.alt ? im.alt[lang]! : tt(lang)(im.tr!, im.en || im.tr!));
const dosya = (im: Img, lang: Lang) => `/gorseller/yazilar/${im.alt && !im.sabit && lang !== 'tr' ? `${lang}/` : ''}${im.f}`;
const adi = (id: string) => id.replace(/^[a-z]{2}\//, '');
const FX = ['wipe', 'iris', 'rise', 'blinds'];
const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function postImageCount(id: string) { return (data[adi(id)] || []).length; }

// Yapısal veri ve görsel site haritası için: yazının görselleri (mutlak adres, alt metin, boyut)
export function postImageList(id: string, lang: Lang) {
  const imgs = data[adi(id)] || [];
  return imgs.map((im) => ({ url: `${dosya(im, lang)}.webp`, alt: altMetin(im, lang), w: im.w, h: im.h }));
}

// Tek bir görseli yazılardaki çerçeveyle verir (mevzuat sayfaları, yazıların fotoğraflarını kullanır)
export function figur(id: string, i: number, lang: Lang) {
  const im = (data[adi(id)] || []).filter((x) => !x.sabit)[i];
  return im ? `<figure class="pimg" data-fx="${FX[(hash(id) + i) % FX.length]}" data-noix><div class="pimg-f"><img src="${dosya(im, lang)}.webp" srcset="${dosya(im, lang)}-800.webp 800w, ${dosya(im, lang)}.webp 1600w" sizes="(max-width: 860px) 100vw, 820px" alt="${esc(altMetin(im, lang))}" width="${im.w}" height="${im.h}" loading="lazy" decoding="async"></div></figure>` : '';
}

export function withPostImages(html: string, id: string, lang: Lang) {
  const slug = adi(id);
  const imgs = (data[slug] || []).filter((im) => !im.sabit);
  if (!imgs.length) return html;
  const slots = [...html.matchAll(/<h2[\s>]/g)].map((m) => m.index!);
  slots.push(html.length);
  const n = imgs.length, k = slots.length, pick: number[] = [];
  for (let i = 0; i < n; i++) {
    let s = Math.min(k - 1, Math.max(0, Math.round(((i + 0.5) * k) / n - 0.5)));
    while (pick.includes(s) && s < k - 1) s++;
    pick.push(s);
  }
  const off = hash(slug);
  const fig = (im: Img, i: number) => `<figure class="pimg" data-fx="${FX[(off + i) % FX.length]}" data-noix><div class="pimg-f"><img src="${dosya(im, lang)}.webp" srcset="${dosya(im, lang)}-800.webp 800w, ${dosya(im, lang)}.webp 1600w" sizes="(max-width: 860px) 100vw, 820px" alt="${esc(altMetin(im, lang))}" width="${im.w}" height="${im.h}" loading="lazy" decoding="async"></div></figure>`;
  let out = html;
  pick.map((s, i) => [slots[s], fig(imgs[i], i)] as const).sort((a, b) => b[0] - a[0]).forEach(([at, f]) => { out = out.slice(0, at) + f + out.slice(at); });
  return out;
}
