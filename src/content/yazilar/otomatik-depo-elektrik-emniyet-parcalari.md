---
title: "Elektrik, sensör ve emniyet parçaları; yazılımla el sıkışma"
seo: "AS/RS elektrik ve emniyet parçaları"
description: "Topraklama, enerji barası, akım alıcı, sensör, PLC, sınır anahtarı, emniyet mandalı, tampon ve pano fotoğraflarla."
answer: "Makine enerjiyi baradan alır, sensör ve PLC ile hareket eder, emniyet elemanları kontrolsüz hareketi durdurur. WCS ile PLC arasındaki mesajlar tekil görev numarasıyla doğrulanır."
date: 2026-12-31
tags: [AS/RS, elektrik, sensör, emniyet, PLC]
---

Arızaların bir bölümü mekanikte değil, gevşek bir bağlantıda ya da kaybolan bir mesajda başlar.

<aside class="anlati" aria-label="Kısa örnek">
<p>Telefonda karşı taraf tamam demeden adresi verdiğinizi saymazsınız.</p>
</aside>

## Enerji hattı

**Kablo ve topraklama:** Renkli güç hatları örgülü eşpotansiyel bağla birlikte gider; topraklama sürekliliği ölçülür.

<div data-foto="kablo-ve-topraklama-baglantisi" data-alt="Kablo ve topraklama"></div>

**Enerji barası:** Hareketli makineye kablo sürüklemeden enerji verir.

<div data-foto="enerji-barasi-akim-alici" data-alt="Enerji barası"></div>

**Bara ek noktaları:** Ek ve besleme noktaları bakımda ısı kontrolünden geçer.

<div data-foto="koridor-bakir-baralari" data-alt="Bara ek noktaları"></div>

**Akım alıcı:** Karbon fırça baraya basar; aşınmış fırça ark ve ani duruş yapar.

<div data-foto="akim-toplayici-fircalar" data-alt="Akım alıcı"></div>

## Kumanda, emniyet

**Sensör:** Yükün geldiğini ve konumunu bildirir; soğuk depoda buğulanmaya karşı ısıtmalı tip seçilir.

<div data-foto="fotosel-sensor-konveyor" data-alt="Sensör"></div>

**PLC ve giriş çıkış:** Sensör sinyallerini toplar, motorlara komut verir; panoda yedek yer bırakılır.

<div data-foto="plc-giris-cikis-modulu" data-alt="PLC ve giriş çıkış"></div>

**Sınır anahtarı:** Arabanın izin verilen aralığın dışına çıkmasını mekanik olarak keser.

<div data-foto="sinir-anahtari-direk" data-alt="Sınır anahtarı"></div>

**Emniyet mandalı:** Halat ya da zincir gevşerse yayla kapanıp arabayı tutar.

<div data-foto="yayli-emniyet-mandali" data-alt="Emniyet mandalı"></div>

**Ray sonu tamponu:** Durmayan aracın çarpma enerjisini emer.

<div data-foto="ray-sonu-tamponu" data-alt="Ray sonu tamponu"></div>

## Veri güveni

**Pano ve ekran:** Operatör arızayı ekrandan okur; OT ağı güvenlik duvarıyla ayrılır ve kesintisiz güçle beslenir.

<div data-foto="pano-ve-operator-ekrani" data-alt="Pano ve ekran"></div>

Görevi gönderen sistem onay almadan yenisini vermez; aynı mesaj 2 kez gelirse görev 2 kez yapılmaz; yanlış yerde görünen hayalet palet sayımla temizlenir.

Devamı: [kısaltmalar](/yazilar/otomatik-depo-kisaltmalari), [bakım](/yazilar/otomatik-depo-bakimi).

## Sık sorulan sorular

**ERP kesilirse depo durur mu?**
WMS belirli süre kendi kuyruğuyla çalışacak biçimde tasarlanmalı, yedek ve geri yükleme denenmelidir.

**Emniyet seviyesi ne olmalı?**
Risk değerlendirmesiyle belirlenir; EN ISO 13849 PLd yaygın bir hedeftir.
