---
title: "Eksik bir bağlantı parçası hangi raf modüllerini durdurur?"
seo: "Raf montajında eksik parça ve modül takibi"
description: "Sevk listesini teslim sayımı ve modül koduyla eşleştirin. Eksik, hasarlı ve yanlış kodlu sekiz parçanın hangi modülleri durdurduğunu bulun."
answer: "Toplam eksik sayısı bunu söylemez; parçalar modül koduyla eşleştirilmelidir. Her modül için gereken miktardan kullanılabilir parça düşülür. Örnekte sekiz açık parça üç modüle dağılmıştır: M-08’de üç, M-09’da iki, M-10’da üç. M-07 tamdır ve montaj oradan sürer."
date: 2026-12-22
category: Saha notları
tags: [raf-montajı, sevkiyat, eksik-parça, otomatik-depo, montaj-sırası, saha-kaydı]
---

Kamyonda eksik görünen sekiz parçanın etkisi, hangi modüllere ait olduklarını bilmeden hesaplanamıyor.

“Sekiz parça eksik” cümlesi ustabaşına hangi aksa gideceğini söylemez. Ona modül modül neyin tam olduğunu gösteren bir liste gerekir. Aşağıdaki sevk listesi temsilîdir; kodlar ve sayılar gerçek bir projeden alınmadı.

## Üç ayrı eksik

Açık görünen parçaların hepsi kamyondan inmemiş değildir:

- **Eksik:** Sevk listesinde var, sahada yok. Tedarikçiye ya da nakliyeciye sorulur.
- **Hasarlı:** Geldi ama takılamaz. Fotoğrafı çekilir, düzeltilip düzeltilemeyeceğine yetkili karar verir.
- **Yanlış kodlu:** Geldi ama başka modüle ya da revizyona ait. Çoğu zaman doğrusu başka bir pakettedir.

Üçünün sorumlusu ve bekleme süresi farklıdır. Hepsini “eksik” sütununa yazarsanız yanlış kodlu iki parça için gereksiz yere yeni imalat beklersiniz.

## Sevk listesi ve sayım

Dört modülün her biri için 40 adet BL-12 bağlantı levhası gerekiyor. Teslimde koliler açılıp sayılıyor:

| Modül | Sevk listesi | Sayılan | Hasarlı | Yanlış kodlu | Kullanılabilir |
|---|---:|---:|---:|---:|---:|
| M-07 | 40 | 40 | 0 | 0 | 40 |
| M-08 | 40 | 38 | 1 | 0 | 37 |
| M-09 | 40 | 40 | 0 | 2 | 38 |
| M-10 | 40 | 37 | 0 | 0 | 37 |
| **Toplam** | **160** | **155** | **1** | **2** | **152** |

Kullanılabilir = sayılan − hasarlı − yanlış kodlu. Sevk listesine göre eksik 160 − 155 = 5 adettir. Montaj açısından açık ise 160 − 152 = **8 adettir**. Tedarikçiye 5, saha programına 8 yazılır.

## Modül bazında açık malzeme

| Modül | Gereken | Kullanılabilir | Açık | Neden | Durum |
|---|---:|---:|---:|---|---|
| M-07 | 40 | 40 | 0 | – | Montaja hazır |
| M-08 | 40 | 37 | 3 | 2 eksik, 1 hasarlı | Duruyor |
| M-09 | 40 | 38 | 2 | 2 yanlış kodlu | Kodlar doğrulanıyor |
| M-10 | 40 | 37 | 3 | 3 eksik | Duruyor |

Sekiz parça üç modülü etkiliyor, dördüncüsü beklemiyor. Ekip M-07’ye başlar. Bu arada M-09’un iki parçası bulunursa o modül yeni imalat beklemeden açılır.

## Parça kaydırılabilir mi?

M-10’daki 37 levhadan üçünü M-08’e vermek mümkün görünür. M-08 tamamlanır, M-10’un açığı ise 3’ten 6’ya çıkar. Toplam açık değişmez, yalnızca yeri değişir. Karar vermeden önce şunları kontrol edin:

1. Parça kodu ve revizyonu iki modülde de aynı mı?
2. Onaylı montaj sırası M-08’in önce bitmesine izin veriyor mu?
3. M-10’a sıra gelmeden yeni parti sahada olacak mı?
4. Kaydırma, tarih ve onaylayan adıyla listeye işlendi mi?

Dört sorunun da cevabı “evet” değilse parçayı yerinde bırakın. Kayda geçmeyen bir kaydırma, iki hafta sonra M-10’da kimsenin açıklayamadığı altı eksik olarak döner.

## Montaj sürebilir mi?

Eksik levhayla bir üst seviyeye çıkılıp çıkılamayacağı ustabaşının vereceği bir karar değildir. Bağlantının geçici durumda yük taşıyıp taşımadığını statik proje ve onaylı montaj planı belirler. Yazılı onay yoksa modülü o seviyede durdurun, ekibi hazır modüle geçirin ve beklemeyi [kişi-saat olarak](/yazilar/vinc-beklemesi-ve-ekip) kaydedin.

## Kayıtta ne olmalı?

| Alan | Örnek |
|---|---|
| Sevk irsaliyesi ve koli no | SVK-031, koli 4 |
| Parça kodu ve revizyon | BL-12, Rev. C |
| Modül | M-08 |
| Açık adet ve nedeni | 3; 2 eksik, 1 hasarlı |
| Fotoğraf | Hasarlı parça ve koli etiketi |
| Tedarikçiye bildirim | Tarih, yazı no, beklenen teslim |
| Etkilenen iş | M-08, 3. seviye bağlantıları |
| Kapanış | Gelen adet, takıldığı tarih, kontrol eden |

Beklenen teslim tarihini [üç haftalık plandaki](/sablonlar/uc-haftalik-detay-plan-sablonu) engel sütununa yazın. Bütün ürünlerin fabrikadan montaja kadar izlenmesini [şantiye envanter takibi](/yazilar/santiye-envanter-takibi) yazısında anlattım. Raf sistemlerinin türleri için [depo raf sistemleri](/yazilar/depo-raf-sistemleri-cesitleri) yazısına bakabilirsiniz.

## Sık sorulan sorular

**Sayım ne zaman yapılmalı?**
Kamyon boşaltılırken koli sayısı, aynı gün içinde parça sayısı. İrsaliye “sayılmadan teslim alındı” notu olmadan imzalanırsa eksik sonradan zor ispatlanır.

**Her parçayı tek tek saymak gerekir mi?**
Modülü durdurabilecek parçaları evet: bağlantı levhası, özel cıvata, ankraj. Çok sayıda gelen standart cıvatada koli sayısı ve örnekleme çoğu zaman yeterlidir.

**Eksik parça sahada imal edilebilir mi?**
Yalnızca tasarım sorumlusu ve üretici yazılı onay verirse. Malzeme sertifikası ve kaplaması belli olmayan bir levha, açığı kapatır ama kabulde yeni bir madde açar.
