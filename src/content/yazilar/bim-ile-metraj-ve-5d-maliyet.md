---
title: "Modeldeki beton hacmi hakedişe aynen geçer mi?"
seo: "BIM ile metraj ve 5D maliyet"
description: "Modelden alınan beton hacmini pafta ve sözleşmenin ölçüm kuralıyla karşılaştırın. Poz kodlarıyla 5D maliyet ilişkisini kurun."
answer: "Çoğu zaman düzeltilmeden geçmez. Modelde tanımlı ölçüm kuralı sözleşmedekiyle uyuşmayabilir; kiriş–döşeme birleşimi, boşluk düşümü ve fire ayrıca kontrol edilir. Modele iş programı bağlanınca 4D, maliyet bağlanınca 5D elde edilir. Önce bir katta model ve pafta miktarını karşılaştırın, fark açıklanınca diğer katlara geçin."
date: 2026-09-25
updated: 2026-12-29
tags: [BIM, 5D, metraj, maliyet, dijital-inşaat]
---

Kiriş ve döşeme birleşiminde aynı beton 2 kez ölçülebilir. Önce bir katı seçin. Modelden aldığınız hacmi paftayla ve sözleşmedeki ölçüm kuralıyla karşılaştırın. Farkı açıklayabildiğinizde hesabı diğer katlara uygulayın. Akrabaları sayarken hem annenizin hem babanızın listesine yazdığınız kuzeni düşünün; düğüne bir kişi gelir, siz 2 tabak ayırırsınız.

BIM (Yapı Bilgi Modellemesi), 3 boyutlu yapı modelini miktar, malzeme ve konum bilgisiyle birlikte tutar. Modele iş programı bağlanınca **4D**, maliyet bağlanınca **5D** denir.


<aside class="anlati" aria-label="Bir örnekle düşünelim">
<p>Model güncellendiğinde beton miktarının bir önceki rapora göre arttığını düşünün. Farkı doğrudan bütçeye aktarmak yerine değişen elemanlar incelendiğinde bir döşemenin iki kez sayıldığı görülebilir. Model çıktısını pafta ve ölçüm kuralıyla karşılaştırmak, hızlı hesabın yanında güvenilir bir kontrol izi de sağlar.</p>
</aside>

## Modelden metraj

- **Hız:** Beton, kalıp, duvar ve kaplama miktarları modelden tek listede alınır.
- **Tutarlılık:** Revizyon geldiğinde metraj yeniden hesaplanır; değişen miktarlar karşılaştırılabilir.
- **Görsellik:** Bir miktarın nereden geldiği modelde seçilerek gösterilebilir; hakediş görüşmesinde ölçünün yerini aramak gerekmez.

## Tuzaklar

1. **Ölçüm kuralı farklı olabilir.** Modelde tanımlı ölçüm kuralı sözleşmedekiyle uyuşmayabilir. Kiriş–döşeme kesişimi, boşluk düşümü ve fire kuralları ayrıca uygulanmalı. Bu kuralları [metraj yazısında](/yazilar/metraj-cikarirken-dogruluk) anlattım.
2. **Modelleme seviyesi yetersiz olabilir.** Tasarım modelinde donatı, ankraj ya da küçük detaylar bulunmayabilir. Hangi kalemin modelden, hangisinin geleneksel yöntemle ölçüleceği baştan belirlenmeli.
3. **Modelleme hataları metraja geçer.** Üst üste binen elemanlar, yanlış malzeme atamaları ya da çift modellenmiş duvarlar toplam miktarı değiştirir. Çakışma kontrolü metraj kontrolünün de parçasıdır.

Model söz dinleyen ama soru sormayan bir stajyerdir. Yanlış çizdiğinizi de aynı ciddiyetle ölçer.

## Aynı döşeme, 2 revizyon

