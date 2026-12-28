// Yazı kategorileri. Her yazı bir ana konuya ve onun bir alt konusuna yerleşir; gerekirse başka konularda da listelenir.
// Yapı türü (konut, endüstriyel) konudan bağımsız ikinci süzgeçtir; her yapıya uyan yazıda yazılmaz.
// Yazısı olmayan alt konu sitede görünmez; ilk yazı eklenince kendiliğinden çıkar.
// Adreslerin İngilizcesi adresler.ts → KONU_EN; öbür dillerin metni src/data/i18n/<dil>.json.
export type Metin = { ad: string; kisa: string; soz: string };
export type Kategori = { id: string; yol: string; tr: Metin; en: Metin; alt: [string, string, string][]; araclar: string[]; sablonlar: string[] };

export const KONULAR: Kategori[] = [
  { id: 'teknik-ofis', yol: 'teknik-ofis-proje-yonetimi',
    tr: { ad: 'Teknik ofis ve proje yönetimi', kisa: 'Teknik ofis', soz: 'Metraj, teklif, sözleşme, iş programı, maliyet kontrolü ve hakediş üzerine örnek hesaplı yazılar.' },
    en: { ad: 'Technical office and project management', kisa: 'Technical office', soz: 'Posts with worked examples on take-off, bids, contracts, scheduling, cost control and progress payments.' },
    alt: [
      ['yonetim', 'Proje yönetimi', 'Project management'],
      ['planlama', 'İş programı ve ilerleme', 'Scheduling and progress'],
      ['metraj', 'Metraj ve keşif', 'Quantity take-off'],
      ['ihale', 'İhale ve teklif', 'Tenders and bids'],
      ['maliyet', 'Maliyet ve birim fiyat', 'Cost and unit rates'],
      ['sozlesme', 'Sözleşme ve ek iş', 'Contracts and variations'],
      ['hakedis', 'Hakediş ve ödeme', 'Progress payments'],
      ['dokuman', 'Doküman yönetimi', 'Document control'],
    ],
    araclar: ['fiyat-farki', 'yapi-yaklasik-maliyet'], sablonlar: ['hakedis-icmal-sablonu', 'metraj-cetveli-sablonu', 'birim-fiyat-analizi-sablonu'] },
  { id: 'santiye', yol: 'santiye',
    tr: { ad: 'Şantiye', kisa: 'Şantiye', soz: 'Saha yönetimi, taşeron takibi, malzeme, günlük kayıt ve kalite kontrolü üzerine uygulama yazıları.' },
    en: { ad: 'Construction site', kisa: 'Construction site', soz: 'Practical posts on site management, subcontractors, materials, daily records and quality control.' },
    alt: [
      ['yonetim', 'Saha yönetimi ve günlük kayıt', 'Site management and daily records'],
      ['ekip', 'Taşeron ve ekip', 'Subcontractors and crews'],
      ['malzeme', 'Malzeme ve ekipman', 'Materials and equipment'],
      ['kalite', 'Kalite kontrol ve kabul', 'Quality control and acceptance'],
    ],
    araclar: [], sablonlar: ['gunluk-santiye-raporu-sablonu', 'beton-dokum-onay-formu', 'eksik-kusur-listesi'] },
  { id: 'betonarme', yol: 'betonarme',
    tr: { ad: 'Betonarme', kisa: 'Betonarme', soz: 'Betonarme yapılarda kalıp, donatı ve beton dökümü kontrolleri, metraj ve kaba yapı maliyeti.' },
    en: { ad: 'Reinforced concrete', kisa: 'Reinforced concrete', soz: 'Formwork, reinforcement and concrete pour checks, measurement and frame cost for reinforced concrete structures.' },
    alt: [
      ['yonetmelik', 'Yönetmelik ve standartlar', 'Codes and standards'],
      ['tasarim', 'Tasarım esasları', 'Design principles'],
      ['imalat', 'Kalıp, donatı ve beton', 'Formwork, rebar and concrete'],
      ['maliyet', 'Metraj ve maliyet', 'Quantities and cost'],
    ],
    araclar: ['kaba-yapi-maliyet'], sablonlar: ['beton-dokum-onay-formu', 'metraj-cetveli-sablonu'] },
  { id: 'celik', yol: 'celik-yapi',
    tr: { ad: 'Çelik yapılar', kisa: 'Çelik', soz: 'Çelik montaj teklifleri, sevkiyat ve eksik parça takibi, raf taşıyıcılı çelik yapılar.' },
    en: { ad: 'Steel structures', kisa: 'Steel', soz: 'Steel erection quotes, delivery and missing-part tracking, and rack-supported steel buildings.' },
    alt: [
      ['yonetmelik', 'Yönetmelik ve standartlar', 'Codes and standards'],
      ['tasarim', 'Tasarım esasları', 'Design principles'],
      ['montaj', 'İmalat ve montaj', 'Fabrication and erection'],
      ['maliyet', 'Teklif ve maliyet', 'Quotes and cost'],
    ],
    araclar: [], sablonlar: [] },
  { id: 'asrs', yol: 'asrs',
    tr: { ad: 'ASRS ve otomatik depo', kisa: 'ASRS', soz: 'Otomatik depo tipleri, tasarım esasları, FEM ve EN standartları, yatırım maliyeti ve devreye alma.' },
    en: { ad: 'ASRS and automated warehouses', kisa: 'ASRS', soz: 'Automated warehouse types, design principles, FEM and EN standards, investment cost and commissioning.' },
    alt: [
      ['temel', 'Temel bilgiler', 'Basics'],
      ['tasarim', 'Tasarım esasları', 'Design principles'],
      ['standart', 'Standartlar (FEM, EN)', 'Standards (FEM, EN)'],
      ['maliyet', 'Maliyet ve yatırım', 'Cost and investment'],
      ['montaj', 'Montaj, test ve devreye alma', 'Installation, testing and commissioning'],
    ],
    araclar: ['asrs-anahtar-teslim'], sablonlar: [] },
];
export const YAPILAR: Kategori[] = [
  { id: 'konut', yol: 'konut',
    tr: { ad: 'Konut projeleri', kisa: 'Konut', soz: 'Ev, apartman ve konut projelerinde maliyet, denetim ve saha uygulamaları.' },
    en: { ad: 'Residential projects', kisa: 'Residential', soz: 'Cost, inspections and site practice for houses, apartment buildings and housing projects.' },
    alt: [], araclar: ['yapi-yaklasik-maliyet', 'kaba-yapi-maliyet', 'yapi-denetim-bedeli'], sablonlar: [] },
  { id: 'endustriyel', yol: 'endustriyel',
    tr: { ad: 'Endüstriyel projeler', kisa: 'Endüstriyel', soz: 'Depo ve endüstriyel yapılarda tasarım, çelik montaj, maliyet ve devreye alma.' },
    en: { ad: 'Industrial projects', kisa: 'Industrial', soz: 'Design, steel erection, cost and commissioning for warehouses and industrial buildings.' },
    alt: [], araclar: ['asrs-anahtar-teslim'], sablonlar: [] },
];
// Konusu olmayan yazılar (site duyuruları): yalnız bütün yazılar listesinde görünür
export const DUYURU: [string, string] = ['Duyuru', 'Announcement'];

