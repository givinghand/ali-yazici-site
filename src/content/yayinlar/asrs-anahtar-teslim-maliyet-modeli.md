---
title: "Raf taşıyıcılı otomatik depolar için ön maliyet modeli"
description: "4 koridorlu otomatik depo örneğinde 17 iş kalemiyle tahmini maliyet hesabı. Model varsayımlarını ve kapsam dışı işleri inceleyin."
type: Makale
venue: "Çalışma metni, AKY Teknik Rapor Serisi"
series: "AKY-TR-2026-01"
version: "0.4"
date: 2026-12-18
updated: 2026-12-29
finding: "3.000 ton çelik kullanılan, 4 koridorlu örnekte maliyetin %61'i çelik yapıdan geliyor. Bu senaryoda maliyet en çok koridor sayısına ve çelik tonajına duyarlıydı."
scope: "Teklif öncesi maliyet tahmini. Arsa, radye temel, idari bina, çatı-cephe kaplaması, mühendislik, kâr ve KDV hariç."
next: "Katsayılar en az 3 tamamlanmış projenin gerçekleşen tutarlarıyla karşılaştırıldığında 0.5 sürümü yayımlanacak."
changelog:
  - "0.4 · 29.12.2026 · Dil ve anlatım düzenlendi; ön bütçe kullanımını açıklayan temsili bir örnek eklendi. Hesap yöntemi ve sayısal sonuçlar değişmedi."
  - "0.4 · 21.12.2026 · Örnek senaryo hesap aracının v11 sürümüyle yeniden kuruldu ve 2 sonuç karşılaştırıldı; fiyat tarihi ve kapsam dışı kalemler sabitlendi; tevkifat açıklaması düzeltildi. 22.12.2026'da başlık, özet ve terimler gözden geçirildi; hesap ve sonuçlar değişmedi."
  - "0.3 · 18.12.2026 · İlk yayımlanan metin."
authors: ["Ali K. Yazıcı"]
abstract: "Raf taşıyıcılı (rack-supported) otomatik depolama ve geri alma sistemleri (AS/RS) için teklif öncesinde kullanılabilecek bir ön maliyet modeli sunuyorum. Model, 3.000 ton çelik ve 4 koridor varsayımıyla 17 iş kalemi için yaklaşık 10,3 milyon avro hesaplıyor. Bu, taban alanı başına 1.839 €/m², palet yeri başına 468 € demek; tutarın %61'i çelik yapıdan geliyor. Kâr, KDV ve kapsam dışında bırakılan işler bu tutara dahil değil. Kapsamı daha geniş olan v11 hesabı aynı girdilerle yaklaşık 11,88 milyon avro veriyor. Bu senaryoda maliyet en çok koridor sayısına ve çelik tonajına duyarlıydı: koridor 4'ten 6'ya çıkınca %12,8, tonaj 3.000 tondan 3.500 tona çıkınca %10,4 arttı; her denemede diğer girdiler sabit tutuldu. Gerçekleşen maliyetlerle karşılaştırma henüz tamamlanmadı."
keywords: ["AS/RS", "otomatik depo", "raf taşıyıcılı bina", "maliyet tahmini", "ön maliyet modeli", "keşif cetveli", "istif makinesi (SRM)", "fiyat güncelleme"]
tags: [asrs, maliyet, depo]
lang: tr
wip: true
draft: false
---

## Giriş

Otomatik depolama ve geri alma sistemleri (*Automated Storage and Retrieval Systems*, AS/RS), aynı arsa üzerinde konvansiyonel depoya göre daha fazla palet yeri sağlayabilir. Lojistik, gıda, ilaç ve perakende sektörlerinde kullanılır. Yüksek raflı uygulamalarda raf sistemi çoğu zaman binanın taşıyıcı sistemi olarak da çalışır; çatı ve cephe kaplaması doğrudan raf çerçevelerine bağlanır. Bu çözüm literatürde ve sektörde *rack-supported* ya da *rack-clad* bina olarak anılır.

