// Mevzuat yazıları: her yönetmelik, standart ve şartname kendi adresinde ayrı bir yazıdır.
// Üstte konu (betonarme, çelik, ASRS…), altında belge türü vardır. Metinler src/data/belge/<dil>.json içindedir.
// Yeni belge: buraya bir satır, 7 dil dosyasına metin, src/i18n.ts → PAIRS içine adres çifti.
import tr from './belge/tr.json';
import en from './belge/en.json';
import de from './belge/de.json';
import fr from './belge/fr.json';
import es from './belge/es.json';
import ar from './belge/ar.json';
import ru from './belge/ru.json';
import { BOLUMLER } from './mevzuat';
import type { Lang } from '../i18n';

export type BelgeMetin = { b: string; s: string; k: string; kp: string[]; bas: string[][]; sa: string[]; gu: string; h: string[]; q: string[][]; n: string[]; e: string[] };
export type Konu = { id: string; ad: [string, string] };
export const MEVZUAT_KONU: Konu[] = [
  { id: 'betonarme', ad: ['Betonarme ve deprem', 'Concrete and earthquake'] },
  { id: 'celik', ad: ['Çelik yapılar', 'Steel structures'] },
  { id: 'asrs', ad: ['ASRS ve raf', 'ASRS and racking'] },
  { id: 'yangin', ad: ['Yangın ve yalıtım', 'Fire and waterproofing'] },
  { id: 'imar', ad: ['İmar ve sözleşme', 'Zoning and contracts'] },
];
export const TUR: Record<'yonetmelik' | 'standart' | 'sartname', [string, string]> = { yonetmelik: ['Yönetmelik', 'Regulation'], standart: ['Standart', 'Standard'], sartname: ['Şartname', 'Specification'] };
export type Belge = { id: string; konu: string; tur: keyof typeof TUR; slug: [string, string]; kayit: string; gorsel: string; terim: string[]; yazi: string[] };
export const BELGELER: Belge[] = [
  { id: 'tbdy', konu: 'betonarme', tur: 'yonetmelik', slug: ['tbdy-2018-deprem-yonetmeligi', 'tbdy-2018-earthquake-code'], kayit: 'Türkiye Bina Deprem Yönetmeliği (TBDY 2018)', gorsel: 'beton-dokumu-oncesi-kontrol-listesi', terim: ['grobeton', 'iksa', 'paspayi', 'hazir-beton'], yazi: ['beton-dokumu-oncesi-kontrol-listesi', 'sicak-ve-soguk-havada-beton', 'kalip-metraji-iki-olcum-kurali'] },
  { id: 'ts500', konu: 'betonarme', tur: 'standart', slug: ['ts-500-betonarme-standardi', 'ts-500-concrete-standard'], kayit: 'TS 500', gorsel: 'kalip-metraji-iki-olcum-kurali', terim: ['paspayi', 'hazir-beton', 'grobeton', 'metraj'], yazi: ['beton-dokumu-oncesi-kontrol-listesi', 'kalip-metraji-iki-olcum-kurali', 'metraj-cikarirken-dogruluk'] },
  { id: 'celik-yon', konu: 'celik', tur: 'yonetmelik', slug: ['celik-yapilar-yonetmeligi', 'steel-structures-regulation'], kayit: 'Çelik Yapıların Tasarım, Hesap ve Yapım Esaslarına Dair Yönetmelik', gorsel: 'montaj-teklifi-karsilastirma', terim: ['yapi-celigi', 'civata', 'grout', 'kimyasal-ankraj'], yazi: ['montaj-teklifi-karsilastirma', 'otomatik-depo-raf-celigi', 'otomatik-depo-santiye-montaji'] },
  { id: 'fem9221', konu: 'asrs', tur: 'standart', slug: ['fem-9221-istif-makinesi', 'fem-9221-stacker-crane'], kayit: 'FEM 9.221 (1981)', gorsel: 'montaj-teklifi-karsilastirma', terim: ['asrs', 'selektif-raf', 'raf-tasiyicili'], yazi: ['otomatik-depo-raf-celigi', 'otomatik-depo-santiye-montaji', 'montaj-teklifi-karsilastirma'] },
  { id: 'fem9222', konu: 'asrs', tur: 'standart', slug: ['fem-9222-kabul-ve-kullanilabilirlik', 'fem-9222-acceptance-availability'], kayit: 'FEM 9.222 (1989)', gorsel: 'asrs-yatirimi-geri-donus-suresi', terim: ['asrs', 'selektif-raf', 'raf-tasiyicili'], yazi: ['asrs-standartlari-fem-en-rehberi', 'asrs-nedir', 'otomatik-depo-santiye-montaji'] },
  { id: 'fem9311', konu: 'asrs', tur: 'standart', slug: ['fem-9311-istif-makinesi-celik-yapisi', 'fem-9311-crane-structure'], kayit: 'FEM 9.311 (1978)', gorsel: 'montaj-teklifi-karsilastirma', terim: ['asrs', 'selektif-raf', 'raf-tasiyicili'], yazi: ['asrs-standartlari-fem-en-rehberi', 'asrs-nedir', 'otomatik-depo-santiye-montaji'] },
  { id: 'fem9512', konu: 'asrs', tur: 'standart', slug: ['fem-9512-mekanizma-sinifi', 'fem-9512-mechanism-classes'], kayit: 'FEM 9.512 (1997)', gorsel: 'asrs-nedir', terim: ['asrs', 'selektif-raf', 'raf-tasiyicili'], yazi: ['asrs-standartlari-fem-en-rehberi', 'asrs-nedir', 'otomatik-depo-santiye-montaji'] },
  { id: 'fem9754', konu: 'asrs', tur: 'standart', slug: ['fem-9754-mini-load-emniyet-kurallari', 'fem-9754-miniload-safety'], kayit: 'FEM 9.754 (1988)', gorsel: 'depo-raf-sistemleri-cesitleri', terim: ['asrs', 'selektif-raf', 'raf-tasiyicili'], yazi: ['asrs-standartlari-fem-en-rehberi', 'asrs-nedir', 'otomatik-depo-santiye-montaji'] },
  { id: 'fem9832', konu: 'asrs', tur: 'standart', slug: ['fem-9832-mini-load-toleranslari', 'fem-9832-miniload-tolerances'], kayit: 'FEM 9.832 (2001)', gorsel: 'asrs-standartlari-fem-en-rehberi', terim: ['asrs', 'selektif-raf', 'raf-tasiyicili'], yazi: ['asrs-standartlari-fem-en-rehberi', 'asrs-nedir', 'otomatik-depo-santiye-montaji'] },
  { id: 'fem9871', konu: 'asrs', tur: 'standart', slug: ['fem-9871-kontrol-defteri', 'fem-9871-logbook'], kayit: 'FEM 9.871 (1997)', gorsel: 'montaj-teklifi-karsilastirma', terim: ['asrs', 'selektif-raf', 'raf-tasiyicili'], yazi: ['asrs-standartlari-fem-en-rehberi', 'asrs-nedir', 'otomatik-depo-santiye-montaji'] },
  { id: 'fem9881', konu: 'asrs', tur: 'standart', slug: ['fem-9881-tahrik-secimi', 'fem-9881-drive-selection'], kayit: 'FEM 9.881 (2000)', gorsel: 'asrs-nedir', terim: ['asrs', 'selektif-raf', 'raf-tasiyicili'], yazi: ['asrs-standartlari-fem-en-rehberi', 'asrs-nedir', 'otomatik-depo-santiye-montaji'] },
  { id: 'yangin', konu: 'yangin', tur: 'yonetmelik', slug: ['yangin-yonetmeligi', 'fire-protection-regulation'], kayit: 'Binaların Yangından Korunması Hakkında Yönetmelik', gorsel: 'teknik-ofis-nedir', terim: ['yapi-ruhsati', 'iskan', 'yapi-denetim'], yazi: ['imar-yonetmeligi-degisikligi-2027', 'dokuman-kontrolu-ve-revizyon-yonetimi', 'taseron-sozlesmesinde-teknik-ofis-kontrolu'] },
  { id: 'su-yalitimi', konu: 'yangin', tur: 'yonetmelik', slug: ['su-yalitimi-yonetmeligi', 'waterproofing-regulation'], kayit: 'Binalarda Su Yalıtımı Yönetmeliği', gorsel: 'beton-dokumu-oncesi-kontrol-listesi', terim: ['su-yalitimi', 'grobeton', 'iksa'], yazi: ['beton-dokumu-oncesi-kontrol-listesi', 'ek-is-ve-yeni-birim-fiyat', 'metraj-cikarirken-dogruluk'] },
  { id: 'imar', konu: 'imar', tur: 'yonetmelik', slug: ['planli-alanlar-imar-yonetmeligi', 'zoning-regulation'], kayit: 'Planlı Alanlar İmar Yönetmeliği', gorsel: 'teknik-ofis-nedir', terim: ['emsal', 'yapi-ruhsati', 'iskan', 'cekme-mesafesi'], yazi: ['imar-yonetmeligi-degisikligi-2027', 'is-programi-ve-kritik-yol', 'yapi-yaklasik-birim-maliyetleri-2026'] },
  { id: 'yapi-denetimi', konu: 'imar', tur: 'yonetmelik', slug: ['yapi-denetimi-yonetmeligi', 'building-inspection-regulation'], kayit: 'Yapı Denetimi Uygulama Yönetmeliği', gorsel: 'beton-dokumu-oncesi-kontrol-listesi', terim: ['yapi-denetim', 'yapi-ruhsati', 'iskan', 'hazir-beton'], yazi: ['beton-dokumu-oncesi-kontrol-listesi', 'gunluk-santiye-raporu-nasil-yazilir', 'santiye-sefi-nedir'] },
  { id: 'yigs', konu: 'imar', tur: 'sartname', slug: ['yapim-isleri-genel-sartnamesi', 'general-conditions-construction'], kayit: 'Yapım İşleri Genel Şartnamesi', gorsel: 'teknik-ofis-nedir', terim: ['hakedis', 'kesin-hesap', 'gecici-kabul', 'metraj'], yazi: ['hakedis-hazirlarken-yapilan-7-hata', 'ek-is-ve-yeni-birim-fiyat', 'is-programi-ve-kritik-yol'] },
  { id: 'ilb-statik', konu: 'betonarme', tur: 'sartname', slug: ['ilbank-statik-betonarme-sartnamesi', 'ilbank-structural-design-specification'], kayit: 'İLBANK: statik ve betonarme proje şartnamesi', gorsel: 'kalip-metraji-iki-olcum-kurali', terim: ['paspayi', 'hazir-beton', 'grobeton', 'metraj'], yazi: ['beton-dokumu-oncesi-kontrol-listesi', 'kalip-metraji-iki-olcum-kurali', 'sicak-ve-soguk-havada-beton'] },
  { id: 'ilb-zemin', konu: 'betonarme', tur: 'sartname', slug: ['ilbank-zemin-etut-sartnamesi', 'ilbank-soil-investigation-specification'], kayit: 'İLBANK: zemin etüt teknik şartnamesi', gorsel: 'beton-dokumu-oncesi-kontrol-listesi', terim: ['iksa', 'grobeton', 'metraj'], yazi: ['beton-dokumu-oncesi-kontrol-listesi', 'gunluk-santiye-raporu-nasil-yazilir', 'ek-is-ve-yeni-birim-fiyat'] },
  { id: 'ilb-mimari', konu: 'imar', tur: 'sartname', slug: ['ilbank-mimari-proje-sartnamesi', 'ilbank-architectural-design-specification'], kayit: 'İLBANK: mimari proje şartnamesi', gorsel: 'teknik-ofis-nedir', terim: ['metraj', 'yapi-ruhsati', 'iskan'], yazi: ['teknik-ofis-nedir', 'dokuman-kontrolu-ve-revizyon-yonetimi', 'metraj-cikarirken-dogruluk'] },
  { id: 'ilb-elektrik', konu: 'imar', tur: 'sartname', slug: ['ilbank-elektrik-otomasyon-sartnamesi', 'ilbank-electrical-automation-specification'], kayit: 'İLBANK: elektrik ve otomasyon proje şartnamesi', gorsel: 'teknik-ofis-nedir', terim: ['metraj', 'gecici-kabul', 'hakedis'], yazi: ['teknik-ofis-nedir', 'dokuman-kontrolu-ve-revizyon-yonetimi', 'metraj-cikarirken-dogruluk'] },
];
const METIN = { tr, en, de, fr, es, ar, ru } as unknown as Record<Lang, Record<string, BelgeMetin>>;
export const belgeMetin = (b: Belge, lang: Lang) => METIN[lang][b.id];
export const belgeYol = (b: Belge) => `/mevzuat/${b.slug[0]}`;
export const belgeKayit = (b: Belge) => BOLUMLER.flatMap((x) => x.gruplar.flatMap((g) => g.kayit)).find((k) => k.ad[0] === b.kayit)!;
