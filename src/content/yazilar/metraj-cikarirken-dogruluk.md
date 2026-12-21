---
title: "Metrajda doğruluk: yöntem ve kontrol"
description: "Teknik ofiste metrajın güvenilir olması için izlenecek sıra: poz listesi, ölçü kuralları, metraj cetveli düzeni, çapraz kontrol ve revizyon takibi."
answer: "Doğru metraj için önce poz listesi ve her pozun neyi kapsadığı netleşmeli, ölçü kuralı yazılı olmalı, metraj cetveli izlenebilir düzende tutulmalı, sonuçlar farklı bir yöntemle çapraz kontrol edilmeli, revizyonlar işlenmeli ve hesabı ikinci bir kişi gözden geçirmeli. Metraj bir hesap değil, kontrollü bir süreçtir."
date: 2026-03-06
updated: 2026-12-21
category: Maliyet
tags: [metraj, teknik-ofis, keşif, hakediş]
---

Teklif, bütçe, satın alma ve hakediş; hepsi aynı yerden beslenir: **metraj**. Metrajdaki bir hata, zincirin her halkasında tekrar eder. Bu yüzden teknik ofiste metraj bir "hesap" değil, **kontrollü bir süreç** olarak ele alınmalı.

## 1. Önce poz listesi

Metraja başlamadan iş kalemleri (pozlar) ve tanımları netleşmeli. Aynı imalat iki farklı pozda ölçülürse çift sayılır; tanımı belirsiz bir kalem ise ya eksik ya fazla ölçülür. Poz tanımı, neyin dahil neyin hariç olduğunu (örneğin kalıbın betona dahil olup olmadığını) açıkça söylemeli.

## 2. Ölçü kuralını yazın

Boşluk düşümü, bindirme payları, fire, kiriş–döşeme kesişimi gibi kurallar her projede aynı uygulanmalı. Kural yazılı değilse iki mühendis aynı paftadan farklı sonuç çıkarır. Kısa bir "ölçü kuralları" sayfası, tartışmaların çoğunu baştan bitirir.

## 3. Metraj cetveli düzeni

İyi bir metraj cetvelinde her satır izlenebilir olmalı: **pafta no, aks/kat, açıklama, adet × boyutlar, miktar**. "Toplam 1.240 m³" yazan ama nereden geldiği görülmeyen bir tablo kontrol edilemez. Kat ve blok bazlı ara toplamlar, hem iş programına hem hakedişe doğrudan taşınabilir.

### Kapı boşluklu bir duvar

Aynı duvarı iki kişi ölçsün. Duvar 6,00 m boyunda ve 2,80 m yüksekliğinde, içinde 1,00 × 2,20 m bir kapı var. İkinci ölçümde duvar yüzeyi 16,74 m² bulunuyor.

| Satır | Hesap | Birinci ölçüm | İkinci ölçüm |
|---|---|---:|---:|
| Brüt duvar | 6,00 × 2,80 | 16,80 m² | 16,74 m² |
| Minha (kapı) | 1,00 × 2,20 | −2,20 m² | −2,20 m² |
| **Net duvar** | brüt − minha | **14,60 m²** | **14,54 m²** |

Fark 0,06 m², yani %0,4. Kabul sınırı %1 ise satır geçer; geçmeseydi paftaya dönülür, ortalama alınmazdı. Boşluk düşümünün hangi büyüklükten sonra yapılacağını sözleşmedeki ölçü kuralı söyler.

**[Metraj cetveli şablonunu indir (.xlsx)](/sablonlar/metraj-cetveli-sablonu.xlsx)**: bu duvar örnek satır olarak yüklüdür; minha satırı eksi işaretle girilir, ikinci ölçüm sütunu farkı kendiliğinden denetler.

## 4. Çapraz kontrol

Her ana kalem için bağımsız bir sağlama yapılmalı:

- Beton miktarı ile kalıp alanının oranı, yapı tipine göre makul aralıkta mı?
- Donatı tonajı / beton hacmi (kg/m³) benzer projelerle uyumlu mu?
- Duvar alanı ile sıva ve boya alanları birbirini tutuyor mu?

Oranlar kesin sonuç vermez ama büyük hataları hızla yakalar. Kaba yapı için bu oranları [kaba yapı maliyet motorunda](/araclar/kaba-yapi-maliyet) kullandım. Metraj henüz yokken toplam tutarı sınamak için Bakanlığın m² bedelini kullanan [yapı yaklaşık maliyeti aracı](/araclar/yapi-yaklasik-maliyet) işe yarar.

## 5. Revizyonları işleyin

Proje revize olduğunda metrajın hangi kısmının etkilendiği kayda geçmeli. Revizyon numarası metraj cetvelinde görünmüyorsa, hakedişte hangi paftanın esas alındığı tartışma konusu olur. Doküman tarafındaki düzeni [revizyon yönetimi yazısında](/yazilar/dokuman-kontrolu-ve-revizyon-yonetimi) anlattım.

## 6. İkinci göz

Kritik kalemlerde metrajı çıkaran ile kontrol eden farklı kişi olmalı. Kontrol, sonucu tekrar hesaplamak değil, **örnekleme** yaparak birkaç satırı paftadan doğrulamak ve oranlara bakmaktır.

## Metraj kontrol listesi

- Poz listesi ve her pozun dahil/hariç tanımı yazılı mı?
- Ölçü kuralı (boşluk düşümü, bindirme, kalıp yüzeyi vb.) proje başında belirlenip herkese dağıtıldı mı?
- Cetvelde her satırın pafta numarası, aks ve kat bilgisi var mı?
- Toplamlar en az bir oran kontrolüyle (beton m³ / alan m², donatı kg / beton m³) sınandı mı?
- Son revizyon paftalar işlendi mi, değişen satırlar işaretlendi mi?
- Metrajı hazırlayandan başka biri gözden geçirip imzaladı mı?

## Sık sorulan sorular

**Metraj ile keşif arasındaki fark nedir?**
Metraj iş kalemlerinin miktarıdır. Keşif ise bu miktarların birim fiyatlarla çarpılıp toplandığı maliyet cetvelidir. Önce metraj çıkar, keşif onun üzerine kurulur.

**Metraj Excel'de mi yapılmalı, programla mı?**
İkisi de olur. Önemli olan aracın değil düzenin izlenebilir olmasıdır: her satırın hangi paftadan, hangi ölçüyle geldiği görülmeli. BIM modelinden alınan miktarlar da aynı kontrolden geçmelidir; ayrıntılar [BIM ile metraj](/yazilar/bim-ile-metraj-ve-5d-maliyet) yazısında.

**Oran kontrolü nedir?**
Toplam miktarın, benzer yapılardaki tipik oranlarla karşılaştırılmasıdır. Örneğin donatı kg / beton m³ oranı aynı tip bir yapıda beklenenden çok farklıysa, bir yerde ölçü ya da birim hatası vardır.

**Hakediş metrajı proje metrajından neden farklı çıkar?**
Hakediş, sahada fiilen yapılan ve ataşmanla ölçülen işe göre ödenir. Saha değişiklikleri, revizyonlar ve yapılmayan kalemler bu farkı yaratır. Proje metrajı bu yüzden yalnızca kontrol aracıdır.

## Kısaca

Doğru metraj; net poz tanımı, yazılı ölçü kuralı, izlenebilir cetvel, oran kontrolü ve revizyon takibinin toplamıdır. Bu beşi oturduğunda, teklif ile hakediş arasındaki farklar da açıklanabilir hale gelir.
