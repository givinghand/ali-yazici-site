---
title: "Raf Taşıyıcılı Otomatik Depo (ASRS) Yatırımlarında Anahtar Teslim Maliyet Analizi: Parametrik Bir Tahmin Modeli"
type: Makale
venue: "Çalışma metni, AKY Teknik Rapor Serisi"
series: "AKY-TR-2026-01"
version: "0.3"
date: 2026-12-18
authors: ["Ali K. Yazıcı"]
abstract: "Bu çalışma, raf taşıyıcılı (rack-supported) otomatik depolama ve geri alma sistemleri (ASRS) için teklif öncesi aşamada kullanılabilecek parametrik bir anahtar teslim maliyet modeli önermektedir. Model; çelik tonajı, koridor sayısı, taban geometrisi ve kapsam seçeneklerinden yola çıkarak 17 pozluk bir keşif cetveli (BOQ) üretir, montaj işçiliğini beş alt ekip üzerinden adam-gün olarak hesaplar ve Türk lirası bazlı kalemleri TÜFE, Yİ-ÜFE ve TCMB avro kuruyla güncelleyerek sonucu avro ve Türk lirası olarak verir. 4 koridorlu, 3.000 ton çelikli örnek bir senaryoda model, kâr ve KDV hariç yaklaşık 10,3 milyon € maliyet, 1.839 €/m² taban alanı birim maliyeti ve 468 €/palet adresi göstergesi vermiştir; maliyetin %61'i çelik yapıdan kaynaklanmaktadır. Duyarlılık analizinde koridor sayısı ve çelik tonajı en etkili girdiler olarak öne çıkmıştır. Modelin katsayıları henüz saha verisiyle doğrulanmamıştır; metin çalışma aşamasındadır."
keywords: ["ASRS", "otomatik depo", "raf taşıyıcılı bina", "maliyet tahmini", "parametrik model", "keşif cetveli", "stacker crane", "fiyat farkı"]
tags: [asrs, maliyet, depo]
lang: tr
wip: true
draft: false
---

## Giriş

Otomatik depolama ve geri alma sistemleri (*Automated Storage and Retrieval Systems*, ASRS), aynı arsa üzerinde konvansiyonel depoya göre çok daha fazla palet adresi sağladığı için lojistik, gıda, ilaç ve perakende sektörlerinde hızla yaygınlaşmaktadır. Yüksekliği 30–45 metreye ulaşan bu yapılarda raf sistemi çoğu zaman binanın taşıyıcı sistemi olarak da çalışır; çatı ve cephe kaplaması doğrudan raf çerçevelerine bağlanır. Bu çözüm literatürde ve sektörde *rack-supported* ya da *rack-clad* bina olarak anılır.

Yatırım kararının ilk aşamasında işveren ve yüklenicinin elinde genellikle yalnızca kapasite hedefi, kaba bir yerleşim ve çelik tonajı tahmini bulunur. Bu aşamada tedarikçi tekliflerinin toplanması haftalar sürer; buna karşılık bütçe onayı için kalem bazında savunulabilir bir rakama ihtiyaç vardır. Bu çalışmanın amacı, tam olarak bu boşluğu dolduran, girdileri az, kırılımı şeffaf ve her katsayısı izlenebilir bir maliyet modeli ortaya koymaktır.

Önerilen model, yazarın sitesinde yayımlanan [ASRS anahtar teslim hesap motorunun](/araclar/asrs-anahtar-teslim) arkasındaki yöntemdir. Hesap motoru, aynı modelin bir hesap tablosu sürümüyle hücre hücre eşleşecek şekilde kodlanmıştır; bu metin ise yöntemin gerekçesini, varsayımlarını ve sınırlılıklarını belgelemektedir.

## Kapsam ve tanımlar

