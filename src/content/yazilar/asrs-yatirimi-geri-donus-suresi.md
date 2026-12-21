---
title: "ASRS yatırımının geri dönüşü"
description: "Otomatik depo yatırımı kendini kaç yılda öder? Ek yatırım, net yıllık tasarruf, bakım ve enerji gideri, kapasite sınırı ve senaryolarla ASRS geri dönüş süresi hesabı."
answer: "ASRS geri dönüş süresi, klasik depoya göre ek yatırımın net yıllık tasarrufa bölünmesiyle bulunur. Net tasarruf; işçilik, alan ve hata kazancından bakım, enerji, yazılım ve sigorta giderinin düşülmüş hâlidir. Örnekte 8,5 milyon € ek yatırım ve 1.632.000 € net tasarrufla süre 5,2 yıl çıkar. Net tasarruf sıfır ya da negatifse geri dönüş süresi yoktur."
date: 2026-12-21
category: Maliyet
tags: [ASRS, otomatik-depo, geri-dönüş, yatırım, maliyet]
---

"Otomatik depo kaça çıkar?" sorusunun hemen ardından ikincisi gelir: **kendini kaç yılda öder?** İkinci sorunun cevabı tedarikçi sunumlarında çoğu zaman tek bir rakamdır. Bu yazı o rakamın nasıl kurulduğunu ve hangi üç yerde yanlış kurulduğunu gösteriyor.

Buradaki bütün tutarlar yöntemi anlatmak için seçilmiş **örnek değerlerdir**; belirli bir projeye ait değildir.

## Formül

**Geri dönüş süresi = ek yatırım ÷ net yıllık tasarruf**

- **Ek yatırım**, ASRS'nin toplam bedeli değildir. Depo zaten yapılacaksa doğru rakam, otomatik depo ile aynı kapasitedeki klasik depo arasındaki farktır.
- **Net yıllık tasarruf** = yıllık kazançlar − otomasyonun getirdiği yeni yıllık giderler.

## Örnek girdiler

55.000 paletlik bir ihtiyaç için iki seçenek karşılaştırılıyor: raf taşıyıcılı ASRS ve forkliftli klasik depo.

| Yatırım | Tutar |
|---|---:|
| ASRS, bina dahil | 21.500.000 € |
| Aynı kapasitede klasik depo, raf ve forklift dahil | 13.000.000 € |
| **Ek yatırım** | **8.500.000 €** |

ASRS tarafındaki rakam [hesap aracının](/araclar/asrs-anahtar-teslim) referans senaryosudur. İçeriği [ASRS depo maliyetini ne belirler?](/yazilar/asrs-depo-maliyetini-ne-belirler) yazısında; klasik depo bedelini kendi teklifinizle değiştirin.

| Yıllık kazanç | Hesap | Tutar |
|---|---|---:|
| İşçilik | 34 kişi × 24.000 € | 816.000 € |
| Alan | 18.000 m² × 60 € | 1.080.000 € |
| Hasar ve hatalı sevkiyat | önceki yılın kaydından | 120.000 € |
| **Toplam kazanç** | | **2.016.000 €** |

| Yıllık yeni gider | Hesap | Tutar |
|---|---|---:|
| Bakım | mekanik, elektrik ve yazılım bedelinin %4'ü | 176.000 € |
| Enerji farkı | sayaç tahmini | 90.000 € |
| Yazılım desteği | yıllık sözleşme | 75.000 € |
| Sigorta farkı | teklif | 43.000 € |
| **Toplam gider** | | **384.000 €** |

Net yıllık tasarruf 2.016.000 − 384.000 = **1.632.000 €**. Geri dönüş 8.500.000 ÷ 1.632.000 = **5,2 yıl**. Giderler hiç düşülmeseydi sonuç 4,2 yıl çıkardı; sunumlarda en sık görülen iyimserlik budur.

## Paranın zaman değeri

Basit hesap, beşinci yılda gelen avroyu bugünkü avroyla eşit sayar. Yıllık %8 iskonto oranıyla aynı yatırım **7,0 yılda** geri döner. Yönetim kuruluna iki rakamı birlikte verin: basit süre anlaşılır, iskontolu süre karşılaştırılabilir.

## Kapasite sınırı

Tasarruf iki yönden sınırlıdır:

- **Alt taraf:** İşçilik kazancı palet hareketiyle birlikte küçülür. Depo beklenen hareketin yarısında çalışırsa 34 kişilik kazanç 17 kişiye iner, bakım ve yazılım gideri ise neredeyse hiç değişmez.
- **Üst taraf:** Sistem saatte taşıyabileceğinden fazlasını taşıyamaz. 6 makine, makine başına saatte 50 hareket ve %85 kullanımla sınır saatte 255 harekettir. Satış tahmini bunun iki katını gösterse de tasarruf 255 harekette durur; fazlası için yeni koridor ya da ikinci vardiya gerekir.

Çevrim ve makine sayısının nasıl hesaplandığı [ASRS nedir?](/yazilar/asrs-nedir) yazısında.

## Beş senaryo

| Senaryo | Kazanç | Gider | Net | Geri dönüş |
|---|---:|---:|---:|---:|
| Temel | 2.016.000 € | 384.000 € | 1.632.000 € | **5,2 yıl** |
| Hareket yarıya iner | 1.548.000 € | 384.000 € | 1.164.000 € | **7,3 yıl** |
| Arsa ucuz (m² 10 €) | 1.116.000 € | 384.000 € | 732.000 € | **11,6 yıl** |
| İkisi birden | 648.000 € | 384.000 € | 264.000 € | **32,2 yıl** |
| Tek vardiya, ucuz arsa, az hata | 300.000 € | 384.000 € | −84.000 € | **Geri dönmez** |

Son satır önemlidir. Net tasarruf sıfır ya da negatifse bölme işleminden çıkan sayı bir süre değildir; "geri dönüş yok" yazılır. Ekipman ömrü 20–25 yıl kabul edilirse dördüncü satır da pratikte aynı anlama gelir.

Tablo kararı neyin verdiğini de gösterir: bu örnekte en güçlü etken işçilik değil **alandır**. Arsanın pahalı olduğu ya da büyümenin mümkün olmadığı yerde ASRS öne geçer.

## Hesaba girmeyenler

- **Depolama dışı kazançlar:** Soğuk havada enerji, ilaçta izlenebilirlik gibi kalemler ancak ölçülebiliyorsa yazılmalı.
- **Geçiş dönemi:** Devreye alma sırasında iki depo birlikte çalışır; birkaç aylık çift kira ek yatırıma eklenir.
- **Duruş riski:** Erişilebilirlik hedefi %98 ise kalan %2 için elle çalışma planı ve bedeli yazılmalı.
- **Vergi ve teşvik:** Yatırım teşviki süreyi kısaltabilir. Kesinleşmeden temel senaryoya koymayın.

## Kontrol listesi

- Ek yatırım, aynı kapasitedeki klasik depoya göre mi hesaplandı?
- Kazançlar geçmiş yılın kaydına mı, tahmine mi dayanıyor?
- Bakım, enerji, yazılım ve sigorta düşüldü mü?
- Tasarruf, sistemin saatlik kapasitesiyle sınırlandı mı?
- Hareketin yarıya indiği senaryo yazıldı mı?
- Net tasarruf sıfırın altındaysa süre yerine "geri dönmez" yazıldı mı?

## Sık sorulan sorular

**ASRS kaç yılda kendini öder?**
Tek bir cevap yok. Bu yazıdaki örnekte girdiler değiştikçe 5 yıldan 32 yıla kadar uzuyor, bir senaryoda hiç geri dönmüyor. Belirleyici üç girdi arsa bedeli, vardiya sayısı ve palet hareketidir.

**Bakım gideri ne kadar alınmalı?**
Tedarikçiden yıllık bakım sözleşmesi teklifi isteyin. Teklif yokken otomasyon bedelinin yüzdesiyle başlamak bir varsayımdır ve öyle yazılmalıdır.

**Geri dönüş süresi tek başına yeterli mi?**
Hayır. Süre dolduktan sonraki yılları görmez. Büyük yatırımlarda net bugünkü değer ve iç verim oranı da hesaplanmalı.

## Kısaca

Geri dönüş hesabı üç soruya iner: neye göre ek yatırım, giderler düşülmüş tasarruf ne kadar ve sistem bu tasarrufu hangi harekete kadar üretebilir? Üçü yazılıysa rakam tartışılabilir, biri eksikse yalnızca iyi niyettir.

<p class="fine">Tutarlar 21.12.2026 tarihli örnek değerlerdir, kâr ve KDV hariçtir; yatırım kararı için kendi tekliflerinizi kullanın.</p>
