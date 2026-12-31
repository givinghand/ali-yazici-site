// Mevzuat sayfasının kayıtları: yönetmelik, standart ve şartname bağlantıları.
// Dosyalar sitede tutulmaz, yayımlayan kurumun adresine bağlanır. Her metin [Türkçe, İngilizce] çiftidir.
export type Cift = [string, string];
// tur: pdf = ücretsiz dosya, sayfa = resmî sayfa, ucretli = satın alınır
export type Kayit = { ad: Cift; asil?: string; acik: Cift; kurum: Cift; h: string; tur: 'pdf' | 'doc' | 'sayfa' | 'ucretli' };
export type Grup = { id: string; ad: Cift; not?: Cift; kayit: Kayit[] };
export type Bolum = { id: string; ad: Cift; gruplar: Grup[] };

export const KONTROL_TARIHI = '2026-12-31';

const CSB: Cift = ['Çevre, Şehircilik ve İklim Değişikliği Bakanlığı', 'Ministry of Environment, Urbanisation and Climate Change'];
const MBS: Cift = ['Mevzuat Bilgi Sistemi', 'Official legislation database'];
const RG: Cift = ['Resmî Gazete', 'Official Gazette'];
const YFK: Cift = ['Yüksek Fen Kurulu', 'High Technical Board'];
const ILB: Cift = ['İLBANK', 'İLBANK'];
const FEM: Cift = ['FEM (Avrupa Malzeme Taşıma Federasyonu)', 'FEM (European Materials Handling Federation)'];
const TSE: Cift = ['Türk Standardları Enstitüsü', 'Turkish Standards Institution'];
const TSE_AL = 'https://www.tse.org.tr/sss/standart-pdf-veya-basili-kitapcik-olarak-satin-almak-istiyorum-nasil-satin-alabilirim/';
const mbs = (no: number) => `https://www.mevzuat.gov.tr/File/GeneratePdf?mevzuatNo=${no}&mevzuatTur=KurumVeKurulusYonetmeligi&mevzuatTertip=5`;
const csb = (p: string) => `https://webdosya.csb.gov.tr/${p}`;
const ilb = (p: string) => `https://www.ilbank.gov.tr/storage/uploads/files/${p}.pdf`;
const fem = (p: string) => `https://www.fem-eur.com/wp-content/uploads/2016/03/${p}.pdf`;
const ts = (ad: string, acik: Cift): Kayit => ({ ad: [ad, ad], acik, kurum: TSE, h: TSE_AL, tur: 'ucretli' });
const femK = (no: string, yil: number, acik: Cift): Kayit => ({ ad: [`FEM ${no} (${yil})`, `FEM ${no} (${yil})`], acik, kurum: FEM, h: fem(`FEM-${no.replace('.', '_')}_Englisch`), tur: 'pdf' });

