import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import sitemap from '@astrojs/sitemap';

// Yayın adresi: kendi alan adı (alikyazici.com, kökte). GitHub Actions bunu Pages ayarından da verir (SITE_URL, BASE_PATH).
export const SITE = process.env.SITE_URL || 'https://alikyazici.com';
const BASE = process.env.BASE_PATH || '/';
// Ziyaret istatistiği (GoatCounter, çerezsiz). Boşsa hiçbir sayaç betiği eklenmez.
// Açmak için: GitHub → Settings → Secrets and variables → Actions → Variables → GOATCOUNTER = hesap kodu (ör. alikyazici).
const GC = (process.env.GOATCOUNTER || '').trim().toLowerCase();
if (GC && !/^[a-z0-9-]{2,40}$/.test(GC)) throw new Error('GOATCOUNTER geçersiz: yalnızca hesap kodu girin');
const GC_HOST = GC ? `https://${GC}.goatcounter.com` : '';
// Yalnızca yönlendirme yapan (noindex) sayfalar site haritasına girmez
const OLD_EN = [...fs.readFileSync('./src/data/enslugs.ts', 'utf8').matchAll(/'([a-z0-9-]+)': '([a-z0-9-]+)'/g)].filter((m) => m[1] !== m[2]).map((m) => `/en/posts/${m[1]}/`)
  .concat(JSON.parse(fs.readFileSync('./src/data/otomatik.json', 'utf8')).yazilar.filter((y) => y.slug !== y.en).map((y) => `/en/posts/${y.slug}/`));
// Yönlendirme sayfaları (Redirect bileşeni kullanan statik dosyalar): dosya adı adresin son parçasıdır
const REDIR_SLUGS = [...new Set(fs.globSync ? fs.globSync('src/pages/**/*.astro').filter((f) => !/\[/.test(f.split('/').pop()) && fs.readFileSync(f, 'utf8').includes('<Redirect')).map((f) => '/' + f.split('/').pop().replace('.astro', '') + '/') : [])];
const REDIRECTS = ['/projeler/', ...OLD_EN, ...REDIR_SLUGS];
// Kaldırılan yazı kategorilerinin eski adresleri (kategoriler.ts → ESKI_KONU) de yönlendirmedir
const ESKI_KONU_YOL = /\/(yazilar\/konu|posts\/topic)\/(teknik-ofis-proje-yonetimi|technical-office-project-management|santiye|construction-site|betonarme|reinforced-concrete|celik-yapi|steel-structures|asrs|konut|residential|endustriyel|industrial)\/$/;
// Site haritasında yazıların son değişiklik tarihi (updated, yoksa date): arama motorları güncellenen sayfayı önce tarar
const EN_MAP = Object.fromEntries([...fs.readFileSync('./src/data/enslugs.ts', 'utf8').matchAll(/'([a-z0-9-]+)': '([a-z0-9-]+)'/g)].map((m) => [m[1], m[2]]));
for (const y of JSON.parse(fs.readFileSync('./src/data/otomatik.json', 'utf8')).yazilar) EN_MAP[y.slug] = y.en;
const LASTMOD = {};
// Dil karşılıkları derlenen sayfanın kendi hreflang etiketlerinden okunur; site haritası ile sayfa hep aynı kalır
const dilKarsiliklari = (url) => {
  const p = new URL(url).pathname.slice(BASE.replace(/\/$/, '').length), f = `./dist${p.replace(/\/?$/, '/')}index.html`;
  if (!fs.existsSync(f)) return [];
  return [...fs.readFileSync(f, 'utf8').matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => ({ lang: m[1], url: m[2] }));
};
const YAZI_DIZIN = [['./src/content/yazilar/', (s) => `/yazilar/${s}/`, '/yazilar/'],
  ...['en', 'de', 'fr', 'es', 'ar', 'ru'].map((d) => [`./src/content/yazilar/${d}/`, (s) => `/${d}/posts/${EN_MAP[s] || s}/`, `/${d}/posts/`])];
for (const [dir, url, kok] of YAZI_DIZIN) {
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.md') && !f.startsWith('_'))) {
    const fm = fs.readFileSync(dir + f, 'utf8').split('---')[1] || '';
    const d = (fm.match(/^updated:\s*(\S+)/m) || fm.match(/^date:\s*(\S+)/m) || [])[1];
    if (d) LASTMOD[url(f.slice(0, -3))] = new Date(d).toISOString();
    // Yazı listesi en yeni yazının tarihini alır
    const liste = SITE.replace(/\/$/, '') + BASE.replace(/\/$/, '') + kok;
    if (d && !(LASTMOD[liste] >= new Date(d).toISOString())) LASTMOD[liste] = new Date(d).toISOString();
  }
}

