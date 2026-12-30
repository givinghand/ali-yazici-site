---
title: "Ekip günde 16 yerine 12 m² yaparsa fiyat nasıl değişir?"
seo: "Birim fiyat analizi nasıl yapılır?"
description: "Günlük üretim 16 m²’den 12 m²’ye düştüğünde işçilik ve toplam birim fiyat nasıl değişir? Hesabı Excel’de izleyin."
answer: "Birim fiyat analizi; malzeme, işçilik ve makinenin birim fiyattaki payını ayrı satırlarda gösterir, toplama genel gider ve kârı ekler. Örnekteki seramik işinde günlük üretim 16 m²’den 12 m²’ye düşünce birim işçilik 356,25 TL’den 475 TL’ye, birim fiyat 1.159,92 TL’den 1.312,81 TL’ye çıkar."
date: 2026-03-20
updated: 2026-12-29
tags: [birim-fiyat, analiz, teklif, maliyet, teknik-ofis]
---

Aynı ekip daha az alan tamamladığında birim işçilik maliyeti yükselir. Örneğin bir seramik ekibi günde 16 m² yerine 12 m² yaparsa günlük üretim 1/4 azalır. Malzeme fiyatları sabitken toplam birim fiyat 1.159,92 TL’den **1.312,81 TL**’ye çıkıyor.

**Birim fiyat analizi**; malzeme, işçilik ve makinenin birim fiyattaki payını satır satır gösterir. Teklifte, ek işte ve taşeron görüşmesinde fiyatın dayanağı bu tablodur. Analiz, toplam fiyatın hangi kaynak ve kabullerden oluştuğunu görünür kılar.


<aside class="anlati" aria-label="Kısa örnek">
<p>Aynı tarifi yapan iki aşçıdan biri malzemeyi kapısında bulur, diğeri sabah pazara gidip taşır. Tabak aynı olsa da emek ve süre aynı değildir.</p>
</aside>

## Analizin yapısı

Bir birim fiyat analizi 3 girdi grubundan oluşur:

- **Malzeme:** Birim imalat için gereken miktar × birim fiyat. Fire ve zayiat burada açıkça yazılmalı.
- **İşçilik:** Ekip yapısı (usta, kalfa, düz işçi) ve ekibin günlük verimi. Birim işçilik = ekip günlük maliyeti ÷ günlük üretim.
- **Makine ve ekipman:** Saatlik makine maliyeti ÷ saatlik üretim; yakıt ve operatör dahil mi, ayrıca belirtilmeli.

Bu 3’ünün toplamına **genel gider ve kâr** eklenir. Kamu işlerinde rayiç ve analiz yapısı için resmi birim fiyat kitaplarının mantığı yol göstericidir; özel sektörde ise firmanın kendi gerçekleşen verileri esas alınmalıdır.

## Günlük üretim ve fiyat

Bir ekibin günlük üretimi fiyatı nasıl etkiler? Malzeme miktarları projeden ölçülür; işçilik ise **verim** varsayımına dayanır. Bir ekibin günde kaç metrekare kalıp kurduğu; kat yüksekliği, tekrar sayısı, hava koşulları ve ekipmana göre değişir. Verim varsayımını sahadaki günlük kayıtlarla güncelleyin. Teklifte en kolay oynanan sayı da budur. Malzemeyi herkes aynı yerden alır; “benim ekip günde 20 yapar” sözünü ise ancak sahada, kronometreyle doğrularsınız.

## Fire ve zayiat

Fire her kalemde farklı nedenle oluşur: hazır betonda pompa ve kalıp kaybı, donatıda kesim artığı ve bindirme, seramikte kesim ve kırılma. Tek bir genel oran yerine her kalemin fire oranını ve gerekçesini ayrı yazın.

<aside class="anlati" aria-label="Kısa örnek">
<p>Patates soyarken kabuğu gider, gömlek dikerken de kumaşın kenarı artar; ikisi de firedir ama oranları aynı değildir. Demirde, seramikte ve kalıpta da fire oranını her kalem için ayrı belirlemek gerekir.</p>
</aside>

