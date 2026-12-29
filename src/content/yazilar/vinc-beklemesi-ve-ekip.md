---
title: "Vinç 2 saat bekledi. Peki ekip?"
seo: "Vinç beklemesi, kişi-saat ve program etkisi"
description: "2 saatlik vinç duruşunda makine-saati, kişi-saati ve iş programı etkisini ayrı hesaplayın. Örnekte bekleme 16 değil 11,5 kişi-saat."
answer: "Vinç beklemesi, ekip beklemesi ve program gecikmesi 3 ayrı sayıdır. Örnekte vinç 2 saat durdu; 8 kişiden 3’ü yarım saat sonra başka işe geçtiği için ekip 16 değil 11,5 kişi-saat bekledi. Projenin gecikip gecikmediği ise eksik kalan işin bolluğuna bakılarak vardiya sonunda anlaşılır."
date: 2026-12-22
updated: 2026-12-29
tags: [bekleme, kişi-saat, günlük-rapor, kritik-yol, vinç, montaj, süre-uzatımı]
---

Günlük raporda 120 dakika bekleme var. Ekibin bir kısmı o sırada başka aksa geçti. Süre talebine ne yazılır?

Bu yazı için kurulan örnekteki saatler, ekip büyüklüğü ve iş programı temsilîdir. Belirli bir projeye ait kayıt kullanılmadı.


<aside class="anlati" aria-label="Bir örnekle düşünelim">
<p>Vinç arızalandığında sekiz kişilik ekibin tamamı kısa süre beklesin, ardından üç kişi başka bir işe geçsin. Vinçteki duruş süresi aynı kalırken ekibin toplam bekleme saati değişir. Kimin ne zaman başka işe geçtiği kaydedildiğinde kayıp ve program etkisi ayrı değerlendirilebilir; tek bir “iki saat duruş” satırı bu ayrımı göstermez.</p>
</aside>

## Saat 10.00’da iş durdu

Saat 12.00’de vinç yeniden çalışmaya başladı. Günlük rapora “2 saat kayıp” yazıp geçmek kolay. Fakat ay sonunda ekip puantajını kontrol eden kişi, o 2 saatte kimin ne yaptığını nereden bilecek? Beklemenin işçilik karşılığı, etkilenen kişi sayısı ve süre birlikte hesaplandığında anlaşılır.

## 3 kişi başka işe geçti

İlk yarım saat 8 kişi de bekledi. Saat 10.30’da 3 kişi, aynı vardiyada planlanmış başka bir işte görevlendirildi. Kalan 5 kişi öğlene kadar bekledi. Operatörü bu 8 kişilik ekibe dahil etmiyoruz.

| Zaman | Bekleyen | Süre | Bekleme toplamı |
|---|---:|---:|---:|
| 10.00–10.30 | 8 kişi | 0,5 saat | 4 kişi-saat |
| 10.30–12.00 | 5 kişi | 1,5 saat | 7,5 kişi-saat |
| **Toplam** | | **2 saat** | **11,5 kişi-saat** |

## 16 yazsaydık ne olurdu?

3 kişinin diğer işte geçirdiği 4,5 kişi-saati de beklemeye eklerdik. Bu yüzden raporda “vinç beklemesi 2 saat” ve “ekibin beklemesi 11,5 kişi-saat” ayrı satırlarda durmalı. Varsa aynı aralıktaki diğer duruşları da 2. kez saymamak gerekir.

## Çakışan duruşlar

Aynı sabah 11.15–11.45 arasında rüzgâr da kaldırma sınırının üzerine çıktı. Vinç zaten arızalıydı. Rapora 2 neden de yazılır, süre bir kez sayılır:

| Neden | Başlangıç–bitiş | Süre | Vinç beklemesine eklenen | Ekip beklemesine eklenen |
|---|---|---:|---:|---:|
| Vinç arızası | 10.00–12.00 | 2 saat | 2 saat | 11,5 kişi-saat |
| Rüzgâr sınırı | 11.15–11.45 | 0,5 saat | 0 (arızayla çakışıyor) | 0 (arızayla çakışıyor) |
| **Rapora giren** | 10.00–12.00 | | **2 saat** | **11,5 kişi-saat** |