**Anahtar teslim kapsamı.** Bu çalışmada "anahtar teslim" ifadesi; raf çelik yapısının imalatı ve montajı, stacker crane ve konveyör sistemleri, zemin rayı ve elektrik altyapısı, ankraj ve grout işleri, yangın algılama ve söndürme, yazılım, mühendislik, proje yönetimi, nakliye ve devreye alma kalemlerini kapsar. Arsa, zemin iyileştirme, radye temel ve idari bina kapsam dışıdır.

**Tahmin sınıfı.** Girdi düzeyi bakımından model, AACE International'ın 18R-97 sayılı önerilen uygulamasındaki sınıflandırmaya göre *Sınıf 4* (fizibilite) tahminine karşılık gelir [1]. Bu sınıf için beklenen doğruluk aralığı alt tarafta −%15 ile −%30, üst tarafta +%20 ile +%50 arasındadır. Modelin ürettiği tek rakam, bu aralığın merkezi olarak okunmalıdır.

**Para birimi.** Otomasyon ekipmanı ve çelik malzeme Avrupa pazarında avro ile fiyatlandığı için modelin taban para birimi avrodur. Yerli işçilik ve hizmet kalemleri Türk lirası ile hesaplanır ve dönem kuruyla avroya çevrilir.

## Yöntem

### Girdi seti

Model, kullanıcıdan üç grup girdi alır:

1. **Geometri ve kapasite:** koridor sayısı *n*, toplam çelik tonajı *T*, taban uzunluğu ve genişliği (*L*, *W*), yapı yüksekliği *H*, palet adresi sayısı, raf ayağı ve ayak başına ankraj adedi, zemin rayı uzunluğu.
2. **Teknik seçenekler:** depo tipi, taban formu, çelik sınıfı (S235–S460), korozyon koruması, cıvata sınıfı, deprem bağlantı sıklığı, stacker crane tipi, konveyör tipi ve transfer yoğunluğu, yazılım kapsamı, zemin ve grout tipi, yangın sistemi, vardiya düzeni.
3. **Ekonomik girdiler:** TÜFE, Yİ-ÜFE ve avro kuru (canlı ya da senaryo), kâr oranı, KDV ve tevkifat oranı.

Girdi eksik olduğunda model sıfır yazmak yerine ilgili kalemi "EKSİK VERİ" olarak işaretler. Böylece eksik bir girdinin toplamı sessizce düşürmesi engellenir.

### Maliyet kırılım yapısı

Toplam maliyet, dört grup altında 17 poza ayrılmıştır (Tablo 1). Her pozun birim fiyatı bir katsayı tablosundan, miktarı ise girdilerden türetilir. Her poz için ayrıca bir *veri kaynağı* etiketi tutulur: tedarikçi teklifi, önceki projeden gerçekleşen değer, doğrulanmamış tahmin ya da girilmedi. Bu etiketler, toplam maliyetin ne kadarının doğrulanmış veriye dayandığını gösteren bir oran olarak raporlanır.

<div class="tbl-cap">Tablo 1. Keşif cetveli (BOQ) poz yapısı</div>

| Grup | Poz | Kalem | Birim |
|---|---|---|---|
| 1. Çelik yapı | 1.01 | Çelik malzeme (imalat, kaplama, cıvata) | ton |
| | 1.02 | Çelik montaj işçiliği (ekip, vinç, sarf) | adam-gün |
| 2. Otomasyon | 2.01 | Stacker crane | adet |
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

Montaj işçiliği, çelik tonajı ile fiziksel montaj verimliliğinin çarpımından elde edilen adam-gün (AG) üzerinden hesaplanır. Ölçek etkisi için bir düzeltme katsayısı tanımlanmıştır:

<div class="eq"><span><i>β</i> = <i>k</i><sub>tip</sub> · <i>k</i><sub>form</sub> · ( 0,7 + 0,3 · <i>n</i> · <i>t</i><sub>0</sub> / <i>T</i> )</span><span class="eqn">(2)</span></div>

<div class="eq"><span><i>AG</i> = <i>T</i> · <i>e</i> · <i>β</i></span><span class="eqn">(3)</span></div>