## Genel gider ve kâr

Şantiye genel giderleri (ekip, şantiye binası, enerji, sigorta, teminat maliyeti) ve firma merkez giderleri birim fiyatlara dağıtılır. Kâr oranı ise piyasa ve risk düzeyine göre belirlenir. Sitedeki hesap araçlarında kârı %0–35 aralığında seçmeli bıraktım; kâr oranı analizin değil **ticari kararın** sonucudur.

## Analizi güncellemek

Malzeme rayiçleri ve işçilik maliyeti değiştikçe güncellemek gerekir. Bunun için girdileri endeks gruplarına (çimento ve beton, demir-çelik, işçilik) bağlayabilirsiniz. [Kaba yapı maliyet aracı](/araclar/kaba-yapi-maliyet) birim fiyatları bu şekilde, Yİ-ÜFE ve TÜFE ile güncelliyor.

## Örnek: seramik kaplama

Rakamlar yöntemi göstermek için seçilmiş örnek değerlerdir; kendi rayiçlerinizle değiştirin.

| Girdi | Hesap | Tutar (TL/m²) |
| --- | --- | --- |
| Seramik karo | 1,08 m² (fire dahil) × 450 TL | 486,00 |
| Yapıştırıcı | 5 kg × 12 TL | 60,00 |
| Derz dolgu | 0,5 kg × 30 TL | 15,00 |
| **Malzeme toplamı** | | **561,00** |
| İşçilik | (usta 3.500 + yardımcı 2.200 TL/gün) ÷ 16 m²/gün | 356,25 |
| Ekipman payı | işçiliğin %3'ü | 10,69 |
| **Doğrudan maliyet** | | **927,94** |
| Genel gider ve kâr | %25 | 231,98 |
| **Birim fiyat (KDV hariç)** | | **1.159,92** |

Şimdi tek bir varsayımı değiştirelim: günlük üretim 16 m²’den **12 m²**’ye düşerse birim işçilik 475 TL'ye çıkar ve birim fiyat **1.312,81 TL** olur. Birim fiyattaki artış yaklaşık **%13**. Şablonun “Analiz 1” sayfasında bu 2 sonuç H41 (16 m²/gün) ve G45 (12 m²/gün) hücrelerinde, aradaki **152,89 TL/m²** fark H45 hücresinde durur.

### Fiyat adım adım

| Adım | Eklenen | Ara toplam |
|---|---:|---:|
| Karo, firesiz: 1,00 m² × 450 | 450,00 TL/m² | 450,00 TL/m² |
| **Fire:** 0,08 m² × 450 | +36,00 TL/m² | 486,00 TL/m² |
| Yapıştırıcı ve derz dolgu | +75,00 TL/m² | 561,00 TL/m² |
| İşçilik, günde 16 m² | +356,25 TL/m² | 917,25 TL/m² |
| Ekipman payı | +10,69 TL/m² | 927,94 TL/m² |
| **Genel gider ve kâr:** %25 | +231,98 TL/m² | 1.159,92 TL/m² |
| **Verim** 12 m²/gün’e düşerse | +152,89 TL/m² | **1.312,81 TL/m²** |

Taşeron teklifini görüşürken ilk soru şu olmalı: "Günlük üretimi kaç m² aldınız ve bunu hangi işte ölçtünüz?" Cevap bir sayı ve bir şantiye adıysa karşınızdaki işini biliyordur. “Yaparız abi” ise fiyat da o rahatlıkla verilmiştir.

### Farkın programa etkisi

