// <div data-arsiv></div>: src/data/asrs-arsiv.txt içindeki projeler, süzülebilir liste.
// Satır: ad|yer|ülke|yıl|tedarikçi|tipler|palet|yükseklik m|c (soğuk)
import fs from 'node:fs';
import type { Lang } from '../i18n';

const DIL = ['tr', 'en', 'de', 'fr', 'es', 'ar', 'ru'] as const;
const TIP: Record<string, string> = {
  P: 'İstif makineli palet|Pallet crane|Palettenregalgerät|Transstockeur palettes|Transelevador de palés|رافعة طبليات|Паллетный штабелёр',
  R: 'Raf taşıyıcılı|Rack-supported|Silobauweise|Autoportant|Autoportante|محمول على الأرفف|Самонесущий',
  S: 'Mekikli|Shuttle|Shuttle|Navette|Lanzadera|مكوك|Шаттл',
  M: 'Kutu ve tepsi|Tote and tray|Behälter und Tablar|Bacs et plateaux|Cajas y bandejas|صناديق وصوانٍ|Лотки и полки',
  C: 'Küp depolama|Cube storage|Würfellager|Stockage en cube|Almacén en cubo|تخزين مكعبي|Кубическое хранение',
  A: 'Mobil robot ve AGV|Mobile robot and AGV|Mobiler Roboter und FTF|Robot mobile et AGV|Robot móvil y AGV|روبوت متنقل وAGV|Мобильные роботы и AGV',
  K: 'Konveyör ve sorter|Conveyor and sorter|Fördertechnik und Sorter|Convoyeur et trieur|Transportador y clasificador|سيور وفرز|Конвейер и сортер',
  F: 'Sabit ve mobil raf|Static and mobile racking|Feste und Verschieberegale|Rayonnage fixe et mobile|Estantería fija y móvil|رفوف ثابتة ومتحركة|Стационарные и передвижные стеллажи',
  O: 'Robotik toplama|Robotic picking|Roboterkommissionierung|Préparation robotisée|Picking robótico|التقاط روبوتي|Роботизированный отбор',
};
const YAZI = {
  ara: 'Proje, şehir ya da firma ara|Search project, city or company|Projekt, Ort oder Firma suchen|Chercher projet, ville ou société|Buscar proyecto, ciudad o empresa|ابحث عن مشروع أو مدينة أو شركة|Поиск: проект, город или фирма',
  tip: 'Sistem tipi|System type|Systemtyp|Type de système|Tipo de sistema|نوع النظام|Тип системы',
  ulke: 'Ülke|Country|Land|Pays|País|البلد|Страна',
  hepsi: 'Hepsi|All|Alle|Tous|Todos|الكل|Все',
  proje: 'proje|projects|Projekte|projets|proyectos|مشروعًا|проектов',
  palet: 'palet|pallets|Paletten|palettes|palés|طبلية|паллет',
  soguk: 'soğuk depo|cold store|Kühllager|froid|frío|تخزين مبرد|холодный склад',
  firma: 'Tedarikçi|Supplier|Lieferant|Fournisseur|Proveedor|المورد|Поставщик',
};
const kac = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

export function arsivHtml(lang: Lang) {
  const i = Math.max(0, DIL.indexOf(lang as (typeof DIL)[number]));
  const t = (s: string) => s.split('|')[i];
  const ulke = new Intl.DisplayNames([lang], { type: 'region' });
  const say = new Intl.NumberFormat(lang === 'ar' ? 'en' : lang);
  const satir = fs.readFileSync('src/data/asrs-arsiv.txt', 'utf8').trim().split('\n').map((x) => x.split('|'));
  satir.sort((a, b) => (+b[3] || 0) - (+a[3] || 0) || a[0].localeCompare(b[0], 'tr'));
  const li = satir.map(([ad, yer, cc, yil, firma, tip, palet, h, c]) => {
    const tipler = tip.split(' ').filter(Boolean), u = cc ? ulke.of(cc)! : '';
    const bilgi = [palet && `${say.format(+palet)} ${t(YAZI.palet)}`, h && `<bdi>${say.format(+h)} m</bdi>`, c && t(YAZI.soguk)].filter(Boolean).join(', ');
    return `<li data-tip="${tip}" data-cc="${cc}" data-ara="${kac([ad, yer, u, firma].join(' '))}"><strong>${kac(ad)}</strong>${yil ? ` <span class="arsiv-yil">${yil}</span>` : ''}<span>${[yer, u].filter(Boolean).map(kac).join(', ')}</span><span>${tipler.map((x) => t(TIP[x])).join(', ')}${bilgi ? `. ${bilgi}` : ''}</span>${firma ? `<span>${t(YAZI.firma)}: <bdi>${kac(firma)}</bdi></span>` : ''}</li>`;
  }).join('');
  const secenek = (l: [string, string][]) => `<option value="">${t(YAZI.hepsi)}</option>` + l.map(([v, a]) => `<option value="${v}">${a}</option>`).join('');
  const tipler = Object.keys(TIP).map((k) => [k, t(TIP[k])] as [string, string]);
  const ulkeler = [...new Set(satir.map((s) => s[2]).filter(Boolean))].map((k) => [k, ulke.of(k)!] as [string, string]).sort((a, b) => a[1].localeCompare(b[1], lang));
  return `<div class="arsiv" data-arsiv data-noix><div class="arsiv-suz"><input type="search" aria-label="${t(YAZI.ara)}" placeholder="${t(YAZI.ara)}"><label>${t(YAZI.tip)} <select name="tip">${secenek(tipler)}</select></label><label>${t(YAZI.ulke)} <select name="cc">${secenek(ulkeler)}</select></label><p aria-live="polite"><b>${satir.length}</b> ${t(YAZI.proje)}</p></div><ul>${li}</ul></div>`;
}

// <div data-kisaltma></div>: src/data/asrs-kisaltma.txt (kısaltma|açılım|tr|en|de|fr|es|ar|ru), aramalı liste
export function kisaltmaHtml(lang: Lang) {
  const i = Math.max(0, DIL.indexOf(lang as (typeof DIL)[number]));
  const t = (s: string) => s.split('|')[i];
  const satir = fs.readFileSync('src/data/asrs-kisaltma.txt', 'utf8').trim().split('\n').map((x) => x.split('|'));
  const li = satir.map(([k, acilim, ...d]) => {
    // Kısaltma olmayan satırın açılım alanı Türkçedir; yalnız Türkçede gösterilir
    const ac = lang === 'tr' || !/[çğışÇĞİŞ]|standardı|kuralı|analizi|sertifikası/.test(acilim) ? acilim : '';
    return `<li data-ara="${kac([k, ac, d[i]].join(' '))}"><strong dir="ltr">${kac(k)}</strong>${ac ? `<span class="arsiv-yil" dir="auto">${kac(ac)}</span>` : ''}<span>${kac(d[i])}</span></li>`;
  }).join('');
  const ara = t('Kısaltma ya da terim ara|Search abbreviation or term|Abkürzung oder Begriff suchen|Chercher un sigle ou un terme|Buscar sigla o término|ابحث عن اختصار أو مصطلح|Поиск сокращения или термина');
  const ad = t('terim|terms|Begriffe|termes|términos|مصطلحًا|терминов');
  return `<div class="arsiv" data-noix><div class="arsiv-suz"><input type="search" aria-label="${ara}" placeholder="${ara}"><p aria-live="polite"><b>${satir.length}</b> ${ad}</p></div><ul>${li}</ul></div>`;
}