Örnek döşeme 12,00 × 8,00 m. A revizyonunda kalınlık 15 cm. B revizyonunda kalınlık 18 cm'ye çıkıyor ve 2,00 × 1,50 m'lik bir şaft açılıyor. Şaft mimari modelde var, ama statik modeldeki döşemeye boşluk olarak işlenmemiş.

<div data-gorsel="doseme"></div>

| Kalem | A: model | A: elle | B: model | B: elle | B farkı |
|---|---:|---:|---:|---:|---:|
| Döşeme alanı (m²) | 96,00 | 96,00 | 96,00 | 93,00 | +3,00 |
| Beton (m³) | 14,40 | 14,40 | 17,28 | 16,74 | +0,54 |
| Alt kalıp (m²) | 96,00 | 96,00 | 96,00 | 93,00 | +3,00 |
| Şaft kenar kalıbı (m²) | 0,00 | 0,00 | 0,00 | 1,26 | −1,26 |

A revizyonunda model ile elle ölçüm aynıdır; hata ancak B'de ortaya çıkar. Betonda %3 fazla, kenar kalıbında ise tamamı eksik. Aynı kat 12 kez tekrarlanıyorsa fark 6,48 m³ beton eder. Bu yüzden karşılaştırma toplamda değil, **kalem kalem ve her revizyonda** yapılmalı. Elle ölçüm için [metraj cetveli](/sablonlar/metraj-cetveli-sablonu.xlsx), beton ve kalıp oranlarının makul olup olmadığını görmek için [kaba yapı aracı](/araclar/kaba-yapi-maliyet) kullanılabilir. Hatalar toplamda birbirinin arkasına saklanır; biri fazla, biri eksik çıkınca sonuç masum görünür.

## Sınıflandırma

Model elemanlarının poz listesine bağlanması için ortak bir **sınıflandırma** gerekir. Her elemana poz kodu ya da maliyet kodu atanırsa, modelden çıkan miktar ilgili pozun [birim fiyatıyla](/yazilar/birim-fiyat-analizi-nasil-yapilir) çarpılabilir. Çarpmadan önce 2 tarafın ölçü birimini karşılaştırın: poz m² ile, model m³ ile çalışıyorsa sonuç anlamsız olur. Yanlış kod eşleşmesi, doğru miktarın yanlış fiyatla değerlendirilmesine neden olabilir.

## 4D ve 5D

Model elemanları [iş programındaki](/yazilar/is-programi-ve-kritik-yol) aktivitelere bağlandığında, yapım sırası simüle edilebilir. Aynı bağlantıya maliyet eklenince, her ay için planlanan harcama doğrudan modelden çıkar ve [S-eğrisi](/yazilar/nakit-akisi-ve-s-egrisi) modelle birlikte güncellenir.

## Nereden başlamalı?

- Önce bir döşemenin beton hacmini 2 yöntemle ölçün: modelden ve paftadan.
- Modelleme ve sınıflandırma kurallarını yazılı hale getirin.
- Farkın nedenini ve kullandığınız model sürümünü metraj cetveline yazın.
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
Revit, Tekla ve Archicad gibi modelleme araçlarının yanında Navisworks, Solibri ya da maliyet odaklı yazılımlar kullanılır. Hangi araç seçilirse seçilsin sınıflandırma düzeni ve modelleme kuralları önceden yazılmalıdır.

**Teknik ofis BIM'e nereden başlamalı?**
Tek bir döşemenin beton hacmiyle. Modelden alınan miktar paftadan çıkarılanla karşılaştırılır, fark kurala bağlanır, sonra kat ve blok eklenir. Elle metrajın kuralları [metrajda doğruluk](/yazilar/metraj-cikarirken-dogruluk) yazısında.

**[Metraj cetvelini indir (.xlsx)](/sablonlar/metraj-cetveli-sablonu.xlsx)**: model miktarını 1., elle ölçümü 2. ölçüm sütununa yazın; farkı dosya hesaplar.
