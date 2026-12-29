// Model yalnız düz metin döndürür; dosya adları, işaretleme ve çizimler bu kodda üretilir.
export const DILLER = ['tr', 'en', 'de', 'fr', 'es', 'ar', 'ru'];
export const SINIR = Object.freeze({ yazi: 5, terim: Infinity, planTerim: 100 });
const SSS = { tr: 'Sık sorulan sorular', en: 'Frequently asked questions', de: 'Häufige Fragen', fr: 'Questions fréquentes', es: 'Preguntas frecuentes', ar: 'أسئلة شائعة', ru: 'Частые вопросы' };
const GRUP = { betonarme: 'beton', celik: 'statik', asrs: 'hesap', zemin: 'zemin', tasiyici: 'statik', mimari: 'mimari', tesisat: 'mimari', santiye: 'hesap', 'teknik-ofis': 'hesap', imar: 'imar' };
export const grup = konu => GRUP[konu.split('/')[0]];

const YASAK = /https?:\/\/|www\.|[<>\[\]{}`*#|\\\x00-\x1f]|yapay zek|artificial intelligence|language model|\bTL\b|toolbox|\bİSG\b/i;
export function metin(v, min, max) {
  if (typeof v !== 'string') throw new Error('Metin bekleniyor');
  const s = v.trim();
  if (s.length < min || s.length > max || YASAK.test(s)) throw new Error(`Uygun olmayan metin (${s.length} karakter): ${s.slice(0, 40)}`);
  return s;
}
const liste = (v, min, max, f) => {
  if (!Array.isArray(v) || v.length < min || v.length > max) throw new Error('Liste boyu uygun değil');
  return v.map(f);
};
export const slugOk = s => typeof s === 'string' && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s) && s.length >= 3 && s.length <= 60;
export const sade = s => s.toLocaleLowerCase('tr').replace(/\([^)]*\)/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

// Planı mevcut içerikle karşılaştırır: yinelenen, geçersiz ya da daha önce elenen öneriler düşer.
export function planiSuz(plan, mevcut) {
  const ids = new Set(mevcut.ids), enIds = new Set(mevcut.enIds), adlar = new Set(mevcut.adlar.map(sade)), red = new Set(mevcut.red);
  const al = (x, konular) => {
    if (!slugOk(x?.id) || !slugOk(x?.en) || typeof x.ad !== 'string' || !konular.includes(x.konu)) return false;
    if (ids.has(x.id) || enIds.has(x.en) || adlar.has(sade(x.ad)) || red.has(x.id)) return false;
    ids.add(x.id); enIds.add(x.en); adlar.add(sade(x.ad));
    return true;
  };
  return {
    yazilar: (plan.yazilar ?? []).filter(x => al(x, mevcut.yerler)).slice(0, SINIR.yazi),
    terimler: (plan.terimler ?? []).filter(x => al(x, mevcut.konular)).slice(0, SINIR.planTerim)
  };
}

// Terim: model alanları -> sitedeki Ceviri dizisi [ad, soru, tanım, açıklama, adımlar, püf, hata, sorular]
export function terimDizisi(t) {
  return [metin(t.ad, 2, 90), metin(t.soru, 8, 140), metin(t.tanim, 40, 700), metin(t.aciklama, 100, 2500),
    liste(t.adimlar, 3, 6, x => metin(x, 5, 400)), metin(t.puf, 30, 1200), metin(t.hata, 30, 1200),
    liste(t.sorular, 2, 3, x => [metin(x.s, 8, 220), metin(x.c, 20, 1200)])];
}
export const cizimEtiketi = c => ({ baslik: metin(c?.baslik, 3, 80), kutular: liste(c?.kutular, 3, 5, x => metin(x, 2, 80)) });

// Yazı: yapılandırılmış alanlardan markdown
export function yaziMd(y, lang, { date, tags }) {
  const q = s => JSON.stringify(s);
  const kisaAd = k => metin(k, 2, 80).split(/\s+/).slice(0, 2).join(' ');
  // Markdown derleyicisi tırnak ve noktaları tipografik biçime çevirir; başlık baştan o biçimde yazılır ki içindekiler etiketiyle eşleşsin
  const baslikBicimi = s => s.replace(/\s+/g, ' ').replace(/'/g, '’').replace(/"/g, '').replace(/\.{3}/g, '…').replace(/-{2,}/g, '–').replace(/^\d+[.)]\s+/, '');
  const bolumler = liste(y.bolumler, 3, 7, b => ({ k: kisaAd(b.kisa), h: baslikBicimi(metin(b.baslik, 3, 110)), p: liste(b.paragraflar, 1, 4, x => metin(x, 30, 2000)), m: b.maddeler?.length ? liste(b.maddeler, 1, 8, x => metin(x, 2, 500)) : [] }));
  const sss = liste(y.sorular, 2, 4, x => [metin(x.s, 8, 220), metin(x.c, 20, 1200)]);
  const baslik = metin(y.baslik, 8, 120), aciklama = metin(y.aciklama, 50, 260);
  const govde = [metin(y.giris, 60, 2000), '',
    ...bolumler.flatMap(b => [`## ${b.h}`, '', ...b.p.flatMap(p => [p, '']), ...(b.m.length ? [...b.m.map(m => `- ${m}`), ''] : [])]),
    `## ${SSS[lang]}`, '', ...sss.flatMap(([s, c]) => [`**${s}**`, c, ''])].join('\n');
  // İçindekiler etiketi (src/data/kisa/<dil>.json)
  const kisa = Object.fromEntries(bolumler.filter(b => b.h.split(/\s+/).length > 2).map(b => [b.h.replace(/\s+/g, ' '), b.k]));
  return { baslik, kisa, md: `---\ntitle: ${q(baslik)}\nseo: ${q(metin(y.seo, 8, 110))}\ndescription: ${q(aciklama)}\nanswer: ${q(metin(y.cevap, 50, 1400))}\ndate: ${date}\ntags: ${JSON.stringify(tags)}\n---\n${govde}` };
}

const str = { type: 'string' };
const obj = (properties, optional = []) => ({ type: 'object', additionalProperties: false, required: Object.keys(properties).filter(k => !optional.includes(k)), properties });
const arr = (items, maxItems) => ({ type: 'array', items, ...(maxItems ? { maxItems } : {}) });
const sc = obj({ s: str, c: str });
const cizim = obj({ baslik: str, kutular: arr(str, 5) });
export const TERIM_SEMA = obj({ ad: str, soru: str, tanim: str, aciklama: str, adimlar: arr(str, 6), puf: str, hata: str, sorular: arr(sc, 3), cizim });
export const YAZI_SEMA = obj({ baslik: str, seo: str, aciklama: str, cevap: str, giris: str, bolumler: arr(obj({ baslik: str, kisa: str, paragraflar: arr(str, 4), maddeler: arr(str, 8) }, ['maddeler']), 7), sorular: arr(sc, 4), cizimler: arr(cizim, 2) });
export const dilliSema = (diller, sema) => obj(Object.fromEntries(diller.map(d => [d, sema])));
export const PLAN_SEMA = obj({
  yazilar: arr(obj({ id: str, en: str, ad: str, konu: str, neden: str }), 10),
  terimler: arr(obj({ id: str, en: str, ad: str, konu: str, neden: str }), 100)
});
export const DENETIM_SEMA = obj({ uygun: { type: 'boolean' }, sorunlar: arr(str, 10) });
