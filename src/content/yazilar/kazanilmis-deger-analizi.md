---
title: "Kazanılmış değer analizi (EVM)"
description: "PV, EV ve AC ile maliyet ve süre performansını tek tabloda okumak: CPI, SPI, tamamlanma tahmini ve teknik ofiste pratik kullanımı."
answer: "Kazanılmış değer analizi (EVM), maliyet ve süre performansını aynı ölçüyle okur: PV planlanan işin, EV fiilen yapılan işin bütçe tutarı, AC ise gerçekleşen maliyettir. CPI = EV / AC maliyet, SPI = EV / PV süre performansını gösterir; 1'in altı bütçe aşımı ya da gecikme demektir."
date: 2026-06-19
updated: 2026-12-20
category: Planlama
tags: [kazanılmış-değer, EVM, maliyet-kontrol, planlama, raporlama]
---

"Bütçenin %60'ını harcadık" cümlesi tek başına bir şey söylemez. İşin %60'ı mı bitti, yoksa %40'ı mı? **Kazanılmış değer yöntemi** (Earned Value Management, EVM), maliyet ve süre performansını aynı ölçüyle okumayı sağlar.

## Üç temel büyüklük

- **PV (Planlanan Değer):** Bugüne kadar, iş programına göre yapılmış olması gereken işin bütçe tutarı. [S-eğrisindeki](/yazilar/nakit-akisi-ve-s-egrisi) planlanan çizgidir.
- **EV (Kazanılmış Değer):** Bugüne kadar **fiilen yapılan** işin bütçe tutarı. Yapılan miktar × bütçe birim fiyatı.
- **AC (Gerçekleşen Maliyet):** Yapılan iş için fiilen harcanan tutar.

## Sapmalar ve endeksler

- **Maliyet sapması** CV = EV − AC. Negatifse iş bütçeden pahalıya yapılıyor.
- **Süre sapması** SV = EV − PV. Negatifse programın gerisindeyiz.
- **CPI** = EV ÷ AC. 1'in altı, harcanan her liranın bir liradan az iş ürettiğini gösterir.
- **SPI** = EV ÷ PV. 1'in altı, planlanandan yavaş ilerlemeyi gösterir.

## Bir örnek

Bütçesi 100 milyon TL olan bir işte, ay sonunda:

- PV = 40 milyon TL (program bu kadar iş öngörüyordu),
- EV = 36 milyon TL (yapılan işin bütçe değeri),
- AC = 40 milyon TL (harcanan).

SPI = 36 ÷ 40 = **0,90**: program %10 geride. CPI = 36 ÷ 40 = **0,90**: her 1 TL harcamayla 0,90 TL'lik iş yapılıyor. Bu verimlilik sürerse tamamlanma maliyeti tahmini (EAC) = bütçe ÷ CPI ≈ **111 milyon TL** olur.

## Pratik kullanım

1. **Aynı kırılım:** EVM'nin çalışması için iş programı, bütçe ve maliyet kayıtları aynı kırılımda olmalı. Programı maliyet kodlarıyla eşlemenin önemini [iş programı yazısında](/yazilar/is-programi-ve-kritik-yol) anlattım.
2. **İlerlemenin ölçülmesi:** EV'nin güvenilirliği, ilerleme ölçümüne bağlıdır. Mümkün olduğunda yüzde tahmini yerine metrajla ölçülen miktar kullanılmalı.
3. **Maliyetin zamanında girilmesi:** AC bir ay geriden gelirse CPI yanıltıcı biçimde iyi görünür. Faturası gelmemiş ama yapılmış işler tahakkuk olarak girilmelidir.
4. **Enflasyon etkisi:** Yüksek enflasyonda AC, bütçe fiyatlarıyla kıyaslandığında şişer. CPI'yi yorumlarken fiyat artışını ve fiyat farkı gelirini ayrıca göstermek gerekir.

## EVM ne söylemez?

EVM bir sorunun varlığını ve büyüklüğünü gösterir, **nedenini** göstermez. CPI düşükse; verim mi düştü, fire mi arttı, birim fiyat mı yükseldi? Bunun cevabı kalem bazında analizdedir.

## EVM kurulum kontrol listesi

- Bütçe, iş programındaki aktivitelere ya da iş kırılım yapısına dağıtıldı mı?
- İlerleme ölçüm yöntemi (miktar, kilometre taşı, yüzde) her aktivite için belli mi?
- Gerçekleşen maliyet aynı kırılım kodlarıyla muhasebeden alınabiliyor mu?
- Ölçüm tarihi PV, EV ve AC için aynı gün mü?
- Rapor tek sayfada CPI, SPI ve tamamlanma tahminini (EAC) gösteriyor mu?

## Sık sorulan sorular

**CPI 1'in altındaysa ne anlama gelir?**
Yapılan işin bütçe değeri, harcanan paradan azdır; yani proje bütçeyi aşıyordur. Örneğin CPI 0,90 ise, harcanan her 1 birim para karşılığında 0,90 birimlik iş yapılmıştır.

**SPI neden proje sonuna doğru yanıltıcı olur?**
İş bittiğinde EV, PV'ye eşitlenir ve SPI gecikmeli bitse bile 1'e döner. Bu yüzden proje sonuna yaklaşırken süre performansı iş programındaki kritik yol üzerinden de izlenmelidir.

**EAC nasıl hesaplanır?**
En yaygın formül EAC = BAC / CPI'dır; yani mevcut maliyet performansı sürerse işin toplam kaça biteceği. BAC toplam bütçedir.

**EVM küçük projelerde de kullanılır mı?**
Basitleştirilmiş haliyle evet. Birkaç ana iş kalemi için aylık PV, EV ve AC izlemek bile sorunları erken gösterir. Planlanan değer için [S-eğrisi](/yazilar/nakit-akisi-ve-s-egrisi) kullanılabilir.

**[Kazanılmış değer (EVM) şablonunu indir (.xlsx)](/sablonlar/kazanilmis-deger-evm-sablonu.xlsx)** · [Tüm şablonlar](/sablonlar)

## Kısaca

Kazanılmış değer, "ne kadar harcadık" sorusunu "harcadığımızın karşılığında ne aldık" sorusuna çevirir. Aylık raporun tek sayfasında CPI, SPI ve EAC'yi görmek, yönetime sorun büyümeden haber verir.