Yatırım kararının ilk aşamasında işveren ve yüklenicinin elinde genellikle yalnızca kapasite hedefi, kaba bir yerleşim ve çelik tonajı tahmini bulunur. Bu aşamada tedarikçi tekliflerinin toplanması haftalar sürer; buna karşılık bütçe onayı için kalem bazında savunulabilir bir rakama ihtiyaç vardır. Bu çalışmada az girdiyle çalışan, kırılımı görünen ve her katsayısı izlenebilen bir maliyet modeli kurdum.

Önerilen model, yazarın sitesinde yayımlanan [otomatik depo yatırım bütçesi aracının](/araclar/asrs-anahtar-teslim) ilk sürümünde kullanılan yöntemdir. Bu metin yöntemin gerekçesini, varsayımlarını ve sınırlılıklarını belgeler. Araç o günden beri 17 pozdan 100'ün üzerinde kaleme ayrıntılandırılmıştır; 2 sürümün aynı senaryodaki farkı [v11 ile karşılaştırma](#v11-ile-karşılaştırma) bölümünde verilir.

<aside class="anlati" aria-label="Bir örnekle düşünelim">
<p>Bir yatırımcı kapasite hedefini belirlemiş, tedarikçi teklifleri ise henüz tamamlanmamış olsun. İlk bütçe görüşmesinde tek bir toplam vermek yerine çelik, makine ve saha işlerinin hangi kabullerle hesaplandığı ayrı gösterilebilir. Böylece yeni teklif geldiğinde bütün hesabı baştan kurmak yerine ilgili kalem güncellenir; kapsam dışında bırakılan işler de toplamın yanında görünür kalır.</p>
</aside>

## Kapsam ve tanımlar

**Maliyet kapsamı.** Hesap, tanımlı bir kapsam için yatırım maliyetidir. Raf çelik yapısının imalatı ve montajı, istif makineleri ve konveyör sistemleri, zemin rayı ve elektrik altyapısı, ankraj ve grout işleri, yangın algılama ve söndürme, yazılım, mühendislik, proje yönetimi, nakliye ve devreye alma kalemleri modelde yer alır. Arsa, zemin iyileştirme, radye temel ve idari bina kapsam dışıdır; örnek senaryoda çatı-cephe kaplaması ve mühendislik de kapatılmıştır.

**Tahmin sınıfı.** Hesap bir teklif öncesi maliyet tahminidir: kapasite hedefi, kaba yerleşim ve çelik tonajı dışında proje tanımı yoktur. AACE International'ın 18R-97 sayılı önerilen uygulaması süreç endüstrileri için yazılmıştır [1]; oradaki bir tahmin sınıfını ve doğruluk aralığını bu depo modeline doğrudan atamadım. Modelin kendi hata aralığı, tamamlanmış projelerle karşılaştırma yapılınca verilecek.

**Para birimi.** Otomasyon ekipmanı ve çelik malzeme Avrupa pazarında avro ile fiyatlandığı için modelin taban para birimi avrodur. Yerli işçilik ve hizmet kalemleri Türk lirası ile hesaplanır ve dönem kuruyla avroya çevrilir.

## Yöntem

### Girdi seti

Model, kullanıcıdan 3 grup girdi alır:

1. **Geometri ve kapasite:** koridor sayısı *n*, toplam çelik tonajı *T*, taban uzunluğu ve genişliği (*L*, *W*), yapı yüksekliği *H*, palet yeri sayısı, raf ayağı ve ayak başına ankraj adedi, zemin rayı uzunluğu.
2. **Teknik seçenekler:** depo tipi, taban formu, çelik sınıfı (S235–S460), korozyon koruması, cıvata sınıfı, deprem bağlantı sıklığı, istif makinesi tipi, konveyör tipi ve transfer yoğunluğu, yazılım kapsamı, zemin ve grout tipi, yangın sistemi, vardiya düzeni.
3. **Ekonomik girdiler:** TÜFE, Yİ-ÜFE ve avro kuru (canlı ya da senaryo), kâr oranı, KDV ve tevkifat oranı.

