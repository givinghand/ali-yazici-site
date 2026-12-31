import OTO from './otomatik.json' with { type: 'json' };
// Yazı kategorileri. 2 ana başlık vardır: Proje Yönetimi ve Şantiye Yönetimi. Her yazı bunların bir alt konusuna yerleşir;
// gerekirse ikinci ana başlıkta da listelenir. Ara başlık (ince işler gibi) ve yapı türü süzgeci kullanılmaz.
// Adlar en çok 2 kelimedir. Yazısı olmayan alt konu sitede görünmez; ilk yazı eklenince kendiliğinden çıkar.
// Adreslerin İngilizcesi adresler.ts → KONU_EN; öbür dillerin metni src/data/i18n/<dil>.json.
export type Metin = { ad: string; kisa: string; soz: string };
export type Kategori = { id: string; yol: string; tr: Metin; en: Metin; alt: [string, string, string][]; araclar: string[]; sablonlar: string[] };

export const KONULAR: Kategori[] = [
  { id: 'proje', yol: 'proje-yonetimi',
    tr: { ad: 'Proje Yönetimi', kisa: 'Proje Yönetimi', soz: 'Planlama, maliyet, metraj, ihale, sözleşme ve hakediş üzerine örnek hesaplı yazılar.' },
    en: { ad: 'Project Management', kisa: 'Project Management', soz: 'Posts with worked examples on planning, cost, take-off, tenders, contracts and progress payments.' },
    alt: [
      ['genel', 'Genel', 'Fundamentals'],
      ['planlama', 'Planlama', 'Planning'],
      ['maliyet', 'Maliyet', 'Cost'],
      ['metraj', 'Metraj', 'Take-off'],
      ['ihale', 'İhale', 'Tenders'],
      ['sozlesme', 'Sözleşme', 'Contracts'],
      ['hakedis', 'Hakediş', 'Progress payments'],
      ['dokuman', 'Dokümanlar', 'Documents'],
    ],
    araclar: ['fiyat-farki', 'yapi-yaklasik-maliyet'], sablonlar: ['hakedis-icmal-sablonu', 'metraj-cetveli-sablonu', 'birim-fiyat-analizi-sablonu'] },
  { id: 'santiye', yol: 'santiye-yonetimi',
    tr: { ad: 'Şantiye Yönetimi', kisa: 'Şantiye Yönetimi', soz: 'Saha düzeni ve yapım işleri: betonarmeden yalıtıma, sıvadan otomatik depoya uygulama yazıları.' },
    en: { ad: 'Site Management', kisa: 'Site Management', soz: 'Practical posts on running a site and on each trade, from reinforced concrete and waterproofing to automated warehouses.' },
    alt: [
      ['yonetim', 'Saha düzeni', 'Site setup'],
      ['ekip', 'Taşeron', 'Subcontractors'],
      ['malzeme', 'Malzeme', 'Supplies'],
      ['kalite', 'Kalite', 'Quality'],
      ['betonarme', 'Betonarme', 'Reinforced concrete'],
      ['celik', 'Çelik', 'Steel'],
      ['duvar', 'Duvar', 'Masonry'],
      ['cati', 'Çatı', 'Roofing'],
      ['yalitim', 'Yalıtım', 'Insulation'],
      ['tesisat', 'Tesisat', 'Services'],
      ['siva', 'Sıva, boya', 'Plaster, paint'],
      ['kaplama', 'Kaplama', 'Flooring'],
      ['pencere', 'Pencere', 'Windows'],
      ['asrs', 'Otomatik depo', 'Automated warehouses'],
    ],
    araclar: ['kaba-yapi-maliyet', 'yapi-denetim-bedeli', 'asrs-anahtar-teslim'], sablonlar: ['gunluk-santiye-raporu-sablonu', 'beton-dokum-onay-formu', 'eksik-kusur-listesi'] },
];
// Kaldırılan eski kategori adresleri yeni sayfaya yönlenir: eski yol → yeni ana başlık#alt
export const ESKI_KONU: Record<string, [string, string]> = {
  'teknik-ofis-proje-yonetimi': ['proje', ''], santiye: ['santiye', ''], betonarme: ['santiye', 'betonarme'], 'celik-yapi': ['santiye', 'celik'], asrs: ['santiye', 'asrs'], konut: ['santiye', ''], endustriyel: ['santiye', 'asrs'],
};
// Konusu olmayan yazılar (site duyuruları): yalnız bütün yazılar listesinde görünür
export const DUYURU: [string, string] = ['Duyuru', 'Announcement'];