Burada *e* = 3,15 AG/t montaj verimliliği, *t*<sub>0</sub> = 900 t/koridor ölçek bazıdır. Koridor başına tonaj arttıkça (büyük ölçekli projeler) *β* küçülür, yani ton başına işçilik azalır. Toplam AG beş alt ekibe paylaştırılır (Tablo 2). Her ekip için pik kişi sayısı, işçi devir çarpanı, tork cihazı ve yüksekte çalışma ekipmanı ihtiyacı ayrıca hesaplanır; deprem bağlantı sıklığı yalnızca bağlantı elemanlarını ören 2 numaralı ekibin AG değerini çarpar.

<div class="tbl-cap">Tablo 2. Montaj alt ekipleri ve AG payları</div>

| No | Ekip | Pay |
|---|---|---|
| 1 | Tezgâhta modül montajı ve sıkım | 0,28 |
| 2 | Modüller arası bağlantı (deprem, yüksekte çalışma) | 0,30 |
| 3 | Cıvata tamamlama ve tork sıkımı | 0,20 |
| 4 | Ayak harita kontrolü ve ön hazırlık | 0,10 |
| 5 | Ayak toplama tezgâhı | 0,12 |

Ekiplere ek olarak vinç operatörleri, İSG, harita ve forklift destek kadrosu, kule veya mobil vinç kirası ve el aletleri hesaba katılır. Proje süresi, toplam AG'nin aylık 1.440 AG'lik standart kapasiteye bölünmesiyle bulunur ve en az üç ay alınır. Vinç adedi her iki koridora bir vinç olacak şekilde belirlenir.

### Otomasyon kalemleri

Stacker crane birim fiyatı, tek derinlikli palet makinesi için 380.000 € baz alınarak crane tipi (çift derinlik ×1,18, yüksek hızlı çift mast ×1,32) ve depo tipi katsayısıyla çarpılır. Makine sayısı koridor sayısına eşittir. Makinelerin çevrim süresi ve hesap esasları FEM 9.851 [5] ve FEM 9.831 [6] dokümanlarında tanımlıdır; bu sürüm çevrim süresini bir girdi olarak almamakta, kapasite hedefinin koridor sayısıyla karşılandığını varsaymaktadır. Konveyör birim fiyatı 1.650 €/m baz değerin konveyör tipi ve transfer yoğunluğu katsayılarıyla çarpılmasıyla bulunur.

### Endeks ve kur güncellemesi

Türk lirası bazlı işçilik ve hizmet tarifeleri, model baz ayından son yayımlanan aya kadar güncellenir. İşçilik kalemleri için TÜFE ile asgari ücret artışının eşit ağırlıklı ortalaması, konaklama ve kişisel koruyucu donanım gibi kalemler için Yİ-ÜFE kullanılır:

<div class="eq"><span><i>ε</i><sub>işçilik</sub> = 0,5 · ( TÜFE<sub>t</sub> / TÜFE<sub>0</sub> ) + 0,5 · ( AÜ<sub>t</sub> / AÜ<sub>0</sub> )</span><span class="eqn">(4)</span></div>

Burada AÜ asgari ücreti, 0 alt indisi model baz ayını, *t* alt indisi son yayımlanan ayı gösterir. Güncellenmiş Türk lirası tutarlar TCMB avro satış kuruyla avroya çevrilir. Kurun canlı olarak alınamadığı durumda son yayımlanan bülten kullanılır. Yapım işlerinde sözleşme sonrası fiyat farkı hesabının mevzuattaki karşılığı Yapım İşleri Fiyat Farkı Esaslarıdır [7]; model bu esasları uygulamaz, yalnızca teklif tarihine kadar olan değişimi yansıtır.

### Genel gider, kâr ve vergi

Pozların toplamına %5 genel gider, sigorta (CAR/EAR) ve beklenmeyen gider payı eklenir. Kâr oranı kullanıcı tarafından seçilir. KDV, tevkifatlı seçeneklerde yüklenicinin fiilen tahsil ettiği oran üzerinden hesaplanır; örneğin 4/10 tevkifatlı yapım işlerinde %20 KDV'nin %12'si yüklenici tarafından tahsil edilir.