Girdi eksik olduğunda model sıfır yazmak yerine ilgili kalemi "EKSİK VERİ" olarak işaretler. Böylece eksik bir girdinin toplamı sessizce düşürmesi engellenir.

### Maliyet kırılım yapısı

Toplam maliyet, 4 grup altında 17 poza ayrılmıştır (Tablo 1). Her pozun birim fiyatı bir katsayı tablosundan, miktarı ise girdilerden türetilir. Her poz için ayrıca bir *veri kaynağı* etiketi tutulur: tedarikçi teklifi, önceki projeden gerçekleşen değer, doğrulanmamış tahmin ya da girilmedi. Bu etiketler, toplam maliyetin ne kadarının doğrulanmış veriye dayandığını gösteren bir oran olarak raporlanır.

<div class="tbl-cap">Tablo 1. Keşif cetveli (BOQ) poz yapısı</div>

| Grup | Poz | Kalem | Birim |
|---|---|---|---|
| 1. Çelik yapı | 1.01 | Çelik malzeme (imalat, kaplama, cıvata) | ton |
| | 1.02 | Çelik montaj işçiliği (ekip, vinç, sarf) | kişi-gün |
| 2. Otomasyon | 2.01 | İstif makinesi (SRM, stacker crane) | adet |
| | 2.02 | Konveyör sistemleri | m |
| | 2.03 | Zemin rayı ve busbar | m |
| | 2.04 | Elektrik, pano ve saha kablolaması | koridor |
| 3. İnşaat, zarf, yangın | 3.01–3.02 | Kimyasal ankraj (malzeme, işçilik) | adet |
| | 3.03–3.04 | Ayak groutu (malzeme, işçilik) | ayak |
| | 3.05 | Yangın algılama ve sprinkler (ESFR, raf içi) | m² |
| | 3.06 | Çatı ve cephe kaplaması (rack-clad zarf) | m² |
| 4. Yazılım, yönetim, risk | 4.01 | WMS / WCS / PLC yazılımı | koridor |
| | 4.02 | Mühendislik ve statik proje | paket |
| | 4.03 | Proje yönetimi ve süpervizörlük | ay |
| | 4.04 | Nakliye, FAT/SAT ve devreye alma | ton |
| | 4.05 | Genel gider, sigorta ve risk | paket |

### Çelik malzeme birim fiyatı

Çelik malzemenin ton başına birim fiyatı, S235 sınıfı baz fiyat üzerine çelik sınıfı katsayısı ile kaplama ve cıvata ek bedellerinin eklenmesiyle bulunur:

<div class="eq"><span><i>c</i><sub>s</sub> = <i>p</i><sub>0</sub> · <i>k</i><sub>sınıf</sub> + Δ<sub>kaplama</sub> + Δ<sub>cıvata</sub></span><span class="eqn">(1)</span></div>

Burada *p*<sub>0</sub> = 1.350 €/t baz fiyattır. Sınıf katsayısı S235 için 1,00, S355 için 1,09, S420/S460 için 1,16 alınmıştır. Kaplama eki pregalvaniz için 140 €/t, sıcak daldırma galvaniz için 340 €/t; cıvata eki 8.8 elektro galvaniz için 65 €/t'dir. Raf elemanlarının tasarımı EN 15512 [2], depremli bölgelerde ise EN 16681 [3] ve FEM 10.2.08 [4] esaslarına göre yapıldığından, deprem bağlantı sıklığı çelik birim fiyatına değil, montaj işçiliğine ve tonaja yansıtılmıştır.

### Montaj işçiliği

Montaj işçiliği, çelik tonajı ile fiziksel montaj verimliliğinin çarpımından elde edilen kişi-gün (*N*; önceki sürümlerdeki adıyla adam-gün) üzerinden hesaplanır. Ölçek etkisi için bir düzeltme katsayısı tanımlanmıştır:

<div class="eq"><span><i>β</i> = <i>k</i><sub>tip</sub> · <i>k</i><sub>form</sub> · ( 0,7 + 0,3 · <i>n</i> · <i>t</i><sub>0</sub> / <i>T</i> )</span><span class="eqn">(2)</span></div>

<div class="eq"><span><i>N</i> = <i>T</i> · <i>e</i> · <i>β</i></span><span class="eqn">(3)</span></div>

Burada *e* = 3,15 kişi-gün/t montaj verimliliği, *t*<sub>0</sub> = 900 t/koridor ölçek bazıdır. Koridor başına tonaj arttıkça (büyük ölçekli projeler) *β* küçülür, yani ton başına işçilik azalır. Toplam kişi-gün 5 alt ekibe paylaştırılır (Tablo 2). Her ekip için pik kişi sayısı, işçi devir çarpanı, tork cihazı ve erişim ekipmanı ihtiyacı ayrıca hesaplanır; deprem bağlantı sıklığı yalnızca bağlantı elemanlarını ören 2 numaralı ekibin kişi-gün değerini çarpar.

<div class="tbl-cap">Tablo 2. Montaj alt ekipleri ve kişi-gün payları</div>

| No | Ekip | Pay |
|---|---|---|
| 1 | Tezgâhta modül montajı ve sıkım | 0,28 |
| 2 | Modüller arası bağlantı (deprem, erişim) | 0,30 |
| 3 | Cıvata tamamlama ve tork sıkımı | 0,20 |
| 4 | Ayak harita kontrolü ve ön hazırlık | 0,10 |
| 5 | Ayak toplama tezgâhı | 0,12 |

Ekiplere ek olarak vinç operatörleri, harita ve forklift destek kadrosu, kule veya mobil vinç kirası ve el aletleri hesaba katılır. Proje süresi, toplam kişi-günün aylık 1.440 kişi-günlük standart kapasiteye bölünmesiyle bulunur ve en az 3 ay alınır. Vinç adedi her 2 koridora 1 vinç olacak şekilde belirlenir.

### Otomasyon kalemleri

İstif makinesi birim fiyatı, tek derinlikli palet makinesi için 380.000 € baz alınarak makine tipi (çift derinlikli ×1,18, yüksek hızlı çift mast ×1,32) ve depo tipi katsayısıyla çarpılır. Bu modelde her koridor için bir istif makinesi varsayılmıştır. Makinelerin çevrim süresi ve hesap esasları FEM 9.851 [5] ve FEM 9.831 [6] dokümanlarında tanımlıdır; bu sürüm çevrim süresini bir girdi olarak almamakta, kapasite hedefinin koridor sayısıyla karşılandığını varsaymaktadır. Konveyör birim fiyatı 1.650 €/m baz değerin konveyör tipi ve transfer yoğunluğu katsayılarıyla çarpılmasıyla bulunur.

### Endeks ve kur güncellemesi

Türk lirası bazlı işçilik ve hizmet tarifeleri, model baz ayından son yayımlanan aya kadar güncellenir. İşçilik kalemleri için TÜFE ile asgari ücret artışının eşit ağırlıklı ortalaması, konaklama ve sarf malzemesi gibi kalemler için Yİ-ÜFE kullanılır:

<div class="eq"><span><i>ε</i><sub>işçilik</sub> = 0,5 · ( TÜFE<sub>t</sub> / TÜFE<sub>0</sub> ) + 0,5 · ( AÜ<sub>t</sub> / AÜ<sub>0</sub> )</span><span class="eqn">(4)</span></div>

Burada AÜ asgari ücreti, 0 alt indisi model baz ayını, *t* alt indisi son yayımlanan ayı gösterir. Güncellenmiş Türk lirası tutarlar TCMB avro satış kuruyla avroya çevrilir. Kurun canlı olarak alınamadığı durumda son yayımlanan bülten kullanılır. Yapım işlerinde sözleşme sonrası fiyat farkı hesabının mevzuattaki karşılığı Yapım İşleri Fiyat Farkı Esaslarıdır [7]; model bu esasları uygulamaz, yalnızca teklif tarihine kadar olan değişimi yansıtır.