export const BOLUMLER: Bolum[] = [
  { id: 'yonetmelikler', ad: ['Yönetmelikler', 'Regulations'], gruplar: [
    { id: 'deprem-betonarme', ad: ['Deprem ve betonarme', 'Earthquake and reinforced concrete'], kayit: [
      { ad: ['Türkiye Bina Deprem Yönetmeliği (TBDY 2018)', 'Turkish Building Earthquake Code (TBDY 2018)'], acik: ['Deprem etkisi altında binaların tasarım kuralları: betonarme, çelik, ahşap, yığma ve temel bölümleri.', 'Seismic design rules for buildings: reinforced concrete, steel, timber, masonry and foundations.'], kurum: RG, h: 'https://www.resmigazete.gov.tr/eskiler/2018/03/20180318M1-2-1.pdf', tur: 'pdf' },
      { ad: ['TBDY 2018 Resmî Gazete yayımı', 'TBDY 2018 as published in the Official Gazette'], acik: ['18 Mart 2018 tarihli mükerrer sayıda yayımlanan yönetmelik ve ekleri.', 'The code and its annexes as published on 18 March 2018.'], kurum: RG, h: 'https://www.resmigazete.gov.tr/eskiler/2018/03/20180318M1-2.htm', tur: 'sayfa' },
      { ad: ['Türkiye Deprem Tehlike Haritası', 'Turkish Earthquake Hazard Map'], acik: ['TBDY hesabında kullanılan yer hareketi değerleri koordinata göre buradan alınır.', 'Source of the ground motion values used in TBDY calculations, by coordinates.'], kurum: ['AFAD', 'AFAD (Disaster and Emergency Management)'], h: 'https://www.afad.gov.tr/turkiye-deprem-tehlike-haritasi', tur: 'sayfa' },
      { ad: ['Zemin ve temel etüdü uygulama esasları', 'Rules for soil and foundation investigation reports'], acik: ['Etüt raporunun kapsamı ve rapor hazırlama biçimi (9 Mart 2019).', 'Scope and format of the investigation report (9 March 2019).'], kurum: RG, h: 'https://www.resmigazete.gov.tr/eskiler/2019/03/20190309-5.htm', tur: 'sayfa' },
      { ad: ['Kıyı ve liman yapıları deprem tasarım esasları', 'Seismic design rules for coastal and port structures'], acik: ['Rıhtım, iskele ve benzeri yapıların deprem hesabı.', 'Seismic analysis of quays, piers and similar structures.'], kurum: MBS, h: 'https://www.mevzuat.gov.tr/mevzuatmetin/yonetmelik/7.5.34910-EK.doc', tur: 'doc' },
    ] },
    { id: 'celik', ad: ['Çelik yapılar', 'Steel structures'], kayit: [
      { ad: ['Çelik Yapıların Tasarım, Hesap ve Yapım Esaslarına Dair Yönetmelik', 'Regulation on the Design, Calculation and Construction of Steel Structures'], acik: ['Çelik bina elemanlarının ve birleşimlerinin boyutlandırma ve yapım kuralları.', 'Design and construction rules for steel members and connections.'], kurum: MBS, h: mbs(22822), tur: 'pdf' },
      { ad: ['Çelik yapılar yönetmeliği uygulama kılavuzu', 'Application guide to the steel structures regulation'], acik: ['Yönetmeliğin maddeleri çözümlü örneklerle anlatılır.', 'Explains the clauses with worked examples.'], kurum: CSB, h: 'https://cevresehiriklimkutuphanesi.csb.gov.tr/Books/Book/47fa8cac-c04e-4f76-8ce1-0f5214b332e3', tur: 'sayfa' },
      { ad: ['Hafif Çelik Binaların Tasarım, Hesap ve Yapım Esasları Yönetmeliği', 'Regulation on Light Gauge Steel Buildings'], acik: ['17 Mayıs 2026 tarihinde yayımlandı; yürürlük tarihi 1 Ocak 2028 olarak ertelendi.', 'Published on 17 May 2026; its entry into force has been postponed to 1 January 2028.'], kurum: RG, h: 'https://www.resmigazete.gov.tr/eskiler/2026/05/20260517-1.htm', tur: 'sayfa' },
    ] },
    { id: 'yangin-yalitim', ad: ['Yangın, yalıtım, enerji ve malzeme', 'Fire, insulation, energy and materials'], kayit: [
      { ad: ['Binaların Yangından Korunması Hakkında Yönetmelik', 'Regulation on Fire Protection of Buildings'], acik: ['Kaçış yolları, yangın bölmeleri ve söndürme sistemleri. 1 Ocak 2028’de yerini 27 Kasım 2026 tarihli Bina Yangın Yönetmeliği alacak.', 'Escape routes, fire compartments and extinguishing systems. Replaced on 1 January 2028 by the Building Fire Regulation of 27 November 2026.'], kurum: MBS, h: 'https://www.mevzuat.gov.tr/MevzuatMetin/21.5.200712937.pdf', tur: 'pdf' },
      { ad: ['Yangın yönetmeliği kılavuzu', 'Guide to the fire regulation'], acik: ['Aralık 2024 tarihli açıklamalı kılavuz.', 'Annotated guide dated December 2024.'], kurum: CSB, h: csb('v2/meslekihizmetler/2026/05/Binalar-n-Yang-n-Korunmas-Hakk-nda-Y-netmelik-K-lavuzu-20260504134615.pdf'), tur: 'pdf' },
      { ad: ['Binalarda Su Yalıtımı Yönetmeliği', 'Regulation on Waterproofing of Buildings'], acik: ['Temel, perde, ıslak hacim ve çatıda su yalıtımı kuralları.', 'Waterproofing rules for foundations, walls, wet areas and roofs.'], kurum: MBS, h: mbs(24025), tur: 'pdf' },
      { ad: ['Binaların Gürültüye Karşı Korunması Hakkında Yönetmelik', 'Regulation on Protection of Buildings against Noise'], acik: ['Ses yalıtımı sınıfları ve sınır değerleri.', 'Sound insulation classes and limit values.'], kurum: MBS, h: mbs(23616), tur: 'pdf' },
      { ad: ['Binalarda Enerji Performansı Yönetmeliği', 'Regulation on Energy Performance of Buildings'], acik: ['Isı yalıtımı, mekanik sistemler ve enerji kimlik belgesi.', 'Thermal insulation, mechanical systems and energy performance certificates.'], kurum: MBS, h: 'https://www.mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.13594.pdf', tur: 'pdf' },
      { ad: ['Yapı Malzemeleri Yönetmeliği (305/2011/AB)', 'Construction Products Regulation (305/2011/EU)'], acik: ['Malzemenin piyasaya arzı, performans beyanı ve CE işareti.', 'Placing products on the market, declaration of performance and CE marking.'], kurum: MBS, h: mbs(18568), tur: 'pdf' },
    ] },
    { id: 'imar-denetim', ad: ['İmar ve yapı denetimi', 'Zoning and building inspection'], kayit: [
      { ad: ['Planlı Alanlar İmar Yönetmeliği', 'Zoning Regulation for Planned Areas'], acik: ['Emsal, çekme mesafesi, kat yüksekliği, ruhsat ve iskân kuralları.', 'Floor area ratio, setbacks, storey heights, building and occupancy permits.'], kurum: MBS, h: mbs(23722), tur: 'pdf' },
      { ad: ['Yapı Denetimi Uygulama Yönetmeliği', 'Regulation on Building Inspection'], acik: ['Yapı denetim kuruluşunun görevleri, hakedişi ve denetim adımları.', 'Duties, fees and inspection stages of building inspection firms.'], kurum: MBS, h: mbs(11951), tur: 'pdf' },
    ] },
  ] },
  { id: 'standartlar', ad: ['Standartlar', 'Standards'], gruplar: [
    { id: 'betonarme-standart', ad: ['Betonarme standartları', 'Reinforced concrete standards'], not: ['TS ve EN standartları telifli olduğu için dosyaları burada yoktur; bağlantı satın alma yolunu anlatır.', 'TS and EN standards are copyrighted, so the files are not hosted here; the link explains how to buy them.'], kayit: [
      ts('TS 500', ['Betonarme yapıların tasarım ve yapım kuralları.', 'Design and construction of reinforced concrete structures (Turkish standard).']),
      ts('TS EN 13670', ['Beton yapıların yapımı: kalıp, donatı, döküm, kür ve toleranslar.', 'Execution of concrete structures: formwork, reinforcement, casting, curing and tolerances.']),
      ts('TS EN 206 + TS 13515', ['Betonun özellikleri, üretimi ve uygunluk değerlendirmesi.', 'Concrete: properties, production and conformity.']),
      ts('TS 708', ['Betonarme donatı çeliği (B420C, B500C).', 'Reinforcing steel for concrete (B420C, B500C).']),
      ts('TS 498', ['Yapı elemanlarının boyutlandırılmasında alınacak yükler.', 'Design loads for structural members (Turkish standard).']),
      ts('TS EN 1992-1-1', ['Eurocode 2: beton yapıların tasarımı.', 'Eurocode 2: design of concrete structures.']),
    ] },
    { id: 'celik-standart', ad: ['Çelik standartları', 'Steel standards'], kayit: [
      ts('TS EN 1993-1-1', ['Eurocode 3: çelik yapıların tasarımı.', 'Eurocode 3: design of steel structures.']),
      ts('TS EN 1090-2', ['Çelik yapıların imalat ve montaj kuralları, uygulama sınıfları.', 'Fabrication and erection of steel structures, execution classes.']),
      ts('TS EN 10025', ['Sıcak haddelenmiş yapı çelikleri (S235, S355).', 'Hot rolled structural steels (S235, S355).']),
      { ad: ['Eurocode yayınları (JRC)', 'Eurocode publications (JRC)'], acik: ['Avrupa Komisyonunun ücretsiz arka plan raporları ve çözümlü örnekleri. Standart metinleri burada dağıtılmaz.', 'Free background reports and worked examples from the European Commission. The standards themselves are not distributed there.'], kurum: ['Ortak Araştırma Merkezi', 'Joint Research Centre'], h: 'https://eurocodes.jrc.ec.europa.eu/publications', tur: 'sayfa' },
    ] },
    { id: 'depo-raf', ad: ['Otomatik depo ve raf (FEM, EN)', 'Automated warehouses and racking (FEM, EN)'], not: ['Ücretsiz FEM dosyaları eski baskılardır ve İngilizcedir. Sözleşmeye yazmadan önce yerini alan EN standardı olup olmadığına bakın.', 'The free FEM files are older editions. Before citing one in a contract, check whether an EN standard has replaced it.'], kayit: [
      femK('9.221', 1981, ['İstif makinesinde performans, güvenilirlik ve kullanılabilirlik.', 'Performance, reliability and availability of stacker cranes.']),
      femK('9.222', 1989, ['İstif makineli tesislerde kabul ve kullanılabilirlik.', 'Acceptance and availability of installations with stacker cranes.']),
      femK('9.311', 1978, ['İstif makinesi çelik yapısının hesabı.', 'Design of stacker crane structures.']),
      femK('9.512', 1997, ['İstif makinesi mekanizmalarının hesabı.', 'Design of stacker crane mechanisms.']),
      femK('9.754', 1988, ['Küçük parça (mini-load) istif makinelerinde emniyet kuralları.', 'Safety rules for miniload stacker cranes.']),
      femK('9.832', 2001, ['Otomatik küçük parça depolarında toleranslar ve boşluklar.', 'Tolerances and clearances in automated small parts warehouses.']),
      femK('9.871', 1997, ['İstif makinesi ve aktarma araçları için kontrol defteri.', 'Logbook for stacker cranes and transfer devices.']),
      femK('9.881', 2000, ['İstif makinesi tahriklerinin seçimi için veriler.', 'Data for selecting stacker crane drives.']),
      { ad: ['FEM 9.831-1', 'FEM 9.831-1'], acik: ['Palet raflı depoda tolerans, sehim ve boşluk hesabı.', 'Tolerances, deformations and clearances in pallet racking.'], kurum: FEM, h: 'https://fem-publications.com/products/fem-9-831-1-basis-of-calculations-for-storage-and-retrieval-machines-tolerances-deformations-and-clearances-in-the-storage-system-part-1-general-single-deep-and-double-deep-beam-pallet-racking', tur: 'ucretli' },
      { ad: ['FEM 10.2 serisi', 'FEM 10.2 series'], acik: ['Çelik statik raf sistemlerinin tasarımı, deprem davranışı ve kullanımı.', 'Design, seismic behaviour and use of static steel racking.'], kurum: ['FEM Raf Grubu', 'FEM Racking and Shelving'], h: 'https://fem-rands.org/publications', tur: 'ucretli' },
      ts('TS EN 15512', ['Ayarlanabilir palet raflarında yapısal tasarım.', 'Structural design of adjustable pallet racking.']),
      ts('TS EN 15620', ['Palet raflarında toleranslar, sehimler ve boşluklar.', 'Tolerances, deformations and clearances in pallet racking.']),
      ts('TS EN 15635', ['Raf sistemlerinin kullanımı ve bakımı.', 'Use and maintenance of racking.']),
      ts('TS EN 15878', ['Statik çelik raf sistemlerinde terimler.', 'Terms used in static steel racking.']),
    ] },
  ] },
  { id: 'sartnameler', ad: ['Şartnameler', 'Specifications'], gruplar: [
    { id: 'bakanlik', ad: ['Bakanlık genel şartnameleri', 'Ministry general specifications'], kayit: [
      { ad: ['Yapım İşleri Genel Şartnamesi', 'General Conditions for Construction Works'], acik: ['Kamu yapım sözleşmelerinde idare, yüklenici ve denetim ilişkisi, hakediş ve kabul.', 'Roles of client, contractor and supervision, payments and acceptance in public works contracts.'], kurum: YFK, h: csb('db/yfk/icerikler/5-yapim-isleri-genel-sartnamesi-20190307145118.docx'), tur: 'doc' },
      { ad: ['İnşaat Genel Teknik Şartnamesi: betonarme işleri', 'General Technical Specification: reinforced concrete works'], acik: ['Malzeme, kalıp, donatı, beton dökümü ve ölçü esasları.', 'Materials, formwork, reinforcement, concreting and measurement rules.'], kurum: YFK, h: csb('db/yfk/icerikler/c18---betonarme-isler--20190412161656.pdf'), tur: 'pdf' },
      { ad: ['İnşaat Genel Teknik Şartnamesi: kârgir işleri', 'General Technical Specification: masonry works'], acik: ['Duvar ve kârgir imalatların yapım koşulları.', 'Execution requirements for masonry.'], kurum: YFK, h: csb('db/yfk/icerikler/c14---karg-r-isler--20190412134735.pdf'), tur: 'pdf' },
      { ad: ['Teknik şartnameler listesi', 'List of technical specifications'], acik: ['İnşaat genel teknik şartnamesinin bütün bölümleri ve tesisat şartnameleri.', 'All parts of the general technical specification and the services specifications.'], kurum: YFK, h: 'https://yfk.csb.gov.tr/sartnameler-i-330', tur: 'sayfa' },
    ] },
    { id: 'kurum', ad: ['Kurum ve büyük işveren şartnameleri', 'Agency and major client specifications'], kayit: [
      { ad: ['İLBANK: statik ve betonarme proje şartnamesi', 'İLBANK: structural design specification'], acik: ['Statik ve betonarme projelerin hazırlanma esasları.', 'Rules for preparing structural and reinforced concrete designs.'], kurum: ILB, h: ilb('statik-betonarme-tekn-sart'), tur: 'pdf' },
      { ad: ['İLBANK: zemin etüt teknik şartnamesi', 'İLBANK: soil investigation specification'], acik: ['Sondaj, deney ve rapor koşulları.', 'Requirements for boreholes, tests and reporting.'], kurum: ILB, h: ilb('zemin-etut-teknik-sart'), tur: 'pdf' },
      { ad: ['İLBANK: mimari proje şartnamesi', 'İLBANK: architectural design specification'], acik: ['Mimari projelerin kapsamı ve teslim koşulları.', 'Scope and delivery requirements of architectural designs.'], kurum: ILB, h: ilb('mimari-projeler-tekn-sart'), tur: 'pdf' },
      { ad: ['İLBANK: elektrik ve otomasyon proje şartnamesi', 'İLBANK: electrical and automation design specification'], acik: ['Elektrik ve otomasyon projelerinin hazırlanma esasları.', 'Rules for preparing electrical and automation designs.'], kurum: ILB, h: ilb('elektrik-teknik-sart'), tur: 'pdf' },
      { ad: ['İLBANK teknik şartnameleri', 'İLBANK technical specifications'], acik: ['İçme suyu, atıksu, katı atık ve enerji işleri dahil 21 şartname.', '21 specifications, including water supply, wastewater, solid waste and energy works.'], kurum: ILB, h: 'https://www.ilbank.gov.tr/dosyalar/ilbank-teknik-sartnameleri/02', tur: 'sayfa' },
      { ad: ['Karayolları yayınları', 'General Directorate of Highways publications'], acik: ['Karayolu teknik şartnamesi ve yol, köprü yayınları.', 'Highway technical specification and road and bridge publications.'], kurum: ['KGM', 'General Directorate of Highways'], h: 'https://www.kgm.gov.tr/Sayfalar/KGM/SiteTr/Yayinlar/Yayinlar.aspx', tur: 'sayfa' },
      { ad: ['DSİ teknik şartnameleri', 'State Hydraulic Works specifications'], acik: ['Baraj, sulama ve su yapıları işleri.', 'Dams, irrigation and hydraulic structures.'], kurum: ['DSİ', 'State Hydraulic Works'], h: 'https://www.dsi.gov.tr/Sayfa/Detay/740', tur: 'sayfa' },
      { ad: ['Emlak Konut yapım ihaleleri', 'Emlak Konut construction tenders'], acik: ['Projeye özel teknik şartname ihale dosyasıyla birlikte verilir.', 'The project specification comes with the tender documents.'], kurum: ['Emlak Konut GYO', 'Emlak Konut REIT'], h: 'https://www.emlakkonut.com.tr/tr-TR/yapim-ihale-ilanlari', tur: 'sayfa' },
      { ad: ['TOKİ ihaleleri', 'TOKİ tenders'], acik: ['Projeye özel teknik şartname ve mahal listesi ihale dosyasında yer alır.', 'The project specification and room finish schedule are part of the tender documents.'], kurum: ['TOKİ', 'TOKİ (Housing Development Administration)'], h: 'https://www.toki.gov.tr/', tur: 'sayfa' },
    ] },
  ] },
];
