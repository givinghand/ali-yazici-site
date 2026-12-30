import OTO from './otomatik.json' with { type: 'json' };
import KISA from './terim-kisa.json' with { type: 'json' };
// Sözlüğün konu ağacı: ana konu → alt konu → terimler. Konu adları yazılarla ortaktır (kategoriler.ts);
// yalnız sözlükte olan konular burada eklenir. Bir terim birden çok alt konuda durabilir.
// 'malzeme' alt konularının ayrı sayfası vardır (/sozluk/yapi-malzemeleri/<ad>, metni malzeme/ klasöründe).
// Yeni terim buraya yazılmazsa derleme durur.
export type SozlukAlt = { id: string; tr: string; en: string; t: string[] };
export type SozlukKonu = { id: string; tr: string; en: string; alt: SozlukAlt[] };
const a = (id: string, tr: string, en: string, t: string): SozlukAlt => ({ id, tr, en, t: t.trim().split(/\s+/) });

export const SOZLUK: SozlukKonu[] = [
  { id: 'betonarme', tr: 'Betonarme', en: 'Reinforced concrete', alt: [
    a('beton', 'Beton, döküm', 'Concrete, pouring', 'beton beton-sinifi hazir-beton beton-dokumu dokum-onayi slump vibrator kur segregasyon soguk-derz beton-kusurlari karot hidratasyon-isisi durabilite beton-katki-maddesi beton-pompasi rotre'),
    a('donati', 'Donatı', 'Reinforcement', 'donati insaat-demiri celik-hasir etriye ciroz pilye sapo filiz bindirme-boyu paspayi akma-dayanimi cekme-dayanimi ardgerme-ongerme demir-agirlik-tablosu demir-hesabi aderans donati-tahvili sehpa-donatisi'),
    a('kalip', 'Kalıp, iskele', 'Formwork, scaffolding', 'kalip-sokme-suresi tunel-kalip iskele plywood tie-rod teleskopik-dikme kalip-yagi'),
    a('eleman', 'Taşıyıcı elemanlar', 'Structural members', 'kolon kolon-yerlesimi kiris saplama-kiris perde-beton doseme asmolen-doseme kaset-doseme mantar-doseme doseme-maliyet-farki konsol hatil lento aks dilatasyon saha-betonu helikopter-perdahi'),
  ] },
  { id: 'malzeme', tr: 'Malzemeler', en: 'Construction materials', alt: [
    a('betonarme-malzemeleri', 'Betonarme', 'Reinforced concrete', 'cimento portland-cimento agrega hazir-beton beton-katki-maddesi insaat-demiri celik-hasir su-tutucu-bant'),
    a('harc-ve-dolgu', 'Harç, şap', 'Mortars, screeds', 'grout sap tesviye-betonu self-leveling derz-dolgu'),
    a('celik-ve-baglanti', 'Çelik, bağlantı', 'Steel, fixings', 'yapi-celigi civata kimyasal-ankraj ankraj'),
    a('duvar-malzemeleri', 'Duvar', 'Masonry', 'tugla-ve-gazbeton tugla-mi-gazbeton-mi bims alcipan'),
    a('siva-ve-boya', 'Sıva, boya', 'Plaster, paint', 'siva alci boya'),
    a('yalitim-malzemeleri', 'Yalıtım', 'Insulation', 'eps-xps tas-yunu bitumlu-membran surme-izolasyon geotekstil drenaj-levhasi'),
    a('kaplama-malzemeleri', 'Kaplama', 'Cladding, flooring', 'seramik seramik-yapistirici parke karolaj supurgelik'),
    a('cati-ve-cephe', 'Çatı, cephe', 'Roof, facade', 'kiremit trapez-sac sandvic-panel giydirme-cephe osb cift-cam'),
  ] },
  { id: 'celik', tr: 'Çelik', en: 'Steel', alt: [
    a('baglanti', 'Bağlantılar', 'Connections', 'celik-yapi yapi-celigi civata ankraj kimyasal-ankraj grout imalat-projesi'),
    a('kaplama', 'Sac, panel', 'Sheets, panels', 'trapez-sac sandvic-panel'),
  ] },
  { id: 'asrs', tr: 'Otomatik depo', en: 'Automated warehouses', alt: [
    a('sistem', 'Raf sistemleri', 'Racking systems', 'asrs stacker-crane shuttle raf-tasiyicili selektif-raf'),
    a('standart', 'Standartlar', 'Standards', 'en-15512 fem-9851'),
  ] },
  { id: 'zemin', tr: 'Zemin, temel', en: 'Ground, foundations', alt: [
    a('zemin', 'Zemin', 'Ground', 'zemin-etudu zemin-tasima-gucu kohezyon konsolidasyon kompaksiyon sivilasma'),
    a('kazi', 'Kazı, iksa', 'Excavation, shoring', 'hafriyat reglaj iksa jet-grout istinat-duvari barbakan'),
    a('temel', 'Temel', 'Foundations', 'temel evin-temeli surekli-temel somel radye-temel kazik-temel blokaj grobeton subasman topraklama temel-vizesi'),
    a('drenaj', 'Drenaj, bohçalama', 'Drainage, tanking', 'drenaj bohcalama su-yalitimi drenaj-levhasi geotekstil su-tutucu-bant rogar'),
  ] },
  { id: 'tasiyici', tr: 'Yapı, deprem', en: 'Structure, seismic', alt: [
    a('sistem', 'Taşıyıcı sistemler', 'Structural systems', 'statik struktur yapi-elemanlari karkas-yapi kargir-yapi celik-yapi prefabrik-yapi'),
    a('davranis', 'Dayanım', 'Strength', 'mukavemet elastisite-modulu suneklik'),
    a('deprem', 'Deprem', 'Earthquake', 'periyot modal-analiz lineer-nonlineer-analiz esdeger-deprem-yuku rijit-diyafram zayif-kat yumusak-kat kisa-kolon burulma-duzensizligi deprem-izolatoru guclendirme'),
  ] },
  { id: 'mimari', tr: 'Mimari', en: 'Architecture', alt: [
    a('ince', 'Duvar, tavan', 'Walls, ceilings', 'tugla-ve-gazbeton siva alci alcipan asma-tavan boya seramik karolaj parke sap yuzer-sap self-leveling derz-dolgu supurgelik'),
    a('cephe', 'Çatı, cephe', 'Roof, facade', 'cati kiremit parapet sacak denizlik harpusta sove giydirme-cephe mantolama cati-egimi mertek-asik mahya yagmur-olugu osb kor-kasa cift-cam korkuluk'),
    a('yalitim', 'Yalıtım, nem', 'Insulation, damp', 'su-yalitimi surme-izolasyon bitumlu-membran mantolama eps-xps tas-yunu rutubet terleme isi-koprusu u-degeri'),
    a('plan', 'Plan, ölçü', 'Layout, dimensions', 'tefris oda-olculeri ideal-daire-m2 kalorifer-yeri riht merdiven-hesabi saft otopark-olculeri'),
    a('cevre', 'Bina çevresi', 'Building surroundings', 'tretuvar subasman menfez foseptik'),
  ] },
  { id: 'tesisat', tr: 'Tesisat', en: 'Services', alt: [
    a('elektrik', 'Elektrik', 'Electrical', 'linye-sorti kacak-akim-rolesi topraklama'),
    a('su', 'Su, atıksu', 'Water, drainage', 'pis-su-egimi rogar basinc-testi foseptik'),
    a('isitma', 'Isıtma', 'Heating', 'yerden-isitma kolektor kalorifer-yeri'),
  ] },
  { id: 'santiye', tr: 'Saha', en: 'Site', alt: [
    a('yonetim', 'Saha düzeni', 'Site setup', 'santiye-sefi mobilizasyon gunluk-rapor taseron yaptirim-merdiveni insaat-oncesi insaat-mevsimi ilk-insaat'),
    a('kalite', 'Kalite, kabul', 'Quality, acceptance', 'eksik-kusur capa dokum-onayi gecici-kabul basinc-testi temel-vizesi'),
    a('olcum', 'Ölçüm', 'Surveying', 'olcek kot-farki nivo nivelman total-station aplikasyon'),
    a('ekipman', 'Ekipman', 'Equipment', 'iskele kule-vinc vibrator beton-pompasi teleskopik-dikme'),
  ] },
  { id: 'teknik-ofis', tr: 'Proje kontrol', en: 'Project controls', alt: [
    a('ihale', 'İhale, sözleşme', 'Tenders, contracts', 'yaklasik-maliyet kesif mukayeseli-kesif boq birim-fiyat-sozlesme goturu-bedel fidic jv teminat ara-yuz is-artisi sure-uzatimi ek-is is-bitirme-belgesi'),
    a('metraj', 'Metraj, fiyat', 'Quantities, rates', 'metraj minha metretul metrekup-hesabi insaat-m2-hesabi poz birim-fiyat-analizi verim adam-saat fire yapi-yaklasik-birim-maliyeti deger-muhendisligi 5d-bim'),
    a('hakedis', 'Hakediş', 'Progress billing', 'hakedis kumulatif atasman yesil-defter pursantaj avans kesinti kdv-tevkifati fiyat-farki yi-ufe eskalasyon kesin-hesap gecici-kabul'),
    a('planlama', 'İş programı', 'Work programme', 'is-programi wbs kritik-yol bolluk look-ahead insaat-yuzdesi s-egrisi nakit-akisi evm cpi-spi insaat-programlari'),
    a('dokuman', 'Dokümanlar', 'Documents', 'teknik-ofis rfi revizyon cde imalat-projesi as-built uygulama-ve-kesin-proje'),
  ] },
  { id: 'imar', tr: 'İmar, tapu', en: 'Zoning, title', alt: [
    a('arsa', 'Arsa, imar', 'Plots, zoning', 'arsa-cesitleri imarli-imarsiz-arsa ada-pafta-parsel imar-durumu emsal cekme-mesafesi gabari yapi-nizami ifraz-tevhid arsa-duzenlemesi aplikasyon lihkab roperli-kroki'),
    a('tapu', 'Tapu, haklar', 'Title, rights', 'kat-irtifaki kat-mulkiyeti kat-karsiligi hisseli-tapu irtifak-intifa-oturma muvafakatname akli-meleke-raporu'),
    a('ruhsat', 'Ruhsat, denetim', 'Permits, inspection', 'yapi-ruhsati yapi-denetim denetci-belgesi sim-belgesi muteahhitlik-belgesi iskan iskan-sorgulama temel-vizesi enerji-kimlik-belgesi is-bitirme-belgesi'),
    a('proje', 'Proje, tadilat', 'Design, alterations', 'vaziyet-plani uygulama-ve-kesin-proje brut-net-metrekare toplam-insaat-alani mimari-tadilat-projesi tadilat-izni ev-tadilati kentsel-donusum avan-proje'),
  ] },
];
// Haftalık içerik üretiminin eklediği terimler kendi alt konusuna yerleşir
const bul = (yol: string) => { const [k, x] = yol.split('/'); return SOZLUK.find((y) => y.id === k)?.alt.find((y) => y.id === x); };
for (const t of OTO.terimler as { id: string; konu: string }[]) bul(t.konu)?.t.push(t.id);
// Kısa maddeler (kisa.json); ilk konu asıl yeridir
for (const t of KISA.terimler) for (const k of t.konu) { const y = bul(k); if (!y) throw new Error(`"${t.id}" için olmayan alt konu: ${k}`); y.t.push(t.id); }
// Malzemelerin asıl yeri malzeme grubudur; öbür terimlerin asıl yeri ilk yazıldığı alt konudur
const YER = new Map<string, { konu: SozlukKonu; alt: SozlukAlt }>();
for (const konu of [...SOZLUK].sort((x, y) => +(y.id === 'malzeme') - +(x.id === 'malzeme'))) for (const alt of konu.alt) for (const id of alt.t) if (!YER.has(id)) YER.set(id, { konu, alt });
export const terimYeri = (id: string) => {
  const y = YER.get(id);
  if (!y) throw new Error(`"${id}" teriminin konusu yok: src/data/sozluk-konu.ts`);
  return y;
};
// Bir terimin asıl yeri dışında göründüğü alt konular: o başlığa bakan kişi konuyla ilgili bütün terimleri bir arada görür.
// Sayfa ve adres tektir; asıl yer (terimYeri, arama, sayfa yolu) bu listeden etkilenmez.
const EK = `
betonarme/beton: cimento portland-cimento agrega tesviye-betonu grobeton saha-betonu helikopter-perdahi baski-beton puskurtme-beton beton-santrali transmikser kalip-sokme-suresi su-tutucu-bant ano
betonarme/donati: kimyasal-ankraj
betonarme/kalip: brut-beton
betonarme/eleman: temel surekli-temel somel radye-temel kazik-temel istinat-duvari baslik-kirisi
malzeme/betonarme-malzemeleri: beton kalkerli-cimento kopuk-beton donati plywood kalip-yagi
malzeme/harc-ve-dolgu: seramik-yapistirici alci siva yuzer-sap kopuk-beton
malzeme/celik-ve-baglanti: insaat-demiri celik-hasir tie-rod
malzeme/duvar-malzemeleri: beton-briket
malzeme/yalitim-malzemeleri: su-tutucu-bant
malzeme/kaplama-malzemeleri: derz-dolgu baski-beton
malzeme/cati-ve-cephe: yagmur-olugu harpusta denizlik sove mertek-asik
celik/baglanti: akma-dayanimi cekme-dayanimi en-15512
asrs/sistem: saha-betonu
zemin/kazi: fore-kazik baslik-kirisi ankraj kompaksiyon
zemin/temel: zemin-etudu zemin-tasima-gucu temel-oturmasi hafriyat aplikasyon
zemin/drenaj: negatif-yalitim bitumlu-membran surme-izolasyon barbakan
tasiyici/sistem: temel kolon kiris perde-beton doseme dilatasyon
tasiyici/davranis: akma-dayanimi cekme-dayanimi basinc-dayanimi aderans
tasiyici/deprem: suneklik perde-beton etriye ciroz dilatasyon
mimari/ince: bims tugla-mi-gazbeton-mi seramik-yapistirici lento hatil
mimari/cephe: trapez-sac sandvic-panel brut-beton
mimari/yalitim: bohcalama drenaj-levhasi su-tutucu-bant cift-cam yuzer-sap
mimari/plan: aks kolon-yerlesimi brut-net-metrekare karolaj karo-doseme-plani
mimari/cevre: rogar otopark-olculeri istinat-duvari
tesisat/elektrik: mekanik-elektrik-tesisat saft
tesisat/su: saft kolektor yagmur-olugu drenaj mekanik-elektrik-tesisat
tesisat/isitma: basinc-testi mekanik-elektrik-tesisat
santiye/yonetim: look-ahead adam-saat
santiye/kalite: slump karot onay-dosyasi yapi-denetim
santiye/olcum: aks roperli-kroki
santiye/ekipman: transmikser beton-santrali nivo total-station
teknik-ofis/ihale: gecikme-cezasi taseron muteahhitlik-belgesi kat-karsiligi fiyat-farki
teknik-ofis/metraj: kesif boq yaklasik-maliyet demir-hesabi demir-agirlik-tablosu atasman brut-net-metrekare toplam-insaat-alani
teknik-ofis/hakedis: metraj icmal is-artisi ek-is gecikme-cezasi insaat-yuzdesi birim-fiyat-sozlesme teminat
teknik-ofis/planlama: sure-uzatimi adam-saat verim gunluk-rapor 5d-bim
teknik-ofis/dokuman: gunluk-rapor atasman dokum-onayi avan-proje
imar/arsa: vaziyet-plani toplam-insaat-alani kat-karsiligi
imar/tapu: ada-pafta-parsel
imar/ruhsat: imar-durumu tadilat-izni esasli-tadilat basit-tadilat
imar/proje: esasli-tadilat basit-tadilat emsal
`;
for (const satir of EK.trim().split('\n')) {
  const [yol, liste] = satir.split(': '), alt = bul(yol);
  if (!alt) throw new Error(`EK listesinde olmayan alt konu: ${yol}`);
  for (const id of liste.split(' ')) {
    if (!YER.has(id)) throw new Error(`EK listesinde olmayan terim: ${id}`);
    if (!alt.t.includes(id)) alt.t.push(id);
  }
}
export const MALZEME = SOZLUK.find((k) => k.id === 'malzeme')!;