### Genel gider, kâr ve vergi

Pozların toplamına %5 genel gider, sigorta (CAR/EAR) ve beklenmeyen gider payı eklenir. Kâr oranı kullanıcı tarafından seçilir. KDV, matrahın tamamı üzerinden hesaplanır. Tevkifat bu tutarı ya da işin maliyetini azaltmaz, yalnızca vergiyi kimin yatıracağını belirler: 4/10 tevkifatlı bir yapım işinde %20 KDV'nin 8 puanını alıcı doğrudan vergi dairesine öder, 12 puanı yükleniciye ödenir. Bu ayrım maliyet toplamında değil, tahsilat ve nakit akışında gösterilir.

## Örnek uygulama

Model, Tablo 3'teki örnek senaryo ile çalıştırılmıştır. Senaryo varsayımsaldır ve belirli bir projeyi temsil etmez. Fiyatlar 18.12.2026 tarihinde sabitlenmiştir: endeksler baz değerde (×1,00), kur 55,00 ₺/€. Çatı-cephe kaplaması ve mühendislik paketi kapsam dışıdır; arsa, zemin iyileştirme, radye temel, idari bina, kâr ve KDV de rakamlara dahil değildir.

<div class="tbl-cap">Tablo 3. Örnek senaryo girdileri</div>

| Girdi | Değer |
|---|---|
| Depo tipi / koridor sayısı | Paletli AS/RS / 4 |
| Çelik tonajı, sınıf, kaplama | 3.000 t, S355, pregalvaniz |
| Taban ölçüleri, yükseklik | 140 m × 40 m, 32 m |
| Palet yeri / raf ayağı | 22.000 / 1.400 (ayak başı 4 ankraj) |
| Konveyör / zemin rayı | 350 m palet konveyörü / 560 m |
| İstif makinesi / yazılım / yangın | Tek derinlikli / WCS + ERP / tavan + raf içi |
| Vardiya | Çift vardiya, Pazar ve ek mesai |
| Fiyat tarihi / kur | 18.12.2026 / 55,00 ₺/€ |
| Kapsam dışı | Çatı ve cephe, mühendislik, radye temel, arsa, idari bina, kâr, KDV |

Sonuçlar Tablo 4'te grup bazında özetlenmiştir. Kâr ve KDV hariç toplam maliyet 10.298.226 € (55,00 ₺/€ kurla yaklaşık 566,4 milyon ₺) olarak hesaplanmıştır. Montaj için 10.017 kişi-gün ve yaklaşık 7 aylık süre öngörülmüştür.

<div class="tbl-cap">Tablo 4. Örnek senaryo sonuçları (kâr ve KDV hariç)</div>

| Grup | Tutar (€) | Pay |
|---|---:|---:|
| 1. Çelik yapı | 6.288.570 | %61,1 |
| 2. Otomasyon ve konveyör | 2.351.100 | %22,8 |
| 3. İnşaat, zarf ve yangın | 625.164 | %6,1 |
| 4. Yazılım, yönetim ve risk | 1.033.392 | %10,0 |
| **Toplam** | **10.298.226** | **%100** |
| Taban alanı birim maliyeti | 1.839 €/m² | |
| Palet yeri başına maliyet | 468 €/palet | |

Çelik yapının toplam içindeki payının %61 çıkması, raf taşıyıcılı sistemlerde bu senaryoda maliyetin ağırlıklı olarak tonaja bağlı olduğunu gösterir. Çatı-cephe kaplaması ve mühendislik dahil edildiğinde bu payın bir miktar düşmesi beklenir.

## v11 ile karşılaştırma

Aynı senaryo hesap aracının v11 sürümünde de hesaplandı. Tonaj, koridor, taban, palet, ayak, ray ve konveyör girdileri ile 55,00 ₺/€ kuru aynıdır; çatı-cephe ve mühendislik kalemleri kapalıdır. Araç bu girdilerle 11.878.847 € verir, yani metindeki sonuçtan 1.580.621 € (%15,3) yüksektir.