// Yazının Türkçe adı → yerleri. 'konu/alt' yazının konusudur; ilk yazılan ana konudur, kartta o görünür.
// Yeni yazı eklenince buraya da eklenir; eklenmezse derleme durur.
export const YERLER: Record<string, string[]> = {
  'merhaba': [],
  // Proje Yönetimi
  'teknik-ofis-nedir': ['proje/genel'],
  'is-programi-ve-kritik-yol': ['proje/planlama'],
  'kazanilmis-deger-analizi': ['proje/planlama'],
  'nakit-akisi-ve-s-egrisi': ['proje/planlama'],
  'metraj-cikarirken-dogruluk': ['proje/metraj'],
  'kalip-metraji-iki-olcum-kurali': ['proje/metraj', 'santiye/betonarme'],
  'bim-ile-metraj-ve-5d-maliyet': ['proje/metraj'],
  'montaj-teklifi-karsilastirma': ['proje/ihale', 'santiye/celik'],
  'birim-fiyat-analizi-nasil-yapilir': ['proje/maliyet'],
  'yapi-yaklasik-birim-maliyetleri-2026': ['proje/maliyet'],
  'kaba-insaat-yapi-yaklasik-maliyet-farki': ['proje/maliyet', 'santiye/betonarme'],
  'taseron-sozlesmesinde-teknik-ofis-kontrolu': ['proje/sozlesme'],
  'ek-is-ve-yeni-birim-fiyat': ['proje/sozlesme'],
  'hakedis-nedir': ['proje/hakedis'],
  'hakedis-hazirlarken-yapilan-7-hata': ['proje/hakedis'],
  'hakedis-ve-tahsilat-tarihleri': ['proje/hakedis'],
  'hakedis-ingilizce-karsiligi': ['proje/hakedis'],
  'fiyat-farki-nasil-hesaplanir': ['proje/hakedis'],
  'dokuman-kontrolu-ve-revizyon-yonetimi': ['proje/dokuman'],
  // Şantiye Yönetimi
  'santiye-sefi-nedir': ['santiye/yonetim'],
  'gunluk-santiye-raporu-nasil-yazilir': ['santiye/yonetim'],
  'yeni-zelanda-ve-turkiye-santiye-kulturu': ['santiye/yonetim'],
  'santiye-taseron-yonetim-proseduru': ['santiye/ekip', 'proje/sozlesme'],
  'vinc-beklemesi-ve-ekip': ['santiye/ekip', 'proje/planlama'],
  'santiye-envanter-takibi': ['santiye/malzeme'],
  'kesin-hesap-ve-kabul-sureci': ['santiye/kalite', 'proje/hakedis'],
  // Betonarme
  'beton-dokumu-oncesi-kontrol-listesi': ['santiye/betonarme'],
  // Çelik yapılar
  'eksik-parca-ve-raf-modulu': ['santiye/celik'],
  // Otomatik depo
  'akilli-depo-sistemleri-tipleri': ['santiye/asrs'],
  'istif-makinesi-parcalari': ['santiye/asrs'],
  'robotlu-kutu-depolama': ['santiye/asrs'],
  'dikey-depolama-asansoru': ['santiye/asrs'],
  'turkiye-otomatik-depo-projeleri': ['santiye/asrs'],
  'otomatik-depo-firmalari': ['santiye/asrs'],
  'otomatik-depo-onculeri': ['santiye/asrs'],
  'otomatik-depo-proje-adimlari': ['santiye/asrs'],
  'otomatik-depo-proje-arsivi': ['santiye/asrs'],
  'otomatik-depo-kisaltmalari': ['santiye/asrs'],
  'otomatik-depo-imalati': ['santiye/asrs'],
  'otomatik-depo-santiye-montaji': ['santiye/asrs'],
  'otomatik-depo-bakimi': ['santiye/asrs'],
  'otomatik-depo-ihalesi': ['santiye/asrs'],
  'otomatik-depo-tasarimi': ['santiye/asrs'],
  'depo-otomasyonunda-yeni-teknolojiler': ['santiye/asrs'],
  'otomatik-depo-tarihi': ['santiye/asrs'],
  'asrs-nedir': ['santiye/asrs'],
  'depo-raf-sistemleri-cesitleri': ['santiye/asrs'],
  'asrs-palet-istif-makineli': ['santiye/asrs'],
  'asrs-raf-tasiyicili-depo': ['santiye/asrs'],
  'asrs-mini-load': ['santiye/asrs'],
  'asrs-tepsili-depo': ['santiye/asrs'],
  'asrs-mekikli-depo': ['santiye/asrs'],
  'asrs-standartlari-fem-en-rehberi': ['santiye/asrs'],
  'asrs-depo-maliyetini-ne-belirler': ['santiye/asrs'],
  'asrs-yatirimi-geri-donus-suresi': ['santiye/asrs'],
  'fat-ve-sat-tekrar-test': ['santiye/asrs'],
  'asrs-testinde-durus-kaydi': ['santiye/asrs'],
  'wms-wcs-plc-palet-izi': ['santiye/asrs'],
  'ev-yapim-asamalari': ['santiye/yonetim', 'proje/planlama'],
  'santiye-kurulumu-nasil-yapilir': ['santiye/yonetim'],
  'bodrum-su-yalitimi-ve-drenaj': ['santiye/yalitim'],
  'demir-kontrolu-nasil-yapilir': ['santiye/betonarme'],
  'sicak-ve-soguk-havada-beton': ['santiye/betonarme'],
  'duvar-nasil-orulur': ['santiye/duvar'],
  'cati-cesitleri-ve-egim-hesabi': ['santiye/cati'],
  'ev-elektrik-ve-su-tesisati': ['santiye/tesisat'],
  'alci-siva-ve-boya-sirasi': ['santiye/siva'],
  'sap-kac-cm-kac-gunde-kurur': ['santiye/kaplama'],
  'banyo-su-yalitimi-nasil-yapilir': ['santiye/yalitim'],
  'seramik-nasil-dosenir': ['santiye/kaplama'],
  'laminat-mi-lamine-parke-mi': ['santiye/kaplama'],
  'yerden-isitma-mi-petek-mi': ['santiye/tesisat'],
  'pvc-mi-aluminyum-pencere-mi': ['santiye/pencere'],
  'mantolama-nasil-yapilir': ['santiye/yalitim'],
  'endustriyel-zemin-betonu': ['santiye/betonarme'],
  'daire-teslim-alirken-kontrol-listesi': ['santiye/kalite'],
  ...Object.fromEntries((OTO.yazilar as { slug: string; yer: string }[]).map((y) => [y.slug, [y.yer]])),
};
