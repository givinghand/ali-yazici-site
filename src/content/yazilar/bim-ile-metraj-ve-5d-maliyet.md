---
title: "BIM ile metraj ve 5D maliyet"
description: "Modelden metraj almanın avantajları ve tuzakları, modelleme seviyesi, sınıflandırma, maliyet ve programla bağlantı: BIM'i teknik ofiste gerçekten işe yarar hale getirmek."
answer: "BIM'in teknik ofis için asıl değeri modelin içindeki bilgidir: miktar, malzeme, konum ve zaman. Modelden metraj hızlı ve revizyonlarda tutarlıdır, ama modelleme seviyesi, sınıflandırma ve ölçü kuralı netleşmeden alınan miktarlar yanıltır. Modele iş programı eklenince 4D, maliyet eklenince 5D elde edilir."
date: 2026-09-25
updated: 2026-12-21
category: Dijital inşaat
tags: [BIM, 5D, metraj, maliyet, dijital-inşaat]
---

BIM (Yapı Bilgi Modellemesi) çoğu zaman üç boyutlu güzel bir model olarak sunulur. Teknik ofis için asıl değeri ise modelin içindeki **bilgidir**: miktar, malzeme, konum ve zaman. Modele maliyet bilgisi eklendiğinde buna **5D** denir (3D model + 4D zaman + 5D maliyet).

## Modelden metraj

- **Hız:** Beton, kalıp, duvar ve kaplama miktarları modelden dakikalar içinde alınır.
- **Tutarlılık:** Revizyon geldiğinde metraj yeniden hesaplanır; değişen miktarlar karşılaştırılabilir.
- **Görsellik:** Bir miktarın nereden geldiği modelde seçilerek gösterilebilir; bu, hakediş tartışmalarını kısaltır.

## Tuzaklar

1. **Model, ölçü kuralını bilmez.** Modelden alınan net hacim, sözleşmenin ölçü kuralıyla aynı olmayabilir. Kiriş–döşeme kesişimi, boşluk düşümü ve fire kuralları ayrıca uygulanmalı. Bu kuralları [metraj yazısında](/yazilar/metraj-cikarirken-dogruluk) anlattım.
2. **Modelleme seviyesi yetersiz olabilir.** Tasarım modelinde donatı, ankraj ya da küçük detaylar bulunmayabilir. Hangi kalemin modelden, hangisinin geleneksel yöntemle ölçüleceği baştan belirlenmeli.
3. **Modelleme hataları metraja geçer.** Üst üste binen elemanlar, yanlış malzeme atamaları ya da çift modellenmiş duvarlar, miktarı sessizce bozar. Çakışma kontrolü metraj kontrolünün de parçasıdır.

## Aynı döşeme, iki revizyon

Örnek döşeme 12,00 × 8,00 m. A revizyonunda kalınlık 15 cm. B revizyonunda kalınlık 18 cm'ye çıkıyor ve 2,00 × 1,50 m'lik bir şaft açılıyor. Şaft mimari modelde var, ama statik modeldeki döşemeye boşluk olarak işlenmemiş.

| Kalem | A: model | A: elle | B: model | B: elle | B farkı |
|---|---:|---:|---:|---:|---:|
| Döşeme alanı (m²) | 96,00 | 96,00 | 96,00 | 93,00 | +3,00 |
| Beton (m³) | 14,40 | 14,40 | 17,28 | 16,74 | +0,54 |
| Alt kalıp (m²) | 96,00 | 96,00 | 96,00 | 93,00 | +3,00 |
| Şaft kenar kalıbı (m²) | 0,00 | 0,00 | 0,00 | 1,26 | −1,26 |

