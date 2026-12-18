---
title: "Birim fiyat analizi nasıl yapılır?"
description: "Malzeme, işçilik ve makine girdilerinden birim fiyata: analiz yapısı, verim ve fire varsayımları, genel gider ve kâr, analizlerin güncel tutulması."
date: 2026-03-20
category: Maliyet
tags: [birim-fiyat, analiz, teklif, maliyet, teknik-ofis]
---

Bir iş kaleminin fiyatı, rakam olarak tek satırdır; ama arkasında bir **analiz** vardır. Analiz, o rakamın neden o olduğunu gösterir ve fiyat değiştiğinde neyin değiştiğini açıklar. Teklifte, ek işte ve taşeron pazarlığında aynı soruya cevap verir: *Bu fiyat neye dayanıyor?*

## Analizin yapısı

Bir birim fiyat analizi üç girdi grubundan oluşur:

- **Malzeme:** Birim imalat için gereken miktar × birim fiyat. Fire ve zayiat burada açıkça yazılmalı.
- **İşçilik:** Ekip yapısı (usta, kalfa, düz işçi) ve ekibin günlük verimi. Birim işçilik = ekip günlük maliyeti ÷ günlük üretim.
- **Makine ve ekipman:** Saatlik makine maliyeti ÷ saatlik üretim; yakıt ve operatör dahil mi, ayrıca belirtilmeli.

Bu üçünün toplamına **genel gider ve kâr** eklenir. Kamu işlerinde rayiç ve analiz yapısı için resmi birim fiyat kitaplarının mantığı yol göstericidir; özel sektörde ise firmanın kendi gerçekleşen verileri esas alınmalıdır.

## Verim, analizin kalbidir

Malzeme miktarları paftadan gelir; tartışma çoğunlukla **verimde** çıkar. Bir ekibin günde kaç metrekare kalıp kurduğu; kat yüksekliği, tekrar sayısı, hava koşulları ve ekipmana göre değişir. Verim varsayımını sahadan gelen gerçekleşen verilerle güncellemek, analizi tahmin olmaktan çıkarır.

## Fire ve zayiat

Fireyi "%5 koyalım" diye geçmek kolaydır, ama kalem bazında fark büyüktür: hazır betonda pompa ve kalıp kaybı, donatıda kesim artığı ve bindirme, seramikte kesim ve kırılma. Her kalem için gerekçeli bir fire oranı, hem teklifin hem satın almanın doğruluğunu artırır.

## Genel gider ve kâr

Şantiye genel giderleri (ekip, şantiye binası, enerji, sigorta, teminat maliyeti) ve firma merkez giderleri birim fiyatlara dağıtılır. Kâr oranı ise piyasa ve risk düzeyine göre belirlenir. Sitedeki hesap motorlarında kârı %0–35 aralığında seçmeli bıraktım; çünkü bu, analizden değil **ticari karardan** gelir.

## Analizi canlı tutmak

Analiz bir kez yapılıp bırakılırsa, birkaç ay içinde geçerliliğini yitirir. Malzeme rayiçleri ve işçilik maliyeti değiştikçe güncellemek gerekir. Pratik bir yol: girdileri endeks gruplarına bağlamak (çimento ve beton, demir-çelik, işçilik gibi) ve endeks değiştikçe analizi otomatik güncellemek. [Kaba yapı maliyet motoru](/araclar/kaba-yapi-maliyet) birim fiyatları bu şekilde, Yİ-ÜFE ve TÜFE ile güncelliyor.

## Örnek analiz: 1 m² seramik duvar kaplaması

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

Şimdi tek bir varsayımı değiştirelim: ekip günde 16 değil **12 m²** yapıyorsa birim işçilik 475 TL'ye çıkar ve birim fiyat **1.312,81 TL** olur. Yani verimdeki %25'lik bir hata fiyatı yaklaşık **%13** değiştiriyor; malzeme fiyatındaki aynı oranda bir hatadan daha az değil. Bu yüzden pazarlıkta ilk sorulması gereken soru "verimi neye göre aldınız?" sorusudur.

### Hazır şablon

Bu analizi formülleriyle birlikte Excel'de hazırladım. Turuncu hücreler girdi; verimi, rayiçleri ve genel gider oranını değiştirdiğinizde birim fiyat ve duyarlılık satırı kendiliğinden güncellenir:

**[Birim fiyat analizi şablonunu indir (.xlsx)](/sablonlar/birim-fiyat-analizi-sablonu.xlsx)**

## Kısaca

İyi bir analiz; ölçülebilir miktar, gerçekçi verim, gerekçeli fire ve açık bir genel gider–kâr yapısından oluşur. Böyle bir analiz, fiyat pazarlığında da en güçlü dayanaktır.
