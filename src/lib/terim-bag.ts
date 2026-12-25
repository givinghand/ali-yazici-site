// Yazılarda geçen sözlük terimlerinin ilk geçişini terim sayfasına bağlar (PostPage.astro).
// Bir yazıda en çok 10 terim; başlık, bağlantı, tablo, kod ve kaynakça içindeki geçişler atlanır.
import { terimDil } from '../data/terim/dil';
import { href, type Lang } from '../i18n';
// Aranan yazımlar. TR'de sona ek gelebilir (metraj → metrajı); tam: true ise yalnız bu yazım ya da kesmeli ek
const TR_AD = {
  'yaklasik-maliyet': 'yaklaşık maliyet', kesif: 'keşif özeti', 'mukayeseli-kesif': 'mukayeseli keşif', boq: '=BOQ', 'birim-fiyat-sozlesme': 'birim fiyatlı sözleşme', 'goturu-bedel': 'götürü bedel', fidic: '=FIDIC', jv: 'iş ortaklığı', teminat: 'kesin teminat', 'ara-yuz': 'sorumluluk matris', 'is-artisi': 'iş artış', 'sure-uzatimi': 'süre uzatım',
  metraj: 'metraj', poz: '=poz', 'birim-fiyat-analizi': 'birim fiyat analiz', fire: '=fire', 'deger-muhendisligi': 'değer mühendisliği', 'ek-is': 'ek iş', '5d-bim': '=5D BIM',
  hakedis: 'hakediş', kumulatif: 'kümülatif', atasman: 'ataşman', 'yesil-defter': 'yeşil defter', 'fiyat-farki': 'fiyat fark', 'yi-ufe': '=Yİ-ÜFE', 'kesin-hesap': 'kesin hesap', 'gecici-kabul': 'geçici kabul', pursantaj: 'pursantaj', 'kdv-tevkifati': 'KDV tevkifat', avans: '=avans',
  'is-programi': 'iş program', wbs: '=WBS', 'kritik-yol': 'kritik yol', 's-egrisi': '=S-eğrisi', 'nakit-akisi': 'nakit akış', evm: 'kazanılmış değer', 'cpi-spi': '=CPI', 'look-ahead': 'detay plan', bolluk: '=bolluk',
  'teknik-ofis': 'teknik ofis', rfi: '=RFI', cde: 'ortak veri ortam', mobilizasyon: 'mobilizasyon', 'santiye-sefi': 'şantiye şefi', 'gunluk-rapor': 'günlük rapor', paspayi: 'paspay', 'dokum-onayi': 'döküm onay', 'soguk-derz': 'soğuk derz', 'as-built': '=as-built', 'imalat-projesi': 'imalat proje',
  'stacker-crane': 'istif makine', 'raf-tasiyicili': 'raf taşıyıcılı', 'selektif-raf': 'selektif', 'en-15512': '=EN 15512', 'fem-9851': '=FEM 9.851',
  'beton-dokumu': 'beton dökümü', 'yapi-ruhsati': 'yapı ruhsat', 'yapi-denetim': 'yapı denetim', 'zemin-etudu': 'zemin etüd', 'kule-vinc': 'kule vinç', etriye: 'etriye', minha: '=minha', 'adam-saat': 'adam-saat', eskalasyon: 'eskalasyon', 'hazir-beton': 'hazır beton', 'perde-beton': 'perde beton', 'radye-temel': 'radye temel', 'kalip-sokme-suresi': 'kalıp sökme', vibrator: 'vibratör', hafriyat: 'hafriyat', mantolama: 'mantolama', 'uygulama-ve-kesin-proje': 'uygulama projesi', 'celik-hasir': 'çelik hasır', 'bindirme-boyu': 'bindirme boyu', 'beton-sinifi': 'beton sınıf',
};
const EN_AD = {
  boq: 'bill of quantities', 'birim-fiyat-sozlesme': 'unit price contract', 'goturu-bedel': 'lump sum', fidic: 'FIDIC', jv: 'joint venture', teminat: 'performance security', 'ara-yuz': 'interface matrix', 'sure-uzatimi': 'extension of time', metraj: 'take-off', 'birim-fiyat-analizi': 'unit rate analysis', 'deger-muhendisligi': 'value engineering', 'ek-is': 'variation', '5d-bim': '5D BIM',
  hakedis: 'progress payment', atasman: 'measurement sheet', 'fiyat-farki': 'price adjustment', 'yi-ufe': 'D-PPI', 'kesin-hesap': 'final account', 'gecici-kabul': 'provisional acceptance', 'kdv-tevkifati': 'VAT withholding', wbs: 'WBS', 'kritik-yol': 'critical path', 's-egrisi': 'S-curve', 'nakit-akisi': 'cash flow', evm: 'earned value', 'cpi-spi': 'CPI', 'look-ahead': 'look-ahead', bolluk: 'float',
  'teknik-ofis': 'technical office', rfi: 'RFI', cde: 'common data environment', mobilizasyon: 'mobilisation', 'eksik-kusur': 'snag list', 'santiye-sefi': 'site manager', 'gunluk-rapor': 'daily report', paspayi: 'concrete cover', kur: 'curing', 'dokum-onayi': 'pour approval', 'soguk-derz': 'cold joint', 'as-built': 'as-built', 'imalat-projesi': 'shop drawing', 'stacker-crane': 'stacker crane', 'raf-tasiyicili': 'rack-supported', 'selektif-raf': 'selective', 'en-15512': 'EN 15512', 'fem-9851': 'FEM 9.851',
};
const kac = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const kur = (m: Record<string, string>, en: boolean) => Object.entries(m).map(([id, ad]) => {
  const tam = ad[0] === '=', a = tam ? ad.slice(1) : ad;
  // Türkçe büyük/küçük harf eşliği (İ/i, I/ı) elle kurulur
  const desen = [...a].map((c) => { const k = c.toLocaleLowerCase(en ? 'en' : 'tr'), b = c.toLocaleUpperCase(en ? 'en' : 'tr'); return k === b ? kac(c) : tam && c === b && a.length < 9 ? kac(c) : `[${k}${b}]`; }).join('');
  return { id, re: new RegExp(`(?<![\\p{L}\\d-])${desen}${en ? '(?:s)?' : tam ? "(?:[’']\\p{L}+)?" : "\\p{L}{0,7}(?:[’']\\p{L}+)?"}(?![\\p{L}\\d-])`, 'u') };
}).sort((x, y) => y.re.source.length - x.re.source.length);
// Öbür dillerde aranan yazım terimin sözlükteki adıdır; çekim eki alabilir (Rusçada sözcük sonu da değişir)
const kurX = (lang: Lang) => terimDil(lang).map((t) => {
  const ad = t.ad.split(/\s*[(:,/]/)[0].trim(), dar = /^[A-Z0-9 .-]+$/.test(ad);
  const govde = ad.split(' ').map((s) => (lang === 'ru' && s.length > 4 ? kac(s.slice(0, s.length > 6 ? -2 : -1)) + '\\p{L}{0,3}' : kac(s))).join('[\\s\\u00a0]');
  return { id: t.id, uz: ad.length, re: new RegExp(`(?<![\\p{L}\\d-])${lang === 'ar' && !dar ? '(?:ال)?' : ''}${govde}${dar ? '' : lang === 'de' ? '(?:e?[ns]|es)?' : lang === 'fr' || lang === 'es' ? 's?' : ''}(?![\\p{L}\\d-])`, dar ? 'u' : 'iu') };
}).filter((t) => t.uz > 3).sort((x, y) => y.uz - x.uz);
const LISTE: Partial<Record<Lang, { id: string; re: RegExp }[]>> = { tr: kur(TR_AD, false), en: kur(EN_AD, true) };
// Çok anlamlı terimler yalnız ilgili yazılarda bağlanır (CPI tüketici fiyat endeksi, bolluk genel söz olabilir)
const DAR: Record<string, RegExp> = { 'cpi-spi': /kazanilmis/, bolluk: /is-programi/ };
const ATLA = new Set(['a', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'code', 'pre', 'table', 'button', 'figure', 'script', 'style']);
export function terimBag(html: string, slug: string, lang: Lang) {
  const kalan = (LISTE[lang] ||= kurX(lang)).filter((t) => !slug.startsWith(t.id) && (!DAR[t.id] || DAR[t.id].test(slug)));
  const son = html.search(/<h2[^>]*>\s*(Kaynak|Source|Reference|Quelle|Référence|Fuente|Referencia|المصادر|المراجع|Источник)/);
  let sayi = 0, atla = 0, konum = 0;
  return html.replace(/<(\/?)([a-z0-9]+)[^>]*>|[^<]+/gi, (parca, kapa, etiket) => {
    const yer = konum; konum += parca.length;
    if (etiket) { if (ATLA.has(etiket.toLowerCase())) atla += kapa ? -1 : 1; return parca; }
    if (atla || (son >= 0 && yer > son)) return parca;
    let cikti = '', kuyruk = parca;
    while (sayi < 10) {
      let ilk: { t: (typeof kalan)[number]; m: RegExpExecArray } | null = null;
      for (const t of kalan) { const m = t.re.exec(kuyruk); if (m && (!ilk || m.index < ilk.m.index)) ilk = { t, m }; }
      if (!ilk) break;
      const { t, m } = ilk;
      cikti += `${kuyruk.slice(0, m.index)}<a class="trm" href="${href(`/sozluk/${t.id}`, lang)}">${m[0]}</a>`;
      kuyruk = kuyruk.slice(m.index + m[0].length);
      kalan.splice(kalan.indexOf(t), 1); sayi++;
    }
    return cikti + kuyruk;
  });
}