## Örnek uygulama

Model, Tablo 3'teki örnek senaryo ile çalıştırılmıştır. Senaryo varsayımsaldır ve belirli bir projeyi temsil etmez. Endeksler baz değerde (×1,00), kur 55,00 ₺/€ olarak sabitlenmiş; çatı-cephe kaplaması ile mühendislik paketi fiyatı girilmediği için kapsam dışı bırakılmıştır.

<div class="tbl-cap">Tablo 3. Örnek senaryo girdileri</div>

| Girdi | Değer |
|---|---|
| Depo tipi / koridor sayısı | Palet ASRS / 4 |
| Çelik tonajı, sınıf, kaplama | 3.000 t, S355, pregalvaniz |
| Taban ölçüleri, yükseklik | 140 m × 40 m, 32 m |
| Palet adresi / raf ayağı | 22.000 / 1.400 (ayak başı 4 ankraj) |
| Konveyör / zemin rayı | 350 m palet konveyörü / 560 m |
| Crane / yazılım / yangın | Tek derinlik / WCS + ERP / tavan + raf içi |
| Vardiya | Çift vardiya, Pazar ve ek mesai |

Sonuçlar Tablo 4'te grup bazında özetlenmiştir. Kâr ve KDV hariç toplam maliyet 10.298.226 € (55,00 ₺/€ kurla yaklaşık 566,4 milyon ₺) olarak hesaplanmıştır. Montaj için 10.017 AG ve yaklaşık 7 aylık süre öngörülmüştür.

<div class="tbl-cap">Tablo 4. Örnek senaryo sonuçları (kâr ve KDV hariç)</div>

| Grup | Tutar (€) | Pay |
|---|---:|---:|
| 1. Çelik yapı | 6.288.570 | %61,1 |
| 2. Otomasyon ve konveyör | 2.351.100 | %22,8 |
| 3. İnşaat, zarf ve yangın | 625.164 | %6,1 |
| 4. Yazılım, yönetim ve risk | 1.033.392 | %10,0 |
| **Toplam** | **10.298.226** | **%100** |
| Taban alanı birim maliyeti | 1.839 €/m² | |
| Palet adresi başına maliyet | 468 €/palet | |

Çelik yapının toplam içindeki payının %61 çıkması, raf taşıyıcılı sistemlerde maliyetin ağırlıklı olarak tonaja bağlı olduğunu doğrulamaktadır. Çatı-cephe kaplaması ve mühendislik dahil edildiğinde bu payın bir miktar düşmesi beklenir.

## Duyarlılık analizi

Her girdi tek tek değiştirilerek toplam maliyetteki değişim incelenmiştir (Tablo 5). Diğer tüm girdiler örnek senaryodaki değerinde tutulmuştur.

<div class="tbl-cap">Tablo 5. Tek değişkenli duyarlılık (toplam maliyet, €)</div>

| Değişiklik | Toplam (€) | Fark |
|---|---:|---:|
| Koridor sayısı 4 → 6 | 11.613.472 | +%12,8 |
| Çelik tonajı 3.000 → 3.500 t | 11.374.057 | +%10,4 |
| Çelik tonajı 3.000 → 2.500 t | 9.228.137 | −%10,4 |
| Kaplama: sıcak daldırma galvaniz | 10.928.226 | +%6,1 |
| TÜFE +%25 | 10.618.998 | +%3,1 |
| Crane: çift derinlik | 10.585.506 | +%2,8 |
| Deprem bağlantısı her aksta | 10.452.857 | +%1,5 |
| Kur 55 → 50 ₺/€ | 10.427.741 | +%1,3 |
| Vardiya: yalnız gündüz | 10.159.139 | −%1,3 |
| Kur 55 → 70 ₺/€ | 10.020.692 | −%2,7 |
| Çelik sınıfı: S235 | 9.915.501 | −%3,7 |