2.000 m² seramikte 152,89 × 2.000 = **305.780 TL** ek maliyet demektir. Süre de değişir: 16 m²/gün verimle 2.000 ÷ 16 = 125 ekip-gün, 12 m²/gün verimle 2.000 ÷ 12 = 166,7, yukarı yuvarlanınca 167 ekip-gün gerekir. 5 ekiple 125 ÷ 5 = 25 gün, 167 ÷ 5 = 33,4, yani 34 iş günü eder. Aradaki 9 gün [iş programında](/yazilar/is-programi-ve-kritik-yol) bolluk yoksa bitişi öteler, 305.780 TL de [nakit akışında](/yazilar/nakit-akisi-ve-s-egrisi) o ayın harcamasına eklenir.

### Kâr hangi tutar üzerinden?

Tablodaki %25 tek satırdır ve **doğrudan maliyet** olan 927,94 TL'ye uygulanır. Aynı 231,98 TL’yi 2 satıra ayıralım. Önce %15 genel gider eklenir (139,19 TL) ve ara toplam 1.067,13 TL olur. Birim fiyatın yine 1.159,92 TL çıkması için kâra 231,98 − 139,19 = 92,79 TL kalır; bu, ara toplamın yaklaşık %8,70’idir. Oranı %8,7 diye yuvarlayıp geri çarparsanız 92,84 TL bulursunuz; bu yüzden tutarı esas alın. Aynı %25'i satış fiyatı üzerinden kâr marjı sanmak yaygın bir hatadır; 231,98 TL, satış fiyatının %20'sidir. Teklifte oranın yanına matrahını da yazın. Fiyatın üstüne %25 koymak ile fiyatın içinden %25 almak ayrı şeylerdir. Oranlar farklı matrahlara uygulandığında aynı sonucu vermez.

### Hazır şablon

Bu analizi 3 örnek pozla daha Excel'de hazırladım; rayiç listesi, işçilik ve makine maliyeti ile teklif karşılaştırması da dosyada. Turuncu hücreler girdidir; verimi, rayici ya da genel gider oranını değiştirince birim fiyat ve duyarlılık tablosu güncellenir:

**[Birim fiyat analizi şablonunu indir (.xlsx)](/sablonlar/birim-fiyat-analizi-sablonu.xlsx)**

## Analiz kontrol listesi

- Her girdinin birimi ve miktarı, birim imalat (1 m², 1 m³, 1 ton) için mi yazıldı?
- Fire oranları ayrı satırda ve gerekçesiyle gösterildi mi?
- İşçilik verimi saha kaydına ya da güvenilir bir kaynağa dayanıyor mu?
- Makine maliyetine yakıt, operatör ve boş bekleme dahil edildi mi?
- Genel gider ve kâr oranı teklif stratejisiyle uyumlu mu?
- Girdi fiyatlarının tarihi ve kaynağı analizin üzerinde yazıyor mu?

## Sık sorulan sorular

**Birim fiyat ile birim fiyat analizi aynı şey mi?**
Hayır. Birim fiyat tek bir rakamdır. Analiz ise o rakamın hangi malzeme, işçilik ve makine girdilerinden oluştuğunu gösteren hesaptır.

**Genel gider ve kâr ne kadar alınmalı?**
Tek bir doğru oran yoktur; projenin büyüklüğüne, süresine, şantiye giderlerine ve rekabete göre değişir. Önemli olan oranın analizde açıkça yazılması ve teklif boyunca tutarlı uygulanmasıdır.

**Analiz ne sıklıkla güncellenmeli?**
Girdi fiyatlarının hızlı değiştiği dönemlerde en az ayda bir. Endekse bağlı güncelleme için [fiyat farkı](/yazilar/fiyat-farki-nasil-hesaplanir) mantığı ve canlı endeksler kullanılabilir.

**Ek işte yeni birim fiyat nasıl belirlenir?**
Önce sözleşmedeki benzer pozlardan türetilir; benzer poz yoksa bu yazıdaki yapıyla analiz yapılır ve işverenin onayına sunulur. Süreç [ek iş ve yeni birim fiyat](/yazilar/ek-is-ve-yeni-birim-fiyat) yazısında.