<div class="tbl-cap">Tablo 5. Aynı senaryoda 2 sürüm (kâr ve KDV hariç)</div>

| Gösterge | Bu metin (17 poz) | Araç v11 (109 kalem) |
|---|---:|---:|
| Toplam maliyet | 10.298.226 € | 11.878.847 € |
| Montaj işçiliği | 10.017 kişi-gün | 10.017 kişi-gün |
| Montaj süresi | yaklaşık 7 ay | 10 ay |
| Çelik malzeme ve montaj payı | %61,1 | %43,2 |
| Finansal kalemler | %5 genel gider ve risk | 1.122.276 € (sigorta, teminat, finansman, kur riski, beklenmeyen gider) |
| Saha altyapısı ve şantiye giderleri | pozların içinde | 1.007.983 € ayrı kalem |

Fark tonaj ya da verim varsayımından gelmez; kişi-gün 2 hesapta da aynıdır. Araç, metinde tek yüzdeyle geçilen genel gider ve riski, saha altyapısını, şantiye giderlerini ve test kalemlerini ayrı ayrı fiyatlar. Süreyi de vinç sayısı ve vinç başına aylık kapasiteden türettiği için daha uzun bulur. Çelik payının %43'e inmesi aynı nedendendir: çelik ucuzlamamış, yanındaki kalemler görünür hâle gelmiştir. Araçtaki TL kalemleri güncel endeksle yenilendiğinden sonuç zamanla değişir; buradaki rakam 21.12.2026 tarihlidir. Aracın 22.12.2026'daki v13 sürümü istif makinesi ve bina kalemlerini bağımsız teknik denetimin fiyat kartlarıyla yeniden kurduğu, kapı, rampa ve ekipman nakliyesini proje büyüklüğüne bağladığı, 24.12.2026'da da radye, yangın, elektrik altyapısı ve bina kabuğunu AS/RS kapsamı dışına aldığı için aynı girdiler (tek derinlikli, 14 kat) 24.12.2026'da 10.300.867 € verdi (referans proje 30 m saçağa göre kalibre); Tablo 5 v11 değerlerini korur. Araç bu girdilerde girilen kapasitenin ve tonajın geometriyle uyuşmadığını da uyarır; bu, aşağıdaki 2. sınırlılığın sayısal karşılığıdır.

## Duyarlılık analizi

Her girdi tek tek değiştirilerek toplam maliyetteki değişim incelenmiştir (Tablo 6). Analiz 17 pozluk model üzerinde yapılmıştır. Diğer tüm girdiler örnek senaryodaki değerinde tutulmuştur.

<div class="tbl-cap">Tablo 6. Tek değişkenli duyarlılık (toplam maliyet, €)</div>

| Değişiklik | Toplam (€) | Fark |
|---|---:|---:|
| Koridor sayısı 4 → 6 | 11.613.472 | +%12,8 |
| Çelik tonajı 3.000 → 3.500 t | 11.374.057 | +%10,4 |
| Çelik tonajı 3.000 → 2.500 t | 9.228.137 | −%10,4 |
| Kaplama: sıcak daldırma galvaniz | 10.928.226 | +%6,1 |
| TÜFE +%25 | 10.618.998 | +%3,1 |
| İstif makinesi: çift derinlikli | 10.585.506 | +%2,8 |
| Deprem bağlantısı her aksta | 10.452.857 | +%1,5 |
| Kur 55 → 50 ₺/€ | 10.427.741 | +%1,3 |
| Vardiya: yalnız gündüz | 10.159.139 | −%1,3 |
| Kur 55 → 70 ₺/€ | 10.020.692 | −%2,7 |
| Çelik sınıfı: S235 | 9.915.501 | −%3,7 |

