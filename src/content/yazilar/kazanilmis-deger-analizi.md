---
title: "Bütçenin %60’ı harcandı. İşin ne kadarı bitti?"
seo: "Kazanılmış değer analizi (EVM)"
description: "PV, EV ve AC ile maliyet ve program performansını ölçün. CPI ve SPI değerlerini aynı rapor tarihinde yorumlayın."
answer: "Harcama oranı tek başına fiziksel ilerlemeyi göstermez. Kazanılmış değer analizinde (EVM) tamamlanan işin bütçedeki karşılığı (EV), aynı tarihteki gerçekleşen maliyetle (AC) ve planlanan değerle (PV) karşılaştırılır: CPI = EV ÷ AC, SPI = EV ÷ PV. İş geç bitse bile tamamlandığında EV ve PV eşitlenebilir; bu yüzden bitiş tarihini ayrıca kontrol edin."
date: 2026-06-19
updated: 2026-12-29
tags: [kazanılmış-değer, EVM, maliyet-kontrol, planlama, raporlama]
---

Bir tencere yemek yapacaksınız, malzeme paranızın %60’ı gitti. Soğan doğranmış, tencere hâlâ boş. Paranın çoğunu harcamak, yemeğin çoğunu pişirmek demek değildir.

Önce tamamlanan işin bütçedeki karşılığını bulun. Bu tutarı aynı tarihte gerçekleşen maliyetle karşılaştırırsanız maliyet performansını, planlanan değerle karşılaştırırsanız programa göre ilerlemeyi ölçersiniz.

