// Örnek yapı hesapları (/yapi-maliyeti, /en/building-cost). Tutarlar derlemede hesap motorlarından üretilir;
// burada yalnız yapı tarifi ve o büyüklüğe özgü notlar durur. Adresler src/data/adresler.ts'tedir.
export type Senaryo = { id: string; tip: 'ev' | 'sinif'; alan: number; kat: number; g: string; tr: { ad: string; baslik: string; seo: string; tarif: string; not: string[] }; en: { ad: string; baslik: string; seo: string; tarif: string; not: string[] } };
export const SENARYO: Senaryo[] = [
  { id: '100-m2-ev-maliyeti', tip: 'ev', alan: 100, kat: 1, g: 'III.B',
    tr: { ad: '100 m² ev', baslik: '100 m² müstakil ev · III. sınıf, B grubu varsayımı', seo: '100 m² Ev Yaklaşık Maliyeti 2026 (III.B)', tarif: 'tek katlı, 100 m² müstakil ev', not: [
      'Bu örnekte 42 m³ üst yapı betonuna 100 × 0,60 = 60 m³ radye temel eklenir, toplam 102 m³ olur. Temel yapılmış ya da ayrı fiyatlanmışsa yalnız 42 m³’ü alın.',
      'Tek katta oturum alanı 100 m²’dir; çatı ve temel de bu alanın tamamına yapılır. Aynı alanı iki kata bölmek ikisini de yarıya indirir, buna karşılık merdiven ve ara döşeme ekler.',
      'Küçük evde m² maliyeti yüksek çıkar. Mutfak, banyo ve tesisat merkezi 100 m²’de de 200 m²’de de bir takımdır; küçük alana bölününce payı büyür.',
      'Belediye sınırı dışındaki kırsal konut 200 m²’nin altındaysa II.C grubuna girer ve resmî bedeli 15.100 TL/m²’dir.'] },
    en: { ad: '100 m² house', baslik: '100 m² detached house · Class III, group B assumption', seo: '100 m² House: Official Cost Basis 2026, Türkiye', tarif: 'a single-storey 100 m² detached house', not: [
      'This example adds a 100 × 0.60 = 60 m³ raft foundation to 42 m³ of superstructure concrete, 102 m³ in total. If the foundation is built or priced separately, use only the 42 m³.',
      'On one floor the footprint is 100 m², so the roof and the foundation cover the full area. Splitting it over two floors halves both but adds a staircase and an extra slab.',
      'Small houses cost more per m². The kitchen, bathroom and plant room are one set at 100 m² and at 200 m²; spread over a small area, their share grows.',
      'A rural house below 200 m² outside municipal limits falls in group II.C, with an official cost of TRY 15,100/m².'] } },
  { id: '150-m2-ev-maliyeti', tip: 'ev', alan: 150, kat: 2, g: 'III.B',
    tr: { ad: '150 m² ev', baslik: '150 m² müstakil ev · III. sınıf, B grubu varsayımı', seo: '150 m² Ev Yaklaşık Maliyeti 2026 (III.B)', tarif: 'iki katlı, 150 m² müstakil ev', not: [
      'İki eşit kat varsayımıyla oturum alanı 75 m²’dir. Betonun 63 m³’ü üst yapıya, 45 m³’ü radye temele aittir. 150 m² inşaat alanı 150 m² kullanılabilir alan demek değildir; net alanı mimari projeden okuyun.',
      'Yapı denetim kapsamı dışında kalma şartı hem alana hem kata bağlıdır: bodrum hariç en çok iki kat ve toplam 200 m². Üçüncü kat eklenirse 150 m²’lik ev de denetime girer.',
      'Bu büyüklükte balkon, bodrum ve kapalı garaj toplam alana hızla eklenir. Hesaba daire alanını değil, ruhsattaki toplam inşaat alanını yazın.'] },
    en: { ad: '150 m² house', baslik: '150 m² detached house · Class III, group B assumption', seo: '150 m² House: Official Cost Basis 2026, Türkiye', tarif: 'a two-storey 150 m² detached house', not: [
      'With two equal floors the footprint is 75 m². Of the concrete, 63 m³ is in the superstructure and 45 m³ in the raft. 150 m² of construction area is not 150 m² of usable space; read the net area from the architectural drawings.',
      'Exemption from building inspection depends on both area and height: at most two storeys above the basement and 200 m² in total. Add a third floor and even a 150 m² house needs inspection.',
      'At this size balconies, a basement and a closed garage quickly add to the total. Enter the total construction area on the permit, not the living area.'] } },
  { id: '200-m2-ev-maliyeti', tip: 'ev', alan: 200, kat: 2, g: 'III.C',
    tr: { ad: '200 m² ev', baslik: '200 m² müstakil ev · III. sınıf, C grubu varsayımı', seo: '200 m² Ev Yaklaşık Maliyeti 2026 (III.C)', tarif: 'iki katlı, 200 m² müstakil ev', not: [
      '200 m² resmî tabloda bir eşiktir. Müstakil konut 200 m²’nin altındaysa III.B (21.050 TL/m²), 200 m² ve üzerindeyse III.C (23.400 TL/m²) grubundadır. 199 m² ile 200 m² arasındaki fark KDV hariç 491.050 TL, örnek %20 KDV ile 589.260 TL’dir. Eşiği bağımsız bölümün brüt inşaat alanına göre okuyun.',
      'Yapı denetiminde sınır farklı okunur: iki katı ve 200 m²’yi geçmeyen müstakil ev kapsam dışıdır. 201 m² olunca denetim zorunlu hâle gelir.',
      'Sınırdaysanız bodrum, çatı arası ve balkonların inşaat alanına nasıl girdiğini projeye başlamadan belediyeye sorun; sonradan çıkan birkaç m² hem grubu hem denetimi değiştirir.'] },
    en: { ad: '200 m² house', baslik: '200 m² detached house · Class III, group C assumption', seo: '200 m² House: Official Cost Basis 2026, Türkiye', tarif: 'a two-storey 200 m² detached house', not: [
      '200 m² is a threshold in the official table. A detached house below 200 m² is in group III.B (TRY 21,050/m²); from 200 m² it moves to III.C (TRY 23,400/m²). The difference between 199 m² and 200 m² is TRY 491,050 excluding VAT, or TRY 589,260 with VAT at the example rate of 20%. Read the threshold against the gross construction area of the independent unit.',
      'Building inspection reads the limit differently: a detached house of up to two storeys and 200 m² is exempt. At 201 m² inspection becomes mandatory.',
      'If you are near the line, ask the municipality how the basement, attic and balconies count before design starts; a few extra m² can change both the group and the inspection duty.'] } },
  { id: '300-m2-ev-maliyeti', tip: 'ev', alan: 300, kat: 2, g: 'III.C',
    tr: { ad: '300 m² ev', baslik: '300 m² müstakil ev · III. sınıf, C grubu varsayımı', seo: '300 m² Ev Yaklaşık Maliyeti 2026 (III.C)', tarif: 'iki katlı, 300 m² müstakil ev', not: [
      'Oturum alanı 150 m², varsayılan radye 90 m³’tür. 126 m³ üst yapı betonuyla toplam 216 m³ olur. Bu bir hesap varsayımıdır; temel tipini zemin etüdü ve statik proje belirler.',
      '300 m² müstakil ev III.C grubundadır. Aynı alan yapı denetimini de zorunlu kılar. 500 m² ve üzerinde grup IV.B olur; birim bedel 23.400 TL’den 33.900 TL’ye çıkar.',
      '500 m² ve altındaki yapılarda denetim hizmet bedeli oranı %3,5’e kadar artırılabilir. Firmayla anlaşmadan önce uygulanan oranı yazılı sorun.',
      'Oturum alanı büyüdükçe açıklıklar da büyür. Salonda kolonsuz geniş açıklık isteniyorsa beton ve donatı oranı varsayılanın üstüne çıkar; statik projeden sonra hesabı yenileyin.'] },
    en: { ad: '300 m² house', baslik: '300 m² detached house · Class III, group C assumption', seo: '300 m² House: Official Cost Basis 2026, Türkiye', tarif: 'a two-storey 300 m² detached house', not: [
      'The footprint is 150 m² and the assumed raft 90 m³. With 126 m³ of superstructure concrete the total is 216 m³. This is a calculation assumption; the ground investigation and structural design decide the foundation type.',
      'A 300 m² detached house is in group III.C. The same area also makes building inspection mandatory. From 500 m² the group becomes IV.B and the unit cost rises from TRY 23,400 to TRY 33,900.',
      'For buildings of 500 m² or less the inspection fee rate can be raised to as much as 3.5%. Ask for the rate in writing before agreeing with the firm.',
      'Spans grow with the footprint. If the living room needs a wide column-free span, concrete and rebar ratios exceed the defaults; redo the calculation after the structural design.'] } },
  { id: 'iii-a-sinifi-yapi-maliyeti', tip: 'sinif', alan: 750, kat: 3, g: 'III.A',
    tr: { ad: 'III. sınıf, A grubu', baslik: '750 m² apartman · III. sınıf, A grubu', seo: 'III.A Grubu Yapı Yaklaşık Maliyeti 2026', tarif: 'üç katlı, 750 m² apartman', not: [
      'Konutta III.A yalnız üç kata kadar (üç kat dahil) apartman tipi yapılar içindir. Üç katın üzerinde ve yapı yüksekliği 21,50 m’ye kadar (dahil) olan konut III.B’ye girer. Bir üst grubu yalnız kat sayısıyla değil, yükseklikle birlikte seçin. Bu örnekte temel miktar oranlarının içindedir.',
      'Soğuk hava ve kimyasal madde deposu gibi özelliği olan depolar da III.A’dadır; genel amaçlı depo II.A’dır ve bedeli yarısından azdır.',
      'Müstakil evi III.A ile hesaplamak sık yapılan bir hatadır. 200 m² altındaki müstakil konut III.B’dedir.'] },
    en: { ad: 'Class III, group A', baslik: '750 m² apartment block · Class III, group A', seo: 'Group III.A Building Cost Basis 2026, Türkiye', tarif: 'a three-storey 750 m² apartment block', not: [
      'For housing, III.A covers apartment blocks up to and including three storeys. Housing above three storeys and up to and including 21.50 m in height is in III.B. Choose the next group by height as well as by the number of storeys. In this example the foundation is within the quantity ratios.',
      'Special-purpose warehouses such as cold or chemical stores are also III.A; a general-purpose warehouse is II.A and costs less than half.',
      'Using III.A for a detached house is a common mistake. A detached house below 200 m² is in III.B.'] } },
  { id: 'iii-b-sinifi-yapi-maliyeti', tip: 'sinif', alan: 1500, kat: 5, g: 'III.B',
    tr: { ad: 'III. sınıf, B grubu', baslik: '1.500 m² apartman · III. sınıf, B grubu', seo: 'III.B Grubu Yapı Yaklaşık Maliyeti 2026', tarif: 'beş katlı, 1.500 m² apartman', not: [
      'Örnekte beş kat ve 21,50 m’yi geçmeyen yapı yüksekliği varsayıldı. Üç katın üzerinde ve yapı yüksekliği 21,50 m’ye kadar (dahil) konutlar III.B’dedir. Şehirdeki orta katlı apartmanların çoğu buraya girer.',
      '200 m²’nin altındaki müstakil evler, ilkokullar, aile sağlığı merkezleri ve apart oteller de bu gruptadır.',
      'Karkas hesabındaki tutar KDV hariç 9.964.411 TL’dir ve yalnız betonarme karkası kapsar. Duvar, tesisat, çatı ve ince işler bu tutarda yoktur.',
      'Kat sayısı değil yapı yüksekliği belirler. Zemini yüksek tavanlı dükkân olan yedi katlı bir bina 21,50 m’yi geçip III.C’ye çıkabilir.'] },
    en: { ad: 'Class III, group B', baslik: '1,500 m² apartment block · Class III, group B', seo: 'Group III.B Building Cost Basis 2026, Türkiye', tarif: 'a five-storey 1,500 m² apartment block', not: [
      'The example assumes five storeys and a building height within 21.50 m. Housing above three storeys and up to and including 21.50 m in height is in III.B. Most mid-rise urban apartment blocks fall here.',
      'Detached houses below 200 m², primary schools, family health centres and aparthotels are in the same group.',
      'The frame calculation gives TRY 9,964,411 excluding VAT and covers the concrete frame only. Walls, services, roof and finishes are not in that amount.',
      'Height decides, not the number of floors. A seven-storey block with a tall ground-floor shop can exceed 21.50 m and move up to III.C.'] } },
  { id: 'iv-a-sinifi-yapi-maliyeti', tip: 'sinif', alan: 6000, kat: 12, g: 'IV.A',
    tr: { ad: 'IV. sınıf, A grubu', baslik: '6.000 m² konut bloğu · IV. sınıf, A grubu', seo: 'IV.A Grubu Yapı Yaklaşık Maliyeti 2026', tarif: 'on iki katlı, 6.000 m² konut bloğu', not: [
      'On iki kat bilgisi tek başına yüksekliği göstermez. Örnekte 30,50 m’nin üzerinde ve 51,50 m’ye kadar yapı yüksekliği varsayıldı.',
      'Yapı yüksekliği 30,50 m’yi geçen ve 51,50 m’ye kadar olan konutlar IV.A’dadır. Üstü IV.B’ye çıkar.',
      '25.000 m²’nin altındaki AVM’ler, fakülteler, fuar alanları ile bir ve iki yıldızlı oteller de bu gruptadır.',
      'Bu yükseklikte perde duvar oranı artar. Varsayılan 0,42 m³/m² beton ve 105 kg/m³ donatı başlangıç oranıdır, statik proje miktarı değildir ve bu yükseklikte düşük kalabilir. Statik projedeki metrajı kullanın.'] },
    en: { ad: 'Class IV, group A', baslik: '6,000 m² residential block · Class IV, group A', seo: 'Group IV.A Building Cost Basis 2026, Türkiye', tarif: 'a twelve-storey 6,000 m² residential block', not: [
      'Twelve storeys alone do not give the height. The example assumes a building height over 30.50 m and up to 51.50 m.',
      'Housing over 30.50 m and up to 51.50 m in height is in IV.A. Above that it moves to IV.B.',
      'Shopping centres under 25,000 m², faculties, exhibition halls and one- and two-star hotels are in the same group.',
      'Shear walls take a larger share at this height. The default 0.42 m³/m² of concrete and 105 kg/m³ of rebar are starting ratios, not design quantities, and can be too low at this height; use the take-off from the structural design.'] } },
];