// Araç, şablon, danışmanlık ve sözlük sayfalarının son güncelleme tarihi (src/data/guncel.json)
const GUNCEL = JSON.parse(fs.readFileSync('./src/data/guncel.json', 'utf8'));
for (const [u, d] of Object.entries(GUNCEL.araclar)) for (const p of [u, GUNCEL.en[u]]) if (p) LASTMOD[SITE.replace(/\/$/, '') + BASE.replace(/\/$/, '') + p + '/'] = new Date(d).toISOString();

// Metni güncellenen terim sayfaları (7 dil)
for (const p of [...GUNCEL.terimler.tr.map((x) => `/sozluk/${x}/`), ...['en', 'de', 'fr', 'es', 'ar', 'ru'].flatMap((d) => GUNCEL.terimler.adlar.map((x) => `/${d}/glossary/${x}/`))]) LASTMOD[SITE.replace(/\/$/, '') + BASE.replace(/\/$/, '') + p] = new Date(GUNCEL.terimler.tarih).toISOString();

// Haftalık eklenen terimler (7 dil)
for (const t of JSON.parse(fs.readFileSync('./src/data/otomatik.json', 'utf8')).terimler) if (t.tarih) for (const p of [`/sozluk/${t.id}/`, ...['en', 'de', 'fr', 'es', 'ar', 'ru'].map((d) => `/${d}/glossary/${t.en}/`)]) LASTMOD[SITE.replace(/\/$/, '') + BASE.replace(/\/$/, '') + p] = new Date(t.tarih).toISOString();

// Haftalık arama taramasının güncellediği sayfalar
for (const [k, v] of Object.entries(JSON.parse(fs.readFileSync('./src/data/seo-ek.json', 'utf8')))) if (v.changed) LASTMOD[SITE.replace(/\/$/, '') + BASE.replace(/\/$/, '') + k.replace(/\/?$/, '/')] = new Date(v.changed).toISOString();

// Terim, şablon, maliyet ve endeks alt sayfaları bağlı oldukları bölümün tarihini alır
const altGuncel = (u) => { const k = Object.keys(LASTMOD).filter((x) => x.startsWith('http') && u.startsWith(x)).sort((a, b) => b.length - a.length)[0]; return k ? LASTMOD[k] : undefined; };

const SES_HOST = 'https://huggingface.co https://*.huggingface.co https://*.hf.co';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  integrations: [{
    // Ek dillerde (DE/FR/ES/AR/RU) eksik ya da eskimiş çevirileri derleme sonunda listeler (I18N_REPORT=1 ile tamamı)
    name: 'i18n-report',
    hooks: { 'astro:build:done': () => {
      const m = [...(globalThis.__i18nMiss || [])];
      if (!m.length) return console.log('i18n: tüm çeviriler tam');
      console.warn(`i18n: ${m.length} eksik/eskimiş çeviri (İngilizce gösteriliyor)`);
      if (process.env.I18N_REPORT) fs.writeFileSync('i18n-eksik.txt', m.sort().join('\n') + '\n');
    } },
  }, sitemap({ filter: (p) => !p.includes('/cv/') && !p.includes('/og/') && !REDIRECTS.some((r) => p.endsWith(r)) && !ESKI_KONU_YOL.test(p), serialize: (item) => { const k = Object.keys(LASTMOD).find((u) => (u.startsWith('http') ? item.url === u : item.url.endsWith(u))); if (k) item.lastmod = LASTMOD[k]; else item.lastmod = altGuncel(item.url); const l = dilKarsiliklari(item.url); if (l.length > 1) item.links = l; return item; } })],
  // Yazı tipleri CSS'e gömülmez: güvenlik politikası (font-src 'self') data: adresli yazı tipini engeller
  vite: { build: { assetsInlineLimit: (f) => (f.endsWith('.woff2') ? false : undefined) }, define: { 'import.meta.env.PUBLIC_GOATCOUNTER': JSON.stringify(GC) } },
  markdown: { shikiConfig: { theme: 'github-dark-dimmed' } },
  security: {
    // İçerik Güvenlik Politikası: Astro, sayfadaki betik ve stillerin özetlerini (hash) hesaplayıp
    // her sayfaya <meta http-equiv="content-security-policy"> olarak yazar. Yabancı betik çalıştırılamaz.
    csp: {
      directives: [
        "default-src 'self'",
        `img-src 'self' data:${GC ? ' ' + GC_HOST : ''}`,
        "font-src 'self'",
        // Sesli okuma dosyaları Hugging Face'ten gelir (dosyalar *.hf.co adreslerine yönlenir)
        `connect-src 'self' https://open.er-api.com ${SES_HOST}${GC ? ' ' + GC_HOST : ''}`,
        `media-src 'self' ${SES_HOST}`,
        // Haber videoları yayıncının kendi oynatıcısından, yalnız tıklanınca yüklenir (components/Videolar.astro)
        "frame-src https://www.youtube.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self' mailto:",
      ],
      ...(GC ? { scriptDirective: { resources: ["'self'", 'https://gc.zgo.at'] } } : {}),
      styleDirective: { resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }] },
    },
  },
});