Aynı zaman aralığındaki iki neden ayrı kaydedilir; ortak duruş süresi toplamda yalnız bir kez sayılır.

Rüzgâr satırını yine de tutun. Vinç o sırada çalışır durumda olsaydı bile yarım saat kaldırma yapılamayacaktı; süre talebini inceleyen taraf bunu soracaktır.

## Teslim tarihi değişti mi?

Bunu öğrenmek için vardiya sonunda kaç kaldırma yapıldığına ve ertesi işin ne zaman başlayabildiğine bakın. Güncel programı açın. İşin kullanılabilir bolluğu var mıydı? Eksik kalan imalat sonraki vardiyada tamamlandı mı? Bu kayıtlar olmadan 2 saati proje gecikmesi diye yazmayın. Aynı duruş, kullanılabilir bolluğa ve sonraki işin başlama koşullarına göre farklı program etkileri yaratabilir.

Aynı 2 saatin 3 farklı sonucu olabilir. Planlanan kaldırma 24, vardiya sonunda yapılan 20 olsun:

| Durum | Ertesi gün ne oldu? | Bitiş tarihine etkisi |
|---|---|---|
| Kalan 4 kaldırma aynı akşam tamamlandı | Sıradaki iş zamanında başladı | Yok |
| 4 kaldırma ertesi sabaha kaldı, işin 1 gün bolluğu var | Bolluğun bir bölümü kullanıldı | Yok; kalan bolluk azaldı |
| 4 kaldırma ertesi sabaha kaldı, iş kritik yolda | Sıradaki iş yarım gün geç başladı | Yarım gün; sonraki işler kısaltılmadıysa |

Süre talebi 3. durumda konuşulur. 2. durumda bitiş tarihi değişmese de kullanılan bolluğu kaydedin; aynı bolluğu bir sonraki duruş da isteyebilir. Bolluk ve kritik yolun nasıl bulunduğu [iş programı ve kritik yol](/yazilar/is-programi-ve-kritik-yol) yazısında.

## Rapora ne yazılır?

> 10.00–12.00 arasında kaldırma yapılmadı. 10.30’da 3 kişi başka işe geçti. Vinç 12.00’de çalıştı. Ekip beklemesi 11,5 kişi-saat. Program etkisi vardiya sonunda değerlendirilecek.

Bu satırın yanına şunları ekleyin:

- Vinç kira şekli (saatlik mi, aylık mı) ve arıza kaydının numarası,
- Başka işe geçen 3 kişinin adı ve çalıştığı aks,
- Vardiya sonunda planlanan ve yapılan kaldırma sayısı,
- Program etkisini kimin, hangi gün değerlendireceği.

Kayıt düzeni için [günlük şantiye raporu şablonunu](/sablonlar/gunluk-santiye-raporu-sablonu), kalan 4 kaldırmayı yeniden sıraya koymak için [3 haftalık detay planı](/sablonlar/uc-haftalik-detay-plan-sablonu) kullanabilirsiniz.

## Sık sorulan sorular

**Ekip beklemesi doğrudan bedel talebine yazılır mı?**
Kişi-saat bir miktardır, bedel değildir. Ödenip ödenmeyeceğini duruşun nedeni ve sözleşmedeki bekleme maddesi belirler. Miktarı kaydedin, birim bedeli sözleşmeden alın.

**Operatör neden hesaba katılmadı?**
Bu örnekte operatör vinç kirasının içinde. Sizin sözleşmenizde ayrı ödeniyorsa ayrı satırda gösterin; ekip toplamına eklerseniz 2 kez ödenebilir.

**Kısa duruşları da yazmak gerekir mi?**
Evet. 10 dakikalık 5 duruş tek tek önemsiz görünür, toplamı 8 saatlik bir vardiyanın yaklaşık 1/10’udur. Alt sınırı ekibinizle belirleyin ve her gün aynısını uygulayın.

## Kaynaklar

- [GAO Schedule Assessment Guide: bolluk ve kritik yol](https://www.gao.gov/assets/d1689G.pdf)