Koridor sayısı ve çelik tonajı, beklendiği gibi en etkili iki girdidir. Dikkat çekici bir bulgu kurun etkisinin yönüdür: avro bazlı toplam, Türk lirası değer kaybettikçe *azalmaktadır*. Bunun nedeni, yerli işçilik ve hizmet tarifelerinin endeksle güncellenmesine karşın kurdan daha yavaş artmasıdır. Ancak bu durum, endekslerin kur ile birlikte hareket etmediği kısa bir dönem için geçerlidir; gerçek projelerde endeks ve kur birlikte senaryolaştırılmalıdır.

## Tartışma ve sınırlılıklar

Modelin en önemli sınırlılığı katsayılarının kaynağıdır. Katsayı tablosundaki değerlerin tamamı şu an "doğrulanmamış tahmin" olarak etiketlidir; örnek senaryoda doğrulanmış veriye dayanan maliyet oranı %0'dır. Bu nedenle sonuçlar, karşılaştırma ve senaryo üretme amacıyla kullanılmalı, bütçe rakamı olarak doğrudan alınmamalıdır.

İkinci sınırlılık, kapasite ile geometri arasındaki ilişkinin modelde kurulmamış olmasıdır. Tonaj, koridor sayısı ve palet adedi birbirinden bağımsız girdi olarak alınmaktadır; gerçekte bu üçü raf yüksekliği, palet ölçüsü ve yük sınıfı üzerinden birbirine bağlıdır. Üçüncü olarak, stacker crane sayısı yalnızca koridor sayısından türetilmekte; saatlik giriş-çıkış hedefi ve çevrim süresi henüz hesaba katılmamaktadır.

Son olarak, zemin düzlemsellik toleransları (EN 15620 [8]) ve bunun beton maliyetine etkisi model kapsamı dışında kalmıştır. Raf taşıyıcılı yapılarda bu kalem ayrı bir inşaat bütçesi olarak ele alınmalıdır.

## Sonraki adımlar

Bu çalışma metninin sonraki sürümleri için öngörülen adımlar şunlardır:

1. Tamamlanmış en az üç projenin gerçekleşen maliyetleriyle katsayıların kalibre edilmesi ve doğrulanmış veri oranının raporlanması.
2. Palet ölçüsü, yük sınıfı ve yükseklikten tonaj tahmini yapan bir alt model eklenmesi.
3. FEM 9.851 çevrim süresi esaslarıyla saatlik kapasiteden crane sayısının türetilmesi.
4. Monte Carlo benzetimiyle tek nokta tahmin yerine güven aralığı verilmesi ve AACE sınıf aralığıyla karşılaştırılması.
5. Hesap motoru ile hesap tablosu sürümünün dört senaryoda hücre hücre eşleştiğinin ek olarak yayımlanması.

## Kaynaklar

1. AACE International. *Recommended Practice No. 18R-97: Cost Estimate Classification System — As Applied in Engineering, Procurement, and Construction for the Process Industries.* Morgantown, WV: AACE International.
2. CEN. *EN 15512: Steel static storage systems — Adjustable pallet racking systems — Principles for structural design.* Brüksel: European Committee for Standardization.
3. CEN. *EN 16681: Steel static storage systems — Adjustable pallet racking systems — Principles for seismic design.* Brüksel: European Committee for Standardization.
4. FEM. *FEM 10.2.08: Recommendations for the design of static steel pallet racking in seismic conditions.* Brüksel: Fédération Européenne de la Manutention.
5. FEM. *FEM 9.851: Performance data of S/R machines — Cycle times.* Brüksel: Fédération Européenne de la Manutention.
6. FEM. *FEM 9.831: Calculation principles of storage and retrieval machines.* Brüksel: Fédération Européenne de la Manutention.
7. T.C. Bakanlar Kurulu. *Yapım İşleri Fiyat Farkı Esasları.* Resmî Gazete, 2013.
8. CEN. *EN 15620: Steel static storage systems — Adjustable pallet racking — Tolerances, deformations and clearances.* Brüksel: European Committee for Standardization.