// Yazının Türkçe adı → yerleri. 'konu/alt' yazının konusudur; ilk yazılan ana konudur, kartta o görünür.
// 'konut' ve 'endustriyel' yapı türüdür. Yeni yazı eklenince buraya da eklenir; eklenmezse derleme durur.
export const YERLER: Record<string, string[]> = {
  'merhaba': [],
  // Teknik ofis ve proje yönetimi
  'teknik-ofis-nedir': ['teknik-ofis/yonetim'],
  'is-programi-ve-kritik-yol': ['teknik-ofis/planlama'],
  'kazanilmis-deger-analizi': ['teknik-ofis/planlama'],
  'nakit-akisi-ve-s-egrisi': ['teknik-ofis/planlama'],
  'metraj-cikarirken-dogruluk': ['teknik-ofis/metraj'],
  'kalip-metraji-iki-olcum-kurali': ['teknik-ofis/metraj', 'betonarme/maliyet'],
  'bim-ile-metraj-ve-5d-maliyet': ['teknik-ofis/metraj', 'betonarme/maliyet'],
  'montaj-teklifi-karsilastirma': ['teknik-ofis/ihale', 'celik/maliyet', 'endustriyel'],
  'birim-fiyat-analizi-nasil-yapilir': ['teknik-ofis/maliyet'],
  'yapi-yaklasik-birim-maliyetleri-2026': ['teknik-ofis/maliyet', 'konut'],
  'kaba-insaat-yapi-yaklasik-maliyet-farki': ['betonarme/maliyet', 'teknik-ofis/maliyet', 'konut'],
  'taseron-sozlesmesinde-teknik-ofis-kontrolu': ['teknik-ofis/sozlesme'],
  'ek-is-ve-yeni-birim-fiyat': ['teknik-ofis/sozlesme'],
  'hakedis-nedir': ['teknik-ofis/hakedis'],
  'hakedis-hazirlarken-yapilan-7-hata': ['teknik-ofis/hakedis'],
  'hakedis-ve-tahsilat-tarihleri': ['teknik-ofis/hakedis'],
  'hakedis-ingilizce-karsiligi': ['teknik-ofis/hakedis'],
  'fiyat-farki-nasil-hesaplanir': ['teknik-ofis/hakedis'],
  'dokuman-kontrolu-ve-revizyon-yonetimi': ['teknik-ofis/dokuman'],
  // Şantiye
  'santiye-sefi-nedir': ['santiye/yonetim'],
  'gunluk-santiye-raporu-nasil-yazilir': ['santiye/yonetim'],
  'yeni-zelanda-ve-turkiye-santiye-kulturu': ['santiye/yonetim', 'konut'],
  'santiye-taseron-yonetim-proseduru': ['santiye/ekip', 'teknik-ofis/sozlesme'],
  'vinc-beklemesi-ve-ekip': ['santiye/ekip', 'teknik-ofis/planlama'],
  'santiye-envanter-takibi': ['santiye/malzeme', 'celik/montaj', 'asrs/montaj', 'endustriyel'],
  'kesin-hesap-ve-kabul-sureci': ['santiye/kalite', 'teknik-ofis/hakedis'],
  // Betonarme
  'beton-dokumu-oncesi-kontrol-listesi': ['betonarme/imalat', 'santiye/kalite'],
  // Çelik yapılar
  'eksik-parca-ve-raf-modulu': ['celik/montaj', 'asrs/montaj', 'santiye/malzeme', 'endustriyel'],
  // ASRS ve otomatik depo
  'asrs-nedir': ['asrs/temel', 'endustriyel'],
  'depo-raf-sistemleri-cesitleri': ['asrs/temel', 'endustriyel'],
  'asrs-palet-istif-makineli': ['asrs/tasarim', 'endustriyel'],
  'asrs-raf-tasiyicili-depo': ['asrs/tasarim', 'celik/tasarim', 'endustriyel'],
  'asrs-mini-load': ['asrs/tasarim', 'endustriyel'],
  'asrs-tepsili-depo': ['asrs/tasarim', 'endustriyel'],
  'asrs-mekikli-depo': ['asrs/tasarim', 'endustriyel'],
  'asrs-standartlari-fem-en-rehberi': ['asrs/standart', 'endustriyel'],
  'asrs-depo-maliyetini-ne-belirler': ['asrs/maliyet', 'endustriyel'],
  'asrs-yatirimi-geri-donus-suresi': ['asrs/maliyet', 'endustriyel'],
  'fat-ve-sat-tekrar-test': ['asrs/montaj', 'endustriyel'],
  'asrs-testinde-durus-kaydi': ['asrs/montaj', 'endustriyel'],
  'wms-wcs-plc-palet-izi': ['asrs/montaj', 'endustriyel'],
};
