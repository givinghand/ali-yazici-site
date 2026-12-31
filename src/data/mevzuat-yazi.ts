// Mevzuat ve örnek şartname sayfalarının yazı bölümleri: kısa cevap, saha notları, sık hatalar, sorular, bağlantılar.
// Her metin [Türkçe, İngilizce] çiftidir; öbür dillerin karşılığı src/data/i18n/<dil>.json içindedir.
import type { NotTur } from '../lib/saha-not';
type C = [string, string];
export type MevzuatYazi = {
  cevap: C; ornek: C; notlar: [NotTur, C][]; hatalar: C[]; sorular: [C, C][]; etiket: C[];
  gorsel: string; terim: string[]; yazi: string[];
};

export const MEVZUAT_YAZI: Record<'mevzuat' | 'kaba' | 'celik', MevzuatYazi> = {
  mevzuat: {
    cevap: ['Yönetmelik uyulması zorunlu kuralı, standart o kuralın nasıl sağlanacağını, şartname ise sizin işinizde neyin istendiğini yazar. Teklif vermeden önce üçüne birlikte bakın.', 'A regulation states the mandatory rule, a standard describes how to meet it and a specification states what your own job requires. Check all 3 before you price the work.'],
    ornek: ['Apartmanda merdiven genişliğini yönetmelik söyler, korkuluk malzemesinin deneyini standart anlatır, hangi korkuluğun takılacağını ise şartname yazar.', 'In an apartment block the regulation sets the stair width, a standard describes the test for the railing material and the specification says which railing will be fitted.'],
    notlar: [
      ['O', ['Sözleşmeyi imzalamadan önce ekindeki belge listesini çıkarın. Her belgenin karşısına baskı tarihini yazın; anlaşmazlıkta hangi metnin geçerli olduğu böyle belli olur.', 'Before signing, list every document attached to the contract. Note the edition date next to each one; this settles which text applies in a dispute.']],
      ['T', ['Teklif hazırlarken şartnamedeki marka, sınıf ve deney şartlarını ayrı bir sütuna alın. Fiyatı etkileyen şart baştan görülür ve sonradan ek maliyet çıkmaz.', 'While pricing, put the brand, class and test requirements of the specification in a separate column. Price drivers show up early and do not turn into extra cost later.']],
      ['H', ['İnternette dolaşan eski bir kopyayı kullanmak sık yapılan hatadır. Belgeyi yayımlayan kurumun sayfasından indirin ve değişiklik tarihine bakın.', 'Using an old copy found online is a common mistake. Download the document from its publisher and check the amendment date.']],
    ],
    hatalar: [
      ['Şartnameyi okumadan birim fiyat vermek. Sonradan istenen deney, numune ve koruma işleri yüklenicinin üzerinde kalır.', 'Pricing without reading the specification. Tests, samples and protection works requested later stay with the contractor.'],
      ['Eski baskıyla hesap yapmak. Onay aşamasında proje geri döner ve iş programı kayar.', 'Designing to a superseded edition. The design is rejected at approval and the programme slips.'],
      ['Yönetmelik ile şartname çeliştiğinde sessiz kalmak. Çelişkiyi yazılı bildirin ve cevabı dosyaya koyun.', 'Staying silent when the regulation and the specification conflict. Report it in writing and file the answer.'],
      ['Belgeyi yalnız teknik ofiste tutmak. Sahadaki ekip ilgili maddeyi imalattan önce görmelidir.', 'Keeping the document in the office only. The site team needs the relevant clause before the work starts.'],
    ],
    sorular: [
      [['Yönetmelik ile standart arasındaki fark nedir?', 'What is the difference between a regulation and a standard?'], ['Yönetmelik resmî olarak yayımlanır ve uyulması zorunludur. Standart teknik yöntemi anlatır; yönetmelik ya da sözleşme ona atıf yaptığında bağlayıcı olur.', 'A regulation is officially published and mandatory. A standard describes the technical method and becomes binding when a regulation or contract refers to it.']],
      [['TS ve EN standartları ücretsiz indirilebilir mi?', 'Can TS and EN standards be downloaded free?'], ['Hayır. Telifli oldukları için Türk Standardları Enstitüsünden ya da ülkenizin standart kurumundan satın alınır.', 'No. They are copyrighted and are bought from the Turkish Standards Institution or your national standards body.']],
      [['Örnek şartnameyi doğrudan sözleşmeye ekleyebilir miyim?', 'Can I attach the sample specification to a contract as it is?'], ['Eklemeyin. Köşeli parantezli alanları doldurun, projeye uymayan maddeleri çıkarın ve metni kontrol ettirin.', 'Do not. Fill in the bracketed fields, remove clauses that do not fit your design and have the text checked.']],
      [['Belgeler güncellenince bu sayfa değişir mi?', 'Is this page updated when documents change?'], ['Sayfadaki derleme tarihi bağlantıların ne zaman toplandığını gösterir. İmzadan önce yayımlayan kurumun sayfasında son hali kontrol edin.', 'The date on the page shows when the links were collected. Before signing, check the current version on the publisher’s page.']],
    ],
    etiket: [['yönetmelik', 'regulations'], ['standart', 'standards'], ['şartname', 'specifications']],
    gorsel: 'teknik-ofis-nedir', terim: ['metraj', 'hakedis', 'kesin-hesap', 'gecici-kabul'], yazi: ['dokuman-kontrolu-ve-revizyon-yonetimi', 'taseron-sozlesmesinde-teknik-ofis-kontrolu', 'teknik-ofis-nedir'],
  },
  kaba: {
    cevap: ['Kaba yapı şartnamesi kazıdan temel yalıtımına kadar betonarme işlerin malzemesini, yapım şeklini, ölçüsünü ve kabulünü yazar.', 'A structural works specification sets out materials, execution, measurement and acceptance for reinforced concrete works, from excavation to foundation waterproofing.'],
    ornek: ['Şartname yemek tarifi gibidir: malzemeyi, sırayı ve sonucun nasıl kontrol edileceğini yazar. “İyi beton dökülecek” cümlesi tarif sayılmaz.', 'A specification is like a recipe: it lists ingredients, order and how the result is checked. “Good concrete shall be poured” is not a recipe.'],
    notlar: [
      ['P', ['Döküm onayını beton santralini aramadan önce alın. Donatı, kalıp ve tesisat boşlukları aynı formda imzalanırsa mikser kapıda beklemez.', 'Get pour approval before ordering from the batching plant. With reinforcement, formwork and service openings signed on one form, the truck does not wait at the gate.']],
      ['T', ['Kalıp kullanım sayısını şartnameye ve programa birlikte yazın. Aynı takımın katlar arasında planlı dönmesi kalıp maliyetini doğrudan düşürür.', 'Write the number of formwork reuses into both the specification and the programme. A planned rotation of one set between floors lowers formwork cost directly.']],
      ['H', ['Pompayı rahatlatmak için betona su katmak sık yapılan hatadır. Dayanım düşer; kıvam gerekiyorsa santralde katkıyla ayarlanır.', 'Adding water to ease pumping is a common mistake. Strength drops; if workability is needed it is adjusted with admixture at the plant.']],
    ],
    hatalar: [
      ['Pas payı takozunu seyrek koymak. Donatı kalıba yaklaşır ve ileride paslanma başlar.', 'Spacing cover blocks too far apart. Bars move towards the formwork and corrosion starts later.'],
      ['Alt dikmeleri erken almak. Döşeme genç betonda taşıyamayacağı yükü alır.', 'Removing back-props early. The slab takes a load its young concrete cannot carry.'],
      ['Kürü ihmal etmek. Yüzey çatlar ve dayanım gelişimi geri kalır.', 'Neglecting curing. The surface cracks and strength gain falls behind.'],
      ['Temel yalıtımını korumasız bırakmak. Dolgu sırasında delinen yalıtım sonradan onarılamaz.', 'Leaving foundation waterproofing unprotected. A membrane punctured during backfilling cannot be repaired later.'],
    ],
    sorular: [
      [['Kaba yapıya hangi işler girer?', 'What is included in structural works?'], ['Bu örnekte kazı, temel, betonarme taşıyıcı sistem, donatı, kalıp, beton ve temel su yalıtımı vardır. İnce işler ve tesisat dışarıdadır.', 'This sample covers excavation, foundations, the concrete frame, reinforcement, formwork, concrete and foundation waterproofing. Finishes and services are excluded.']],
      [['Deprem etkisindeki binada en düşük beton sınıfı nedir?', 'What is the minimum concrete class for seismic design?'], ['TBDY 2018’e göre taşıyıcı elemanlarda C25’ten düşük beton kullanılamaz. Projede daha yüksek sınıf verilmişse o sınıf geçerlidir.', 'Under TBDY 2018 structural members may not use concrete below C25. Where the design gives a higher class, that class applies.']],
      [['Fire ve bindirme boyları hakedişe girer mi?', 'Are waste and lap lengths paid?'], ['Bu, sözleşmedeki ölçü kuralına bağlıdır. İmzadan önce donatının hangi boyla ölçüleceğini yazılı hale getirin.', 'That depends on the measurement rule in the contract. Before signing, put in writing which bar lengths are measured.']],
      [['Word dosyasını değiştirebilir miyim?', 'Can I edit the Word file?'], ['Evet. Dosya düzenlenebilir; proje adını, tarafları ve maddeleri kendi işinize göre değiştirin.', 'Yes. The file is editable; change the project name, parties and clauses to suit your job.']],
    ],
    etiket: [['şartname', 'specification'], ['betonarme', 'reinforced concrete'], ['kaba yapı', 'structural works']],
    gorsel: 'beton-dokumu-oncesi-kontrol-listesi', terim: ['grobeton', 'su-yalitimi', 'hazir-beton', 'iksa'], yazi: ['beton-dokumu-oncesi-kontrol-listesi', 'sicak-ve-soguk-havada-beton', 'kalip-metraji-iki-olcum-kurali'],
  },
  celik: {
    cevap: ['Çelik yapı şartnamesi imalat çizimi, malzeme belgesi, kaynak, bulon, boya ve montaj şartlarını ve bunların nasıl kabul edileceğini yazar.', 'A steel works specification sets out shop drawings, material certificates, welding, bolting, painting and erection, and how each is accepted.'],
    ornek: ['Çelik yapı, evde kurulan demonte dolap gibidir: delikler yerinde değilse montaj durur. Fark şu ki burada parça tonlarla ölçülür ve vinç bekler.', 'A steel frame is like flat-pack furniture: if the holes do not line up, assembly stops. Here the parts weigh tonnes and a crane is waiting.'],
    notlar: [
      ['P', ['Ankrajları beton dökülmeden şablonla sabitleyin ve dökümden sonra tekrar ölçün. İlk kolon yerine oturursa montaj sırası bozulmaz.', 'Hold anchor bolts with a template before concreting and survey them again afterwards. If the first column sits right, the erection sequence holds.']],
      ['T', ['Birleşim tiplerini az sayıda tutun. Aynı levha ve bulon boyu tekrar edince atölye süresi ve sahadaki yanlış parça sayısı azalır.', 'Keep the number of connection types small. Repeating the same plate and bolt length cuts workshop time and wrong parts on site.']],
      ['H', ['İmalat çizimi onayını beklemeden kesime başlamak sık yapılan hatadır. Revizyon gelince parça hurdaya ayrılır ve süre kaybedilir.', 'Cutting before shop drawings are approved is a common mistake. A revision then scraps parts and loses time.']],
    ],
    hatalar: [
      ['Uygulama sınıfını sözleşmede yazmamak. Muayene miktarı ve fiyat tartışma konusu olur.', 'Leaving the execution class out of the contract. The extent of testing and the price are then disputed.'],
      ['Malzeme belgesini parça ile eşleştirmemek. Kabulde hangi çeliğin nerede kullanıldığı gösterilemez.', 'Not matching material certificates to parts. At acceptance nobody can show which steel went where.'],
      ['Boya kalınlığını ölçmeden sevk etmek. Sahada rötuş pahalıdır ve yüksekte yapılır.', 'Shipping without measuring paint thickness. Touch-up on site is costly and done at height.'],
      ['Geçici çaprazları erken sökmek. Yapı tamamlanmadan stabilitesini kaybedebilir.', 'Removing temporary bracing early. The unfinished frame can lose stability.'],
    ],
    sorular: [
      [['EXC2 ile EXC3 arasındaki fark nedir?', 'What is the difference between EXC2 and EXC3?'], ['Bunlar TS EN 1090-2 uygulama sınıflarıdır. EXC3 daha sıkı izlenebilirlik ve muayene ister; sınıfı tasarımcı belirler.', 'They are execution classes in TS EN 1090-2. EXC3 requires tighter traceability and inspection; the designer chooses the class.']],
      [['Çelik ağırlığı nasıl ölçülür?', 'How is steel weight measured?'], ['Bu örnekte onaylı imalat çizimindeki teorik ağırlık esastır. Kantar ağırlığı kullanılacaksa sözleşmede ayrıca yazılmalıdır.', 'This sample uses theoretical weight from the approved shop drawings. If weighbridge weight is to be used, the contract must say so.']],
      [['Kaynakçı belgesi şart mı?', 'Are welder certificates required?'], ['Evet. Bu örnekte TS EN ISO 9606-1 belgesi ve onaylı kaynak yöntem şartnamesi imalattan önce istenir.', 'Yes. This sample requires TS EN ISO 9606-1 certificates and approved welding procedures before fabrication.']],
      [['Word dosyasını değiştirebilir miyim?', 'Can I edit the Word file?'], ['Evet. Dosya düzenlenebilir; proje adını, tarafları ve maddeleri kendi işinize göre değiştirin.', 'Yes. The file is editable; change the project name, parties and clauses to suit your job.']],
    ],
    etiket: [['şartname', 'specification'], ['çelik', 'steel'], ['montaj', 'erection']],
    gorsel: 'montaj-teklifi-karsilastirma', terim: ['yapi-celigi', 'civata', 'grout', 'kimyasal-ankraj'], yazi: ['montaj-teklifi-karsilastirma', 'otomatik-depo-raf-celigi', 'otomatik-depo-santiye-montaji'],
  },
};
