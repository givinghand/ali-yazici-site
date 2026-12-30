---
title: "Makine çalıştı, palet gelmedi. Nereden başlayalım?"
seo: "WMS, WCS ve PLC arasında palet izi sürme"
description: "Sipariş açık, konveyör boş, makine hazır görünüyorsa bir paletin kaydını sipariş, görev, teslim ve stok teyidi boyunca izleyin."
answer: "Tek bir palet numarası seçin ve kaydını sırayla izleyin: sipariş (WMS), taşıma görevi (WCS), makine komutu ve sensör sinyali (PLC), teslim teyidi ve stok güncellemesi. Eksik olan ilk kayıt aramaya nereden başlanacağını gösterir. Örnekte makine paleti bırakmış, fakat konveyör girişindeki sensör teslimi bildirmemiştir."
date: 2026-12-22
updated: 2026-12-29
tags: [AS/RS, WMS, WCS, PLC, SRM, otomatik-depo, devreye-alma, istif-makinesi]
---

Sipariş WMS’te açık, konveyör boş, makine hazır. Bu 3 bilgi bize hangi kaydın eksik olduğunu söylüyor?

3’ü birlikte paletin raftan alındığını ya da alınmadığını kanıtlamaz. Yalnızca siparişin kapanmadığını gösterir. Aramayı bir palet numarasıyla daraltın ve kayıtları sırayla okuyun. Aşağıdaki palet, saatler ve mimari temsilîdir. Tek bir paletin zaman sıralı kayıtları, kesintinin hangi aşamada araştırılacağını gösterir.


<aside class="anlati" aria-label="Kısa örnek">
<p>Kargonuz uygulamada “hazırlanıyor” görünürken kurye kapınızı çalarsa ekrandaki bilgi gerçeği yakalamamıştır. Depoda da sipariş kaydı, makine komutu ve sensör olayı farklı aşamaları anlatır.</p>
</aside>

## 3 yazılım, 3 iş

![Palet kaydının WMS, WCS ve PLC arasındaki yolu](/yazilar/saha/palet-izi-tr.svg)

- **WMS (depo yönetim yazılımı):** Hangi paletin hangi sipariş için çıkacağını ve stokun nerede göründüğünü bilir.
- **WCS (depo kontrol yazılımı):** Siparişi taşıma görevlerine böler, makine ile konveyörü sıraya koyar.
- **PLC (programlanabilir kontrol cihazı):** Motoru hareket ettirir, sensörü okur, “bitti” ya da “hata” sinyali verir.

WMS stok ve sipariş bilgisini yönetir. WCS görevleri ekipman akışına dönüştürür; PLC ise sahadaki hareket ve sinyalleri kontrol eder. Kesin görev dağılımı kullanılan sistem mimarisine göre değişir.

Bu ayrım her projede aynı değildir. Bazı tesislerde makine üreticisinin yazılımı WCS’in bir bölümünü üstlenir, bazılarında WMS doğrudan makineye görev yazar. Kendi projenizin mesaj listesini açmadan bu şemaya göre sorumlu aramayın.

<aside class="anlati" aria-label="Kısa örnek">
<p>Lokantada kasadaki sistem siparişi alır, mutfaktaki şef kimin neyi ne zaman hazırlayacağını dağıtır, aşçının eli ocağı açar. Depoda bu 3 rol sırasıyla WMS, WCS ve PLC’dir.</p>
</aside>

## Tek paletin zaman çizelgesi

P-000418 numaralı palet için kayıtlar yan yana konuyor:

| Saat | Kaydı tutan | Kayıt | Durum |
|---|---|---|---|
| 09.14.02 | WMS | Sipariş açıldı, palet ayrıldı | Var |
| 09.14.05 | WMS → WCS | Çıkış görevi 7731 gönderildi | Var |
| 09.14.06 | WCS | Görev kabul edildi, 2. koridora yazıldı | Var |
| 09.14.09 | WCS → PLC | Makineye “al ve bırak” komutu | Var |
| 09.15.02 | PLC | Makine çevrimi bitirdi, palet K2 teslim noktasında | Var |
| 09.15.03 | PLC | Konveyör giriş sensörü B12 paleti gördü | **Yok** |
| 09.15.33 | WCS | 30 saniye doldu, teslim teyidi gelmedi | Var |
| – | WMS | Stok “sevk alanında” olarak güncellendi | **Yok** |

