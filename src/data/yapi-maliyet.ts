// 2026 yılı yapı yaklaşık birim maliyetleri (TL/m², KDV hariç; %15 genel gider ve %10 yüklenici kârı dahil).
// Kaynak: Çevre, Şehircilik ve İklim Değişikliği Bakanlığı tebliği, Resmî Gazete 03.02.2026 sayı 33157 (1 Ocak 2026'dan geçerli).
// Yeni yıl tebliği yayımlanınca yalnızca YIL, RG ve tl değerleri güncellenir.
export const YIL = 2026;
export const RG = { tarih: '03.02.2026', sayi: '33157' };
export type Grup = { id: string; tl: number; tr: string; en: string };
export const GRUPLAR: Grup[] = [
  { id: 'I.A', tl: 2600, tr: 'Basit tarımsal yapılar, pergola, 3 m’ye kadar bahçe duvarı, plastik örtülü sera', en: 'Basic farm structures, pergolas, garden walls up to 3 m, plastic-covered greenhouses' },
  { id: 'I.B', tl: 3900, tr: 'Basit ağıl ve küçükbaş barınakları, cam veya sert plastik sera, kaya oyma depolar', en: 'Simple pens and small-livestock shelters, glass or rigid-plastic greenhouses, rock-cut stores' },
  { id: 'I.C', tl: 4200, tr: 'Beton veya kâgir su depoları, büyükbaş ahırları, elektrikli araç şarj istasyonları, istinat duvarları', en: 'Concrete or masonry water tanks, cattle barns, EV charging stations, retaining walls' },
  { id: 'I.D', tl: 4800, tr: 'Güneş enerjisi santralleri', en: 'Solar power plants' },
  { id: 'II.A', tl: 8100, tr: 'İskeleler, genel depolar, hayvan barınakları, hayvan pazarları, tarım sanayi yapıları', en: 'Piers, general warehouses, animal shelters, livestock markets, agro-industrial buildings' },
  { id: 'II.B', tl: 12500, tr: 'Botanik ve tema parkları, geçici yapılar, spor sahaları, hangarlar, kapalı pazar yerleri', en: 'Botanical and theme parks, temporary structures, sports pitches, hangars, covered markets' },
  { id: 'II.C', tl: 15100, tr: '200 m²’nin altındaki kırsal konutlar, bungalovlar, hal binaları, mezbahalar, hafif sanayi tesisleri', en: 'Rural houses under 200 m², bungalows, produce markets, slaughterhouses, light industrial facilities' },
  { id: 'III.A', tl: 19800, tr: 'Akaryakıt istasyonları, aquaparklar, garajlar, itfaiye binaları, üç kata kadar konutlar, anaokulları', en: 'Fuel stations, aquaparks, garages, fire stations, housing up to three storeys, kindergartens' },
  { id: 'III.B', tl: 21050, tr: 'Ambulans istasyonları, aile sağlığı merkezleri, apart oteller, küçük ibadethaneler, ilkokullar, yüksekliği 21,50 m’ye kadar konutlar', en: 'Ambulance stations, family health centres, aparthotels, small places of worship, primary schools, housing up to 21.50 m high' },
  { id: 'III.C', tl: 23400, tr: 'Diş klinikleri, karakollar, huzurevleri, il otogarları, liseler, yurtlar', en: 'Dental clinics, police stations, care homes, provincial bus terminals, high schools, dormitories' },
  { id: 'IV.A', tl: 26450, tr: 'Açık cezaevleri, 25.000 m²’nin altındaki AVM’ler, araştırma laboratuvarları, fakülteler, fuar alanları, 1–2 yıldızlı oteller', en: 'Open prisons, shopping centres under 25,000 m², research labs, faculties, exhibition centres, 1–2 star hotels' },
  { id: 'IV.B', tl: 33900, tr: 'Arşivler, banka binaları, ana postaneler, düğün salonları, büyük okullar, üniversite idari binaları', en: 'Archives, bank buildings, main post offices, wedding halls, large schools, university administration buildings' },
  { id: 'IV.C', tl: 40500, tr: 'Adliyeler, büyük AVM’ler, bakanlık binaları, 200 yatağın altındaki hastaneler, 3 yıldızlı oteller', en: 'Courthouses, large shopping centres, ministry buildings, hospitals under 200 beds, 3-star hotels' },
  { id: 'V.A', tl: 42350, tr: 'Büyükelçilikler, eğitim hastaneleri, yüksekliği 51,50 m’yi aşan ofisler, karma kullanımlı yapılar, stadyumlar, kampüsler', en: 'Embassies, teaching hospitals, offices over 51.50 m high, mixed-use buildings, stadiums, campuses' },
  { id: 'V.B', tl: 43850, tr: 'Askerî komuta tesisleri, 200–400 yataklı hastaneler, büyük ibadethaneler, 4 yıldızlı oteller', en: 'Military command facilities, hospitals with 200–400 beds, large places of worship, 4-star hotels' },
  { id: 'V.C', tl: 48750, tr: 'Opera ve tiyatro binaları, 400+ yataklı hastaneler, kongre merkezleri, müzeler', en: 'Opera and theatre buildings, hospitals with 400+ beds, congress centres, museums' },
  { id: 'V.D', tl: 53500, tr: 'Havalimanı terminalleri, metro istasyonları, 5 yıldızlı oteller, şehir hastaneleri, yüksek güvenlikli cezaevleri', en: 'Airport terminals, metro stations, 5-star hotels, city hospitals, high-security prisons' },
  { id: 'V.E', tl: 103500, tr: 'Rüzgâr enerjisi santralleri', en: 'Wind power plants' },
];
