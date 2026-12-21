// 2026 yılı yapı yaklaşık birim maliyetleri (TL/m², KDV hariç; %15 genel gider ve %10 yüklenici kârı dahil).
// Kaynak: Çevre, Şehircilik ve İklim Değişikliği Bakanlığı tebliği, Resmî Gazete 03.02.2026 sayı 33157 (1 Ocak 2026'dan geçerli).
// Yeni yıl tebliği yayımlanınca: eski yılın tl değerleri ONCEKI'ye taşınır, YIL, RG ve tl güncellenir.
export const YIL = 2026;
export const RG = { tarih: '03.02.2026', sayi: '33157', url: 'https://www.resmigazete.gov.tr/eskiler/2026/02/20260203-5.htm', gecerli: '01.01.2026' };
// Bir önceki yılın bedelleri (Resmî Gazete 31.01.2025, sayı 32799; 1 Ocak 2025'ten geçerli)
export const ONCEKI = { yil: 2025, rg: { tarih: '31.01.2025', sayi: '32799' }, tl: { 'I.A': 2100, 'I.B': 3050, 'I.C': 3300, 'I.D': 3900, 'II.A': 6600, 'II.B': 10200, 'II.C': 12400, 'III.A': 17100, 'III.B': 18200, 'III.C': 19150, 'IV.A': 21500, 'IV.B': 27500, 'IV.C': 32600, 'V.A': 34400, 'V.B': 35600, 'V.C': 39500, 'V.D': 43400, 'V.E': 86250 } as Record<string, number> };
export type Grup = { id: string; tl: number; tr: string; en: string };
export const GRUPLAR: Grup[] = [
  { id: 'I.A', tl: 2600, tr: 'Basit tarımsal yapılar, pergola, 3 m’ye kadar bahçe duvarı, plastik örtülü sera', en: 'Basic farm structures, pergolas, garden walls up to 3 m, plastic-covered greenhouses' },
  { id: 'I.B', tl: 3900, tr: 'Basit ağıl ve küçükbaş barınakları, cam veya sert plastik sera, kaya oyma depolar', en: 'Simple pens and small-livestock shelters, glass or rigid-plastic greenhouses, rock-cut stores' },
  { id: 'I.C', tl: 4200, tr: 'Beton veya kâgir su depoları, büyükbaş ahırları, elektrikli araç şarj istasyonları, istinat duvarları', en: 'Concrete or masonry water tanks, cattle barns, EV charging stations, retaining walls' },
  { id: 'I.D', tl: 4800, tr: 'Güneş enerjisi santralleri', en: 'Solar power plants' },
  { id: 'II.A', tl: 8100, tr: 'İskeleler, genel amaçlı depolar (betonarme, çelik), hayvan barınakları, hayvan pazarları, tarım sanayi yapıları', en: 'Piers, general-purpose warehouses (concrete, steel), animal shelters, livestock markets, agro-industrial buildings' },
  { id: 'II.B', tl: 12500, tr: 'Botanik ve tema parkları, geçici yapılar, spor sahaları, hangarlar, kapalı pazar yerleri', en: 'Botanical and theme parks, temporary structures, sports pitches, hangars, covered markets' },
  { id: 'II.C', tl: 15100, tr: '200 m²’nin altındaki kırsal konutlar, bungalovlar, hal binaları, mezbahalar, hafif sanayi tesisleri', en: 'Rural houses under 200 m², bungalows, produce markets, slaughterhouses, light industrial facilities' },
  { id: 'III.A', tl: 19800, tr: 'Akaryakıt istasyonları, aquaparklar, garajlar, itfaiye binaları, apartman tipi konutlar (üç kat dahil), özelliği olan depolar (soğuk hava, kimyasal), anaokulları', en: 'Fuel stations, aquaparks, garages, fire stations, apartment housing up to and including three storeys, special-purpose warehouses (cold store, chemical), kindergartens' },
  { id: 'III.B', tl: 21050, tr: 'Ambulans istasyonları, aile sağlığı merkezleri, apart oteller, küçük ibadethaneler, ilkokullar, üç katın üzerinde ve 21,50 m’ye kadar (dahil) konutlar, 200 m²’nin altındaki müstakil konutlar', en: 'Ambulance stations, family health centres, aparthotels, small places of worship, primary schools, housing above three storeys and up to and including 21.50 m, detached houses under 200 m²' },
  { id: 'III.C', tl: 23400, tr: 'Diş klinikleri, karakollar, huzurevleri, il otogarları, liseler, yurtlar, 21,50 m’nin üzerinde ve 30,50 m’ye kadar konutlar', en: 'Dental clinics, police stations, care homes, provincial bus terminals, high schools, dormitories, housing over 21.50 m and up to 30.50 m' },
  { id: 'IV.A', tl: 26450, tr: 'Açık cezaevleri, 25.000 m²’nin altındaki AVM’ler, araştırma laboratuvarları, fakülteler, fuar alanları, 1–2 yıldızlı oteller, 30,50 m’nin üzerinde ve 51,50 m’ye kadar konutlar', en: 'Open prisons, shopping centres under 25,000 m², research labs, faculties, exhibition centres, 1–2 star hotels, housing over 30.50 m and up to 51.50 m' },
  { id: 'IV.B', tl: 33900, tr: 'Arşivler, banka binaları, ana postaneler, düğün salonları, büyük okullar, üniversite idari binaları, 51,50 m’nin üzerindeki konutlar', en: 'Archives, bank buildings, main post offices, wedding halls, large schools, university administration buildings, housing over 51.50 m' },
  { id: 'IV.C', tl: 40500, tr: 'Adliyeler, büyük AVM’ler, bakanlık binaları, 200 yataktan az hastaneler, 3 yıldızlı oteller', en: 'Courthouses, large shopping centres, ministry buildings, hospitals with fewer than 200 beds, 3-star hotels' },
  { id: 'V.A', tl: 42350, tr: 'Büyükelçilikler, eğitim hastaneleri, yüksekliği 51,50 m’yi aşan ofisler, karma kullanımlı yapılar, stadyumlar, kampüsler', en: 'Embassies, teaching hospitals, offices over 51.50 m high, mixed-use buildings, stadiums, campuses' },
  { id: 'V.B', tl: 43850, tr: 'Askerî komuta tesisleri, 200 ve üzeri, 400’den az yataklı hastaneler, büyük ibadethaneler, 4 yıldızlı oteller', en: 'Military command facilities, hospitals with 200 to 399 beds, large places of worship, 4-star hotels' },
  { id: 'V.C', tl: 48750, tr: 'Opera ve tiyatro binaları, 400 ve üzeri yataklı hastaneler, kongre merkezleri, müzeler', en: 'Opera and theatre buildings, hospitals with 400 beds or more, congress centres, museums' },
  { id: 'V.D', tl: 53500, tr: 'Havalimanı terminalleri, metro istasyonları, 5 yıldızlı oteller, şehir hastaneleri, yüksek güvenlikli cezaevleri', en: 'Airport terminals, metro stations, 5-star hotels, city hospitals, high-security prisons' },
  { id: 'V.E', tl: 103500, tr: 'Rüzgâr enerjisi santralleri', en: 'Wind power plants' },
];

