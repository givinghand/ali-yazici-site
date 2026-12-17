// Piyasa verisi: TCMB döviz kurları (today.xml + arşiv) ve TCMB enflasyon tabloları (TÜFE, Yİ-ÜFE).
// Anahtar (API key) gerektirmez. GitHub Actions bunu her iş günü çalıştırır ve public/data/piyasa.json'ı günceller.
// Bir kaynak hata verirse önceki dosyadaki değer korunur; uydurma veri yazılmaz.
import fs from 'node:fs/promises';

const OUT = new URL('../public/data/piyasa.json', import.meta.url);
const UA = { 'User-Agent': 'Mozilla/5.0 (compatible; site-market-bot/1.0)' };
const KODLAR = ['EUR', 'USD', 'GBP', 'CHF'];
const TUFE_URL = 'https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Istatistikler/Enflasyon+Verileri/Tuketici+Fiyatlari';
const UFE_URL = 'https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Istatistikler/Enflasyon+Verileri/Uretici+Fiyatlari';

async function get(url) {
  const r = await fetch(url, { headers: UA, redirect: 'follow', signal: AbortSignal.timeout(25000) });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.text();
}

function parseKur(xml) {
  const tarih = xml.match(/Tarih="(\d{2})\.(\d{2})\.(\d{4})"/);
  if (!tarih) throw new Error('Tarih bulunamadı');
  const out = { tarih: `${tarih[3]}-${tarih[2]}-${tarih[1]}` };
  for (const k of KODLAR) {
    const blok = xml.match(new RegExp(`<Currency[^>]*Kod="${k}"[\\s\\S]*?</Currency>`));
    if (!blok) continue;
    const v = (t) => { const m = blok[0].match(new RegExp(`<${t}>([\\d.]+)</${t}>`)); return m ? +m[1] : null; };
    const unit = v('Unit') || 1;
    const alis = v('ForexBuying'), satis = v('ForexSelling');
    if (satis > 0.5 && satis < 10000) out[k] = { alis: alis / unit, satis: satis / unit };
  }
  if (!out.EUR) throw new Error('EUR yok');
  return out;
}

const pad = (n) => String(n).padStart(2, '0');
async function kurArsiv(gun = 40) {
  const gunler = [];
  const now = new Date();
  for (let i = gun; i >= 1; i--) {
    const d = new Date(now); d.setUTCDate(d.getUTCDate() - i);
    if (![0, 6].includes(d.getUTCDay())) gunler.push(d);
  }
  // Paralel indir; tatil günlerinde bülten yoktur (404), atlanır
  const sonuc = await Promise.all(gunler.map(async (d) => {
    const y = d.getUTCFullYear(), m = pad(d.getUTCMonth() + 1), g = pad(d.getUTCDate());
    try { const k = parseKur(await get(`https://www.tcmb.gov.tr/kurlar/${y}${m}/${g}${m}${y}.xml`)); return [k.tarih, k.EUR.satis, k.USD?.satis ?? null]; }
    catch { return null; }
  }));
  return sonuc.filter(Boolean);
}

// TCMB tablo sayfası: satırlar "AA-YYYY | yıllık | aylık" biçiminde
function tablo(html) {
  const temiz = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim();
  return [...html.matchAll(/<tr[\s\S]*?<\/tr>/g)]
    .map((r) => [...r[0].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/g)].map((c) => temiz(c[1])))
    .filter((c) => /^\d{2}-\d{4}$/.test(c[0]));
}

// Aylık % değişimlerden zincirleme endeks (ilk ay = 100). Oran hesabı için mutlak düzey gerekmez.
function zincir(satirlar) {
  const s = satirlar.filter((r) => Number.isFinite(r.aylik)).sort((a, b) => a.ay.localeCompare(b.ay));
  let e = 100;
  return s.map((r, i) => { if (i > 0) e *= 1 + r.aylik / 100; return [r.ay, +e.toFixed(4), r.aylik, r.yillik]; });
}

async function tufe() {
  const rows = tablo(await get(TUFE_URL)).map(([a, y, m]) => ({ ay: `${a.slice(3)}-${a.slice(0, 2)}`, yillik: parseFloat(y), aylik: parseFloat(m) }));
  if (rows.length < 24) throw new Error('TÜFE tablosu kısa');
  return { kaynak: 'TCMB / TÜİK — Tüketici fiyatları (aylık % değişimlerden zincirlenmiş endeks)', url: TUFE_URL, seri: zincir(rows) };
}

async function yiufe() {
  // Sütunlar: ay | ÜFE yıllık | Yİ-ÜFE yıllık | ÜFE aylık | Yİ-ÜFE aylık (eski dönemlerde ÜFE boş)
  const rows = tablo(await get(UFE_URL)).map((c) => ({ ay: `${c[0].slice(3)}-${c[0].slice(0, 2)}`, yillik: parseFloat(c[2]), aylik: parseFloat(c[4]) }));
  if (rows.length < 24) throw new Error('Yİ-ÜFE tablosu kısa');
  return { kaynak: 'TCMB / TÜİK — Yurt içi üretici fiyatları (aylık % değişimlerden zincirlenmiş endeks)', url: UFE_URL, seri: zincir(rows) };
}

let eski = {};
try { eski = JSON.parse(await fs.readFile(OUT, 'utf8')); } catch {}
const yeni = { ...eski, guncelleme: new Date().toISOString() };
const hatalar = [];

try { yeni.kur = { ...parseKur(await get('https://www.tcmb.gov.tr/kurlar/today.xml')), kaynak: 'TCMB gösterge niteliğinde efektif/döviz kurları (döviz satış)' }; }
catch (e) { hatalar.push(`kur: ${e.message}`); }
try {
  const a = await kurArsiv();
  if (a.length > 5) yeni.kurGecmis = a;
} catch (e) { hatalar.push(`arşiv: ${e.message}`); }
if (yeni.kur && yeni.kurGecmis && yeni.kurGecmis.at(-1)?.[0] !== yeni.kur.tarih) yeni.kurGecmis.push([yeni.kur.tarih, yeni.kur.EUR.satis, yeni.kur.USD?.satis ?? null]);
try { yeni.tufe = await tufe(); } catch (e) { hatalar.push(`tüfe: ${e.message}`); }
try { yeni.yiufe = await yiufe(); } catch (e) { hatalar.push(`yiüfe: ${e.message}`); }
yeni.hatalar = hatalar;

await fs.mkdir(new URL('.', OUT), { recursive: true });
await fs.writeFile(OUT, JSON.stringify(yeni) + '\n');
console.log(`piyasa.json: kur ${yeni.kur?.tarih} EUR ${yeni.kur?.EUR?.satis} | TÜFE son ${yeni.tufe?.seri.at(-1)?.[0]} | Yİ-ÜFE son ${yeni.yiufe?.seri.at(-1)?.[0]} | gecmis ${yeni.kurGecmis?.length}`);
if (hatalar.length) console.warn('Uyarılar:', hatalar.join(' · '));
if (!yeni.kur && !yeni.tufe) process.exit(1);