Eksik olan ilk satır 09.15.03’tür. WMS satırı da eksik, ama o bir sonuçtur: teslim teyidi gelmeden stok güncellenmez. Aramaya B12 sensöründen başlanır. Sonraki eksik kayıtları ayrı arızalar saymadan önce ilk eksik teyidin kaynağını araştırın.

## İlk eksik kayıt nereyi gösterir?

| İlk eksik kayıt | Önce bakılacak yer | Sorulacak kişi |
|---|---|---|
| WCS’te görev yok | WMS–WCS bağlantısı, reddedilen mesajlar | Yazılım ekibi |
| Makine komutu yok | Koridor kapalı mı, önünde bekleyen görev var mı? | WCS sorumlusu |
| Makine çevrimi bitmemiş | Hata kodu, palet hâlâ çatalda mı? | Makine ekibi |
| Teslim sinyali yok | Sensör, palet duruşu, konveyör çalışıyor mu? | Konveyör ve otomasyon |
| Yalnız stok teyidi yok | WCS–WMS geri bildirimi, çift kayıt | Yazılım ekibi |

Sahaya bakmadan kaydı elle kapatmayın. Palet K2’de fiziksel olarak duruyor olabilir; WMS’te elle “sevk edildi” yazılırsa stok ile saha birbirinden ayrılır ve aynı palet bir sonraki sayımda fazla çıkar.

## Görev matrisi

Testten önce her mesajın sahibini yazın. Bu tablo, arıza anında “bizde sorun yok” cevabını kısaltır:

| Kayıt | Üreten | Bekleyen | Zaman aşımı | Aşılırsa kim bakar? |
|---|---|---|---:|---|
| Çıkış görevi | WMS | WCS | 10 sn | WMS sorumlusu |
| Makine komutu | WCS | PLC | 5 sn | WCS sorumlusu |
| Teslim sinyali | PLC | WCS | 30 sn | Otomasyon ekibi |
| Stok teyidi | WCS | WMS | 10 sn | WCS sorumlusu |

Ortak mutfakta bulaşık kimseye yazılmadıysa, lavabo dolduğunda herkes masumdur.

Süreler örnektir; kendi değerlerinizi arayüz listesinden alın. Hangi firmanın hangi satıra baktığını [iş kapsamı ve sorumluluk matrisine](/sozluk/ara-yuz) de işleyin.

## Kayda ne yazılır?

- Palet, sipariş ve görev numarası birlikte,
- İlk eksik kaydın saati ve sistemi,
- Paletin sahada bulunduğu yer ve fotoğrafı,
- Geçici çözüm ile kalıcı düzeltme ayrı satırlarda,
- Kabul testi sürüyorsa beklemenin [duruş kaydındaki](/yazilar/asrs-testinde-durus-kaydi) kodu.

Sistemin parçalarını ilk kez okuyorsanız [AS/RS nedir?](/yazilar/asrs-nedir) yazısından başlayın.

## Sık sorulan sorular

**Sistem saatleri birbirini tutmuyorsa ne yapılır?**
Önce saatleri eşitleyin ve farkı kayda yazın. 3 sistem arasında 2 saniyelik kayma bile olayların sırasını ters gösterebilir.

**Aynı hata tekrar ederse her palet için ayrı kayıt gerekir mi?**
Evet, kısa da olsa. Aynı sensörde 3 palet durduysa tek kök neden vardır, ama tekrar sayısı düzeltmenin önceliğini belirler.

**WCS olmayan bir depoda bu sıra değişir mi?**
Evet. Görev ve teslim kayıtlarını hangi yazılım tutuyorsa o satıra onu yazın. İzleme sırası, yani sipariş, görev, hareket, teslim ve stok, aynı kalır.