// Sınıf seçiminde en çok karıştırılan sınırlar
export const SINIRLAR: { tr: [string, string]; en: [string, string]; g: string[] }[] = [
  { g: ['III.A', 'III.B', 'III.C'], tr: ['Apartman', 'Üç kata kadar (üç kat dahil) III.A. Üç katın üzeri ve yüksekliği 21,50 m’ye kadar (dahil) III.B. 21,50 m’den yüksek, 30,50 m’ye kadar III.C.'], en: ['Apartment block', 'Up to and including three storeys: III.A. Above three storeys and up to 21.50 m: III.B. Over 21.50 m and up to 30.50 m: III.C.'] },
  { g: ['IV.C', 'V.B', 'V.C'], tr: ['Hastane', '200’den az yatak IV.C, 200–399 yatak V.B, 400 ve üzeri yatak V.C. 400 yatak V.C’dedir.'], en: ['Hospital', 'Fewer than 200 beds: IV.C. 200 to 399 beds: V.B. 400 beds or more: V.C.'] },
  { g: ['II.A', 'III.A'], tr: ['Depo', 'Genel amaçlı depo II.A. Soğuk hava ve kimyasal madde deposu gibi özelliği olan depo III.A. Raf, makine ve otomasyon bedeli bu tabloda yoktur.'], en: ['Warehouse', 'General-purpose warehouse: II.A. Special-purpose warehouse such as cold storage or chemicals: III.A. Racking, machines and automation are not covered by this table.'] },
];