A revizyonunda model kusursuz görünür; hata ancak B'de ortaya çıkar. Betonda %3 fazla, kenar kalıbında ise tamamı eksik. Aynı kat 12 kez tekrarlanıyorsa fark 6,48 m³ beton eder. Bu yüzden karşılaştırma toplamda değil, **kalem kalem ve her revizyonda** yapılmalı. Elle ölçüm için [metraj cetveli](/sablonlar/metraj-cetveli-sablonu.xlsx), beton ve kalıp oranlarının makul olup olmadığını görmek için [kaba yapı aracı](/araclar/kaba-yapi-maliyet) kullanılabilir.

## Sınıflandırma

Model elemanlarının poz listesine bağlanması için ortak bir **sınıflandırma** gerekir. Her elemana poz kodu ya da maliyet kodu atanırsa, modelden çıkan miktar doğrudan [birim fiyat analizleriyle](/yazilar/birim-fiyat-analizi-nasil-yapilir) çarpılabilir. Sınıflandırma yapılmamış bir model, güzel ama maliyet açısından sessizdir.

## 4D ve 5D

Model elemanları [iş programındaki](/yazilar/is-programi-ve-kritik-yol) aktivitelere bağlandığında, yapım sırası simüle edilebilir. Aynı bağlantıya maliyet eklenince, her ay için planlanan harcama doğrudan modelden çıkar ve [S-eğrisi](/yazilar/nakit-akisi-ve-s-egrisi) modelle birlikte güncellenir.

## Nereden başlamalı?

- Önce tek bir kalemle (örneğin kaba yapı betonu ve kalıbı) pilot yapın.
- Modelleme ve sınıflandırma kurallarını yazılı hale getirin.
- Model metrajını geleneksel metrajla birkaç kez karşılaştırın; fark nedenlerini kayda geçin.
- Doküman tarafında ortak veri ortamı kurun; düzeni [doküman kontrolü yazısında](/yazilar/dokuman-kontrolu-ve-revizyon-yonetimi) anlattım.

## BIM metraj kontrol listesi

- Modelleme seviyesi (LOD) metrajın amacına (teklif, bütçe, hakediş) yetiyor mu?
- Elemanlar doğru sınıflandırma koduyla ve doğru kategoride mi modellendi?
- Modelden alınan miktarlar sözleşmedeki ölçü kuralına göre düzeltildi mi?
- Modelde olmayan kalemler (iskele, fire, geçici işler) ayrı listede mi?
- Revizyonlar arasında miktar karşılaştırması yapılıyor mu?
- Model miktarları en az bir kalemde elle çıkarılan metrajla doğrulandı mı?

## Sık sorulan sorular

**4D ve 5D BIM nedir?**
3D modele iş programı bağlanınca 4D (zaman), maliyet bağlanınca 5D (maliyet) elde edilir. Böylece hangi elemanın ne zaman yapılacağı ve kaça mal olacağı aynı modelden izlenir.

**Modelden alınan metraj hakedişte kullanılabilir mi?**
Sözleşme izin veriyorsa ve model sahadaki son durumu yansıtıyorsa evet. Ancak sözleşmedeki ölçü kuralı modelin hesapladığından farklı olabilir; bu yüzden düzeltme ve kontrol şarttır.

**BIM metrajı için hangi programlar kullanılır?**
Revit, Tekla ve Archicad gibi modelleme araçlarının yanında Navisworks, Solibri ya da maliyet odaklı yazılımlar kullanılır. Araçtan çok sınıflandırma düzeni ve modelleme kuralları belirleyicidir.

**Teknik ofis BIM'e nereden başlamalı?**
Tek bir pilot kalemle, örneğin betonarme metrajıyla. Modelden alınan miktar elle çıkarılanla karşılaştırılır, farklar kurala bağlanır ve kapsam adım adım genişletilir. Elle metrajın kuralları [metrajda doğruluk](/yazilar/metraj-cikarirken-dogruluk) yazısında.

## Kısaca

BIM, teknik ofisin işini ortadan kaldırmaz, **değiştirir**: ölçmekten çok kontrol etmeye ve kurallar koymaya. Doğru kurulduğunda metraj, maliyet ve program tek bir modelde konuşur.