Bu senaryoda maliyet en çok koridor sayısına ve çelik tonajına duyarlıydı. Koridor sayısı 4'ten 6'ya, tonaj 3.000 tondan 2.500 ve 3.500 tona değiştirildi; her denemede öbür girdiler Tablo 3'teki değerinde kaldı. Aralıklar farklı olduğu için yüzdeleri doğrudan bir etki sıralaması saymayın. Kurun etkisi ters yöndedir: avro bazlı toplam, Türk lirası değer kaybettikçe *azalmaktadır*. Bunun nedeni, yerli işçilik ve hizmet tarifelerinin endeksle güncellenmesine karşın kurdan daha yavaş artmasıdır. Ancak bu durum, endekslerin kur ile birlikte hareket etmediği kısa bir dönem için geçerlidir; gerçek projelerde endeks ve kur birlikte senaryolaştırılmalıdır.

## Tartışma ve sınırlılıklar

Modelin en önemli sınırlılığı katsayılarının kaynağıdır. Katsayı tablosundaki değerlerin tamamı şu an "doğrulanmamış tahmin" olarak etiketlidir; örnek senaryoda doğrulanmış veriye dayanan maliyet oranı %0'dır. Bu nedenle sonuçlar, karşılaştırma ve senaryo üretme amacıyla kullanılmalı, bütçe rakamı olarak doğrudan alınmamalıdır.

Modelin 2. sınırlılığı, kapasite ile geometri arasındaki ilişkinin modelde kurulmamış olmasıdır. Tonaj, koridor sayısı ve palet adedi birbirinden bağımsız girdi olarak alınmaktadır; gerçekte bu 3’ü raf yüksekliği, palet ölçüsü ve yük sınıfı üzerinden birbirine bağlıdır. 3. olarak, istif makinesi sayısı yalnızca koridor sayısından türetilmekte; saatlik giriş-çıkış hedefi ve çevrim süresi henüz hesaba katılmamaktadır.

Son olarak, zemin düzlemsellik toleransları (EN 15620 [8]) ve bunun beton maliyetine etkisi model kapsamı dışında kalmıştır. Raf taşıyıcılı yapılarda bu kalem ayrı bir inşaat bütçesi olarak ele alınmalıdır.

## Sonraki adımlar

Bu çalışma metninin sonraki sürümleri için öngörülen adımlar şunlardır:

1. Tamamlanmış en az 3 projenin gerçekleşen maliyetleriyle katsayıların kalibre edilmesi ve doğrulanmış veri oranının raporlanması.
2. Palet ölçüsü, yük sınıfı ve yükseklikten tonaj tahmini yapan bir alt model eklenmesi.
3. FEM 9.851 çevrim süresi esaslarıyla saatlik kapasiteden makine sayısının türetilmesi.
4. Monte Carlo benzetimiyle tek nokta tahmin yerine tahmin aralığı verilmesi.
5. Duyarlılık analizinin v11 kalem yapısıyla yinelenmesi.

## Kaynaklar

1. AACE International. *Recommended Practice No. 18R-97: Cost Estimate Classification System — As Applied in Engineering, Procurement, and Construction for the Process Industries.* Morgantown, WV: AACE International.
2. CEN. *EN 15512: Steel static storage systems — Adjustable pallet racking systems — Principles for structural design.* Brüksel: European Committee for Standardization.
3. CEN. *EN 16681: Steel static storage systems — Adjustable pallet racking systems — Principles for seismic design.* Brüksel: European Committee for Standardization.
4. FEM. *FEM 10.2.08: Recommendations for the design of static steel pallet racking in seismic conditions.* Brüksel: Fédération Européenne de la Manutention.
5. FEM. *FEM 9.851: Performance data of S/R machines — Cycle times.* Brüksel: Fédération Européenne de la Manutention.
6. FEM. *FEM 9.831: Calculation principles of storage and retrieval machines.* Brüksel: Fédération Européenne de la Manutention.
7. T.C. Bakanlar Kurulu. *Yapım İşleri Fiyat Farkı Esasları.* Resmî Gazete, 2013.
8. CEN. *EN 15620: Steel static storage systems — Adjustable pallet racking — Tolerances, deformations and clearances.* Brüksel: European Committee for Standardization.
