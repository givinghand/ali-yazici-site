---
title: "Otomatik depo tasarımı: veriden yerleşime, çevrimden yapıya"
seo: "AS/RS tasarımı nasıl yapılır"
description: "Otomatik depo tasarım sırası: yük verisi, kapasite, istif makinesi çevrimi, simülasyon, raf yapısı, deprem, zemin ve yangın."
answer: "Tasarım yük birimi ve sipariş verisiyle başlar. Sonra depolama kapasitesi ile saatlik akış ayrı ayrı hesaplanır, çevrim FEM 9.851 gibi tanımlı bir yöntemle doğrulanır, raf yapısı, deprem, zemin ve yangın birlikte çözülür."
date: 2026-12-31
tags: [AS/RS, tasarım, FEM 9.851, simülasyon, deprem]
---

Depoda koridor sayısını kapasite kadar saatlik akış da belirler; ikisi ayrı hesaplanır.

<aside class="anlati" aria-label="Kısa örnek">
<p>Lokantada masa sayısı ayrı, mutfağın saatte çıkardığı tabak ayrıdır. Depoda da göz sayısı yetse bile makine yetişmeyebilir.</p>
</aside>

## Yük verisi

Palet veya kutunun ölçüsü, en ağır hali, sehimi ve ambalajı; stok kalemi sayısı, hareket sıklığı, zirve saat ve büyüme toplanır. Ortalama ağırlık ve eşit dağılım varsaymak en sık hatadır. Çok hareket eden kalemler çıkışa yakın, ağır yükler alt gözlere yerleştirilir.

<div data-foto="palet-ve-kasa-yuk-birimleri" data-alt="Palet ve kasa yük birimleri"></div>

## Çevrim süresi

İstif makinesinde tek çevrim yalnız koyma ya da almadır; çift çevrim tek seferde ikisini yapar. FEM 9.851 referans noktalar üzerinden hesap verir. Sözleşmeye hangi hesap durumu ve tolerans yazıldığı belirtilir; makine çevrimi ile bütün sistemin saatlik kapasitesi aynı şey değildir.

<div data-foto="dort-yonlu-palet-mekigi-raf-kanali" data-alt="Raf kanalında dört yönlü palet mekiği"></div>

## Simülasyon

Ayrık olay simülasyonu giriş, çıkış, konveyör tamponu, arıza ve toparlanma süresini birlikte dener. Zirve saat, bir koridorun kapalı olduğu durum ve siparişin değiştiği senaryo mutlaka koşulur. Sonuç saha testinde karşılaştırılacak sayılarla yazılır.

<div data-foto="raf-ici-sprinkler-borulari" data-alt="Raf içi sprinkler hattı"></div>

## Raf yapısı

Raf hesabı EN 15512, tolerans ve açıklıklar EN 15620 veya FEM 9.831 ile yürür. Deprem parametreleri TBDY 2018’e göre alınır ve tasarruf için gevşetilmez. Yük 3 doluluk durumunda (dolu, yarı dolu, dengesiz) incelenir. Raf, istif makinesi tedarikçisinden teker ve üst kılavuz kuvvetlerini yazılı alır.

## Zemin, yangın

Zeminin taşıma ve oturma sınırı, ankraj ve düzlük toleransı raf tasarımıyla birlikte verilir. Yangında sprinkler yerleşimi, duman algılama ve makinelerin güvenli duruşu baştan itfaiye ve sigortacıyla yazılı hale getirilir; kasa ihalesinden sonraya bırakılmaz.

Devamı: [standartlar rehberi](/yazilar/asrs-standartlari-fem-en-rehberi), [depo tipleri](/yazilar/akilli-depo-sistemleri-tipleri), [ihale](/yazilar/otomatik-depo-ihalesi).

## Sık sorulan sorular

**Kapasite ile akış neden ayrı hesaplanır?**
Kapasite kaç yükün saklanacağını, akış saatte kaç yükün girip çıkacağını söyler; biri yeterken diğeri yetmeyebilir.

**Simülasyon şart mı?**
Büyük ve çok girişli sistemlerde darboğazı satın almadan önce görmenin en güvenli yoludur.
