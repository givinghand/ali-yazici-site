// Google sitenin adreslerini nasıl görüyor: URL denetimi ve site haritası durumu (yalnız okur).
import { gsc, googleToken } from './seo/gsc.mjs';

const note = (t, lines) => { const b = lines.join('\n'); console.log(`=== ${t}\n${b}`);
  console.log(`::notice title=${t}::${b.replace(/%/g, '%25').replace(/\n/g, '%0A')}`); };
const { site } = await gsc();
const headers = { Authorization: `Bearer ${await googleToken()}`, 'Content-Type': 'application/json' };
const out = [`mülk: ${site}`];
for (const path of ['', 'en/', 'hakkimda/', 'robots.txt', 'es/glossary/starter-bar/', 'fr/glossary/formwork-striking-time/']) {
  const url = `https://alikyazici.com/${path}`;
  const r = await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect',
    { method: 'POST', headers, body: JSON.stringify({ inspectionUrl: url, siteUrl: site }) });
  const s = (await r.json()).inspectionResult?.indexStatusResult;
  out.push(s ? `/${path} | ${s.verdict} | ${s.coverageState} | getirme: ${s.pageFetchState ?? '-'} | robots: ${s.robotsTxtState ?? '-'} | son tarama: ${s.lastCrawlTime ?? '-'}`
    : `/${path} | denetlenemedi: HTTP ${r.status}`);
}
note('Google URL denetimi', out);
const m = await (await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/sitemaps`, { headers })).json();
note('Site haritalari', (m.sitemap ?? []).map(x => `${x.path} | gonderilen ${x.contents?.[0]?.submitted ?? '-'} | indirildi ${x.lastDownloaded ?? '-'} | hata ${x.errors} uyari ${x.warnings}`));
