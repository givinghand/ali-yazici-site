// Sözlüğün konu ağacı: ana konu → alt konu → terimler. Konu adları yazılarla ortaktır (kategoriler.ts);
// yalnız sözlükte olan konular burada eklenir. Bir terim birden çok alt konuda durabilir.
// 'malzeme' alt konularının ayrı sayfası vardır (/sozluk/yapi-malzemeleri/<ad>, metni malzeme/ klasöründe).
// Yeni terim buraya yazılmazsa derleme durur.
export type SozlukAlt = { id: string; tr: string; en: string; t: string[] };
export type SozlukKonu = { id: string; tr: string; en: string; alt: SozlukAlt[] };
const a = (id: string, tr: string, en: string, t: string): SozlukAlt => ({ id, tr, en, t: t.trim().split(/\s+/) });

export const SOZLUK: SozlukKonu[] = [
  { id: 'betonarme', tr: 'Betonarme', en: 'Reinforced concrete', alt: [
    a('beton', 'Beton ve döküm', 'Concrete and pouring', 'beton beton-sinifi hazir-beton beton-dokumu dokum-onayi slump vibrator kur segregasyon soguk-derz beton-kusurlari karot hidratasyon-isisi durabilite beton-katki-maddesi beton-pompasi rotre'),
    a('donati', 'Donatı', 'Reinforcement', 'donati insaat-demiri celik-hasir etriye ciroz pilye sapo filiz bindirme-boyu paspayi akma-dayanimi cekme-dayanimi ardgerme-ongerme demir-agirlik-tablosu demir-hesabi aderans donati-tahvili sehpa-donatisi'),
    a('kalip', 'Kalıp ve iskele', 'Formwork and scaffolding', 'kalip-sokme-suresi tunel-kalip iskele plywood tie-rod teleskopik-dikme kalip-yagi'),
    a('eleman', 'Kolon, kiriş ve döşeme', 'Columns, beams and slabs', 'kolon kolon-yerlesimi kiris saplama-kiris perde-beton doseme asmolen-doseme kaset-doseme mantar-doseme doseme-maliyet-farki konsol hatil lento aks dilatasyon saha-betonu helikopter-perdahi'),
  ] },
  { id: 'malzeme', tr: 'Yapı malzemeleri', en: 'Building materials', alt: [
    a('betonarme-malzemeleri', 'Betonarme malzemeleri', 'Reinforced concrete materials', 'cimento portland-cimento agrega hazir-beton beton-katki-maddesi insaat-demiri celik-hasir su-tutucu-bant'),
    a('harc-ve-dolgu', 'Harç, şap ve dolgu', 'Mortars, screeds and grouts', 'grout sap tesviye-betonu self-leveling derz-dolgu'),
    a('celik-ve-baglanti', 'Çelik ve bağlantı elemanları', 'Steel and fixings', 'yapi-celigi civata kimyasal-ankraj ankraj'),
    a('duvar-malzemeleri', 'Duvar malzemeleri', 'Wall materials', 'tugla-ve-gazbeton tugla-mi-gazbeton-mi bims alcipan'),
    a('siva-ve-boya', 'Sıva, alçı ve boya', 'Plaster and paint', 'siva alci boya'),
    a('yalitim-malzemeleri', 'Yalıtım malzemeleri', 'Insulation and waterproofing', 'eps-xps tas-yunu bitumlu-membran surme-izolasyon geotekstil drenaj-levhasi'),
    a('kaplama-malzemeleri', 'Zemin ve duvar kaplamaları', 'Floor and wall finishes', 'seramik seramik-yapistirici parke karolaj supurgelik'),
    a('cati-ve-cephe', 'Çatı ve cephe malzemeleri', 'Roof and facade materials', 'kiremit trapez-sac sandvic-panel giydirme-cephe osb cift-cam'),
  ] },
  { id: 'celik', tr: 'Çelik yapılar', en: 'Steel structures', alt: [
    a('baglanti', 'Çelik eleman ve bağlantı', 'Steel members and connections', 'celik-yapi yapi-celigi civata ankraj kimyasal-ankraj grout imalat-projesi'),
    a('kaplama', 'Sac ve panel', 'Sheets and panels', 'trapez-sac sandvic-panel'),
  ] },
  { id: 'asrs', tr: 'ASRS ve otomatik depo', en: 'ASRS and automated warehouses', alt: [
    a('sistem', 'Depo ve raf sistemleri', 'Warehouse and racking systems', 'asrs stacker-crane shuttle raf-tasiyicili selektif-raf'),
    a('standart', 'Standartlar (FEM, EN)', 'Standards (FEM, EN)', 'en-15512 fem-9851'),
  ] },
  { id: 'zemin', tr: 'Zemin ve temel', en: 'Ground and foundations', alt: [
    a('zemin', 'Zemin', 'Ground', 'zemin-etudu zemin-tasima-gucu kohezyon konsolidasyon kompaksiyon sivilasma'),
    a('kazi', 'Kazı ve iksa', 'Excavation and shoring', 'hafriyat reglaj iksa jet-grout istinat-duvari barbakan'),
    a('temel', 'Temel', 'Foundations', 'temel evin-temeli surekli-temel somel radye-temel kazik-temel blokaj grobeton subasman topraklama temel-vizesi'),
    a('drenaj', 'Drenaj ve bohçalama', 'Drainage and tanking', 'drenaj bohcalama su-yalitimi drenaj-levhasi geotekstil su-tutucu-bant rogar'),
  ] },
  { id: 'tasiyici', tr: 'Taşıyıcı sistem ve deprem', en: 'Structure and earthquake', alt: [
    a('sistem', 'Taşıyıcı sistemler', 'Structural systems', 'statik struktur yapi-elemanlari karkas-yapi kargir-yapi celik-yapi prefabrik-yapi'),
    a('davranis', 'Dayanım ve davranış', 'Strength and behaviour', 'mukavemet elastisite-modulu suneklik'),
    a('deprem', 'Deprem', 'Earthquake', 'periyot modal-analiz lineer-nonlineer-analiz esdeger-deprem-yuku rijit-diyafram zayif-kat yumusak-kat kisa-kolon burulma-duzensizligi deprem-izolatoru guclendirme'),
  ] },
  { id: 'mimari', tr: 'Mimari ve ince işler', en: 'Architecture and finishes', alt: [
    a('ince', 'Duvar, tavan ve kaplama', 'Walls, ceilings and finishes', 'tugla-ve-gazbeton siva alci alcipan asma-tavan boya seramik karolaj parke sap yuzer-sap self-leveling derz-dolgu supurgelik'),
    a('cephe', 'Çatı ve cephe', 'Roof and facade', 'cati kiremit parapet sacak denizlik harpusta sove giydirme-cephe mantolama cati-egimi mertek-asik mahya yagmur-olugu osb kor-kasa cift-cam korkuluk'),
    a('yalitim', 'Yalıtım ve nem', 'Insulation and damp', 'su-yalitimi surme-izolasyon bitumlu-membran mantolama eps-xps tas-yunu rutubet terleme isi-koprusu u-degeri'),
    a('plan', 'Plan ve ölçüler', 'Layout and dimensions', 'tefris oda-olculeri ideal-daire-m2 kalorifer-yeri riht merdiven-hesabi saft otopark-olculeri'),
    a('cevre', 'Bina çevresi', 'Around the building', 'tretuvar subasman menfez foseptik'),
  ] },
  { id: 'tesisat', tr: 'Tesisat ve ısıtma', en: 'Services and heating', alt: [
    a('elektrik', 'Elektrik', 'Electrical', 'linye-sorti kacak-akim-rolesi topraklama'),
    a('su', 'Su ve atık su', 'Water and drainage pipes', 'pis-su-egimi rogar basinc-testi foseptik'),
    a('isitma', 'Isıtma', 'Heating', 'yerden-isitma kolektor kalorifer-yeri'),
  ] },
  { id: 'santiye', tr: 'Şantiye', en: 'Construction site', alt: [
    a('yonetim', 'Saha yönetimi', 'Site management', 'santiye-sefi mobilizasyon gunluk-rapor taseron yaptirim-merdiveni insaat-oncesi insaat-mevsimi ilk-insaat'),
    a('kalite', 'Kalite kontrol ve kabul', 'Quality control and acceptance', 'eksik-kusur capa dokum-onayi gecici-kabul basinc-testi temel-vizesi'),
    a('olcum', 'Ölçüm', 'Surveying', 'olcek kot-farki nivo nivelman total-station aplikasyon'),
    a('ekipman', 'Ekipman', 'Equipment', 'iskele kule-vinc vibrator beton-pompasi teleskopik-dikme'),
  ] },
  { id: 'teknik-ofis', tr: 'Teknik ofis ve proje yönetimi', en: 'Technical office and project management', alt: [
    a('ihale', 'İhale ve sözleşme', 'Tenders and contracts', 'yaklasik-maliyet kesif mukayeseli-kesif boq birim-fiyat-sozlesme goturu-bedel fidic jv teminat ara-yuz is-artisi sure-uzatimi ek-is is-bitirme-belgesi'),
    a('metraj', 'Metraj ve birim fiyat', 'Quantities and unit rates', 'metraj minha metretul metrekup-hesabi insaat-m2-hesabi poz birim-fiyat-analizi verim adam-saat fire yapi-yaklasik-birim-maliyeti deger-muhendisligi 5d-bim'),
    a('hakedis', 'Hakediş ve ödeme', 'Progress payments', 'hakedis kumulatif atasman yesil-defter pursantaj avans kesinti kdv-tevkifati fiyat-farki yi-ufe eskalasyon kesin-hesap gecici-kabul'),
    a('planlama', 'İş programı ve ilerleme', 'Scheduling and progress', 'is-programi wbs kritik-yol bolluk look-ahead insaat-yuzdesi s-egrisi nakit-akisi evm cpi-spi insaat-programlari'),
    a('dokuman', 'Doküman yönetimi', 'Document control', 'teknik-ofis rfi revizyon cde imalat-projesi as-built uygulama-ve-kesin-proje'),
  ] },
  { id: 'imar', tr: 'İmar, tapu ve ruhsat', en: 'Zoning, title and permits', alt: [
    a('arsa', 'Arsa ve imar', 'Plots and zoning', 'arsa-cesitleri imarli-imarsiz-arsa ada-pafta-parsel imar-durumu emsal cekme-mesafesi gabari yapi-nizami ifraz-tevhid arsa-duzenlemesi aplikasyon lihkab roperli-kroki'),
    a('tapu', 'Tapu ve haklar', 'Title and rights', 'kat-irtifaki kat-mulkiyeti kat-karsiligi hisseli-tapu irtifak-intifa-oturma muvafakatname akli-meleke-raporu'),
    a('ruhsat', 'Ruhsat ve denetim', 'Permits and inspection', 'yapi-ruhsati yapi-denetim denetci-belgesi sim-belgesi muteahhitlik-belgesi iskan iskan-sorgulama temel-vizesi enerji-kimlik-belgesi is-bitirme-belgesi'),
    a('proje', 'Proje, alan ve tadilat', 'Design, areas and alterations', 'vaziyet-plani uygulama-ve-kesin-proje brut-net-metrekare toplam-insaat-alani mimari-tadilat-projesi tadilat-izni ev-tadilati kentsel-donusum avan-proje'),
  ] },
];
// Malzemelerin asıl yeri malzeme grubudur; öbür terimlerin asıl yeri ilk yazıldığı alt konudur
const SIRA = [...SOZLUK].sort((x, y) => +(y.id === 'malzeme') - +(x.id === 'malzeme'));
export const terimYeri = (id: string) => {
  for (const k of SIRA) for (const alt of k.alt) if (alt.t.includes(id)) return { konu: k, alt };
  throw new Error(`"${id}" teriminin konusu yok: src/data/sozluk-konu.ts`);
};
export const MALZEME = SOZLUK.find((k) => k.id === 'malzeme')!;