Bu hesaba **kazanılmış değer yöntemi** (Earned Value Management, [EVM](https://www.energy.gov/sites/default/files/maprod/documents/EVMModule6.pdf)) denir.


<aside class="anlati" aria-label="Kısa örnek">
<p>Bir kitabın yarı parasını ödemiş olmanız yarısını okuduğunuzu göstermez. Projede de bütçenin yarısını harcamak işin yarısının bittiği anlamına gelmez.</p>
</aside>

## 3 temel büyüklük

- **PV (Planlanan Değer):** Bugüne kadar, iş programına göre yapılmış olması gereken işin bütçe tutarı. [S-eğrisindeki](/yazilar/nakit-akisi-ve-s-egrisi) planlanan çizgidir.
- **EV (Kazanılmış Değer):** Bugüne kadar **fiilen yapılan** işin bütçe tutarı. Yapılan miktar × bütçe birim fiyatı.
- **AC (Gerçekleşen Maliyet):** Yapılan iş için fiilen harcanan tutar.

PV, rapor tarihinde yapılması planlanan işin bütçe karşılığıdır. EV, aynı tarihte tamamlanan işin bütçe karşılığını; AC ise bu iş için gerçekleşen maliyeti gösterir.

<aside class="anlati" aria-label="Kısa örnek">
<p>Akşama 200 kilometrelik yola çıktınız; iki saatte 100 kilometre gitmeniz gerekirken 80 gittiniz ve depo beklediğinizden fazla boşaldı. SPI yolda ne kadar geride kaldığınızı, CPI benzini ne kadar pahalıya yaktığınızı söyler.</p>
</aside>

## Sapmalar ve endeksler

- **Maliyet sapması** CV = EV − AC. Negatifse iş bütçeden pahalıya yapılıyor.
- **Süre sapması** SV = EV − PV. Negatifse programın gerisindeyiz.
- **CPI** = EV ÷ AC. 1'in altı, harcanan her liranın bir liradan az iş ürettiğini gösterir.
- **SPI** = EV ÷ PV. 1'in altı, planlanandan yavaş ilerlemeyi gösterir.

CPI 1’in altındaysa gerçekleşen maliyet, tamamlanan işin bütçe karşılığını aşmıştır. 1’in üzerinde olması olumlu bir işaret olabilir; veri bütünlüğü ve kalan işin koşulları yine kontrol edilmelidir. SPI ise parasal ilerlemeyi planla karşılaştırır; bitiş tarihine etkisi kritik yolla birlikte değerlendirilir.

## Bir örnek

Bütçesi (BAC) 10.000.000 TL olan bir işin kümülatif değerleri; aynı rakamlar şablonda örnek olarak yüklüdür:

| Ay | PV | EV | AC | CPI = EV ÷ AC | SPI = EV ÷ PV | EAC = BAC ÷ CPI |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 500.000 | 450.000 | 480.000 | 0,94 | 0,90 | 10.666.667 |
| 2 | 1.300.000 | 1.200.000 | 1.320.000 | 0,91 | 0,92 | 11.000.000 |
| 3 | 2.600.000 | 2.300.000 | 2.550.000 | 0,90 | 0,88 | 11.086.957 |
| 4 | 4.200.000 | 3.700.000 | 4.100.000 | 0,90 | 0,88 | 11.081.081 |
| 5 | 5.800.000 | 5.100.000 | 5.650.000 | 0,90 | 0,88 | 11.078.431 |

İlk ayın 3 sayısı ve 2 endeksi, açık adlarıyla:

| Kısaltma | Açık adı | 1. ay |
|---|---|---:|
| PV | Planlanan değer | 500.000 TL |
| EV | Kazanılmış değer | 450.000 TL |
| AC | Gerçekleşen maliyet | 480.000 TL |
| **CPI** | Maliyet endeksi, EV ÷ AC | **0,94** |
| **SPI** | Süre endeksi, EV ÷ PV | **0,90** |

**İlk ay:** CPI = 450.000 ÷ 480.000 = 0,9375. Harcanan her 1 TL, 0,94 TL'lik iş üretmiş. SPI = 450.000 ÷ 500.000 = 0,90; iş planın %10 gerisinde. Mevcut maliyet performansı sürerse EAC = 10.000.000 ÷ 0,9375 = 10.666.666,67 TL.

**5. ay:** Tahmin bütçeyi **1.078.431 TL**, yani %10,8 aşıyor. İlk ayda bu fark 666.667 TL idi; 2. aydan sonra CPI 0,90 çevresinde sabitlendi. Sapma ilk aya özgü kalmamış, 4 ay boyunca aynı düzeyde sürmüştür. Kalan 4.900.000 TL'lik iş bütçeye sığacaksa bundan sonraki CPI'nin 4.900.000 ÷ 4.350.000 = 1,13 olması gerekir. Bugüne kadarki değer 0,90 olduğuna göre bu hedef için neyin değişeceğini kalem kalem yazın; yazılamıyorsa bütçe revizyonunu bu ay görüşün. Bir haftalık kaçamakla 4 aydır süren alışkanlık arasındaki farktır bu. İlki telafi edilir, ikincisi için beslenme düzenini değiştirmek gerekir.

## Pratik kullanım

1. **Aynı kırılım:** EVM'nin çalışması için iş programı, bütçe ve maliyet kayıtları aynı kırılımda olmalı. Programı maliyet kodlarıyla eşlemenin önemini [iş programı yazısında](/yazilar/is-programi-ve-kritik-yol) anlattım.
2. **İlerlemenin ölçülmesi:** EV'nin güvenilirliği, ilerleme ölçümüne bağlıdır. Mümkün olduğunda yüzde tahmini yerine metrajla ölçülen miktar kullanılmalı.
3. **Maliyetin zamanında girilmesi:** AC bir ay geriden gelirse CPI yanıltıcı biçimde iyi görünür. Faturası gelmemiş ama yapılmış işler tahakkuk olarak girilmelidir.
4. **Enflasyon etkisi:** Yüksek enflasyonda AC, bütçe fiyatlarıyla kıyaslandığında şişer. CPI'yi yorumlarken fiyat artışını ve fiyat farkı gelirini ayrıca göstermek gerekir.

## EVM ne söylemez?

EVM bir sorunun varlığını ve büyüklüğünü gösterir, **nedenini** göstermez. CPI düşükse; verim mi düştü, fire mi arttı, birim fiyat mı yükseldi? Bunun cevabı kalem bazında analizdedir. Ateşiniz 39 çıktıysa hasta olduğunuzu bilirsiniz, neden hasta olduğunuzu değil. Derece işini yapmıştır, gerisi doktorundur.

## EVM kurulum kontrol listesi

- Bütçe, iş programındaki aktivitelere ya da iş kırılım yapısına dağıtıldı mı?
- İlerleme ölçüm yöntemi (miktar, kilometre taşı, yüzde) her aktivite için belli mi?
- Gerçekleşen maliyet aynı kırılım kodlarıyla muhasebeden alınabiliyor mu?
- Ölçüm tarihi PV, EV ve AC için aynı gün mü?
- Rapor tek sayfada CPI, SPI ve iş sonu maliyet öngörüsünü (EAC) gösteriyor mu?

## Sık sorulan sorular

**CPI 1'in altındaysa ne anlama gelir?**
Bugüne kadar yapılan iş, bütçedeki karşılığından daha pahalıya mal olmuştur. İş sonunda ne olacağı ayrı bir varsayım gerektirir. Örneğin CPI 0,90 ise, harcanan her 1 birim para karşılığında 0,90 birimlik iş yapılmıştır.

**SPI neden proje sonuna doğru yanıltıcı olur?**
İş geç bitse bile tamamlandığında EV ve PV eşitlenebilir ve SPI 1 görünür. SPI gecikme günü vermez; süreyi iş programındaki kritik yoldan ve bitiş tarihinden ayrıca kontrol edin.

**EAC nasıl hesaplanır?**
Mevcut maliyet performansı sürerse EAC = BAC ÷ CPI. BAC toplam bütçedir. Henüz iş yapılmadıysa EV ve CPI sıfırdır; o ay EAC hesaplanmaz, hücreye "henüz hesaplanmaz" yazılır. AC sıfırsa CPI da tanımsızdır.

**EVM küçük projelerde de kullanılır mı?**
Basitleştirilmiş haliyle evet. Birkaç ana iş kalemi için aylık PV, EV ve AC izlemek bile sorunları erken gösterir. Planlanan değer için [S-eğrisi](/yazilar/nakit-akisi-ve-s-egrisi) kullanılabilir.

**[Kazanılmış değer (EVM) şablonunu indir (.xlsx)](/sablonlar/kazanilmis-deger-evm-sablonu.xlsx)** · [Tüm şablonlar](/sablonlar)
