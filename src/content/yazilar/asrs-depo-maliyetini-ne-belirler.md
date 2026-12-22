---
title: "Aynı palet kapasitesinde iki koridor daha kaç avro tutar?"
seo: "ASRS depo maliyetini ne belirler?"
description: "55.000 paletlik bir depoda altı koridordan sekize geçmek bütçeyi nasıl etkiler? Makine, ray ve otomasyon maliyetlerini karşılaştırın."
answer: "55.000 palet yeri ve 5.500 ton çelik sabitken altı koridordan sekize geçmek örnek bütçeyi 1.518.955 € (%7,1) artırır; farkın yaklaşık %71'i istif makinesi, ray ve konveyörden gelir. Genel bütçeyi ise kapasite ve geometri, çelik yapı, makine, yazılım, saha işleri, endeks ve kur ile kapsam belirler."
date: 2026-11-27
updated: 2026-12-22
category: Maliyet
tags: [AS/RS, depo, maliyet, raf-sistemleri, teklif]
---

55.000 palet yeri ve 5.500 ton çelik sabitken altı koridordan sekize geçince örnek bütçe **1.518.955 avro** artıyor. Farkın hangi kısmı makineden, hangisi ray ve otomasyondan geliyor?

Otomatik depolama ve geri alma sistemi (**AS/RS**, aramalarda ASRS), depolama yüksekliğini artırarak aynı arsada daha fazla palet saklar. Önce bütçeyi kuran kalemlere, sonra bu karşılaştırmanın dökümüne bakalım. Kalem yapısı sitedeki [otomatik depo bütçe aracıyla](/araclar/asrs-anahtar-teslim) aynıdır.

## 1. Kapasite ve geometri

Palet sayısı, palet ölçüsü ve ağırlığı, bina yüksekliği ve koridor sayısı, sistemin geri kalanını belirler. Yükseklik arttıkça metrekare başına kapasite artar, ama çelik yapı ağırlaşır ve istif makinesi (stacker crane, SRM) pahalanır. Yüksekliği seçerken kazanılan arsa bedelini, eklenen çelik ve makine bedeliyle karşılaştırın.

## 2. Raf ve çelik yapı

Raf sistemi, toplam bedelin en büyük kalemlerinden biridir ve büyük ölçüde **çelik tonajına** bağlıdır. Rafın binayı da taşıdığı **rack-supported** (raf taşıyıcılı) çözümlerde, raf ve bina tek yapı olarak tasarlanır; bu, ayrı bina + raf çözümüne göre toplam maliyeti ve süreyi değiştirir. Deprem bölgesi, kar ve rüzgâr yükü tonajı doğrudan artırır.

## 3. Makine ve konveyör

İstif makinesi sayısını koridor sayısı ve istenen saatlik giriş-çıkış kapasitesi belirler. Ön bölgedeki konveyörler, asansörler ve transfer arabaları da bu grupta yer alır. Bu kalemler çoğunlukla **avro bazlı** fiyatlandığı için kur riski taşır.

## 4. Yazılım ve kontrol

Depo yönetim yazılımı (WMS), malzeme akış kontrolü (WCS/MFC), PLC ve devreye alma bedelleri, bağlanacak sistem sayısı arttıkça büyür. ERP bağlantısını ve test sürelerini teklif kapsamına ayrı satır olarak yazın.

## 5. Saha işleri

Zemin etüdü, temel ve radye, zemin düzlemsellik toleransları, yangın sistemleri (özellikle sprinkler), cephe ve çatı, elektrik altyapısı. AS/RS'de zemin düzlemsellik toleransı sıradan depolara göre çok daha sıkıdır ve beton maliyetini etkiler. Montaj sırasında platform ve erişim ekipmanı ihtiyacı da bütçeye ayrı kalem olarak girer.

## 6. Endeks ve kur

Teklif ile sözleşme ve teslim arasındaki aylarda kur ve fiyat endeksleri değişir. Yerli kalemler için TÜFE ve Yİ-ÜFE, ithal ekipman için avro kuru izlenmeli; teklif geçerlilik süresi ve fiyat güncelleme maddesi bu riske göre yazılmalıdır. Hesap aracı bu yüzden TCMB kurunu ve endeksleri güncel veriden alır.

## 7. Kâr, risk ve KDV

Genel gider, kâr, beklenmeyen giderler ve KDV en sona eklenir. Kapsam belirsizse (örneğin bina dahil mi, yangın sistemi kimde) risk payı büyür. Teklif istemeden önce dahil ve hariç işleri tek tabloda yazın.

## 6 ve 8 koridor

Koridor sayısının etkisini görmek için palet yeri sayısını ve çelik tonajını sabit tutuyoruz: iki sütunda da çelik 5.500 t, kapasite 55.000 palet, taban 12.000 m² ve kapsam aynıdır. Bu örnekte her koridora bir istif makinesi ayrıldığı için koridorla birlikte makine sayısı da 6'dan 8'e çıkar.

<div data-gorsel="koridor"></div>

| Kalem | 6 koridor, 6 makine | 8 koridor, 8 makine | Fark |
|---|---:|---:|---:|
| Mekanik (istif makinesi, ray, konveyör, istasyon) | 3.422.000 € | 4.506.000 € | +1.084.000 € |
| Çelik ve montaj işçiliği | 9.210.931 € | 9.348.153 € | +137.222 € |
| Yazılım, elektrik, test | 1.144.013 € | 1.265.168 € | +121.155 € |
| Diğer kalemler | 7.723.789 € | 7.900.367 € | +176.578 € |
| **Toplam** | **21.500.733 €** | **23.019.688 €** | **+1.518.955 € (%7,1)** |
| Palet başına | 391 € | 419 € | +28 € |

Farkın yaklaşık %71’i mekanik kalemlerden, %8’i yazılım, elektrik ve testten gelir. Karşılığında montaj süresi 12 aydan 10 aya iner. Saatlik kapasiteyi karşılaştırmak için giriş ve çıkış noktalarındaki bekleme sürelerini de hesaplayın; makine sayısı tek başına sistemin çıkış hızını vermez. Aynı 6 koridora yedek amaçlı yedinci bir makine eklenirse toplam 21.920.626 € olur; ama bu makine başka koridora geçemiyorsa kapasite artmaz.

**Fiyat tarihi ve kapsam:** 21.12.2026, 55,00 ₺/€. Raf taşıyıcılı bina, çatı ve cephe, otomasyon, yazılım, yangın, mühendislik ve şantiye giderleri dahil; arsa, radye temel, idari bina, kâr ve KDV hariç. Girdiler gerçek bir projeyi değil, hesap aracındaki referans senaryoyu gösterir.

Aynı karşılaştırmayı araçta açabilirsiniz: [8 koridor](/araclar/asrs-anahtar-teslim/?koridor=8) · [6 koridor, 7 makine](/araclar/asrs-anahtar-teslim/?koridor=6&makine=7).

## Kendi deponuz için

Önce koridor sayısını ve çelik tonajını [araca](/araclar/asrs-anahtar-teslim) girin, sonra elinizdeki teklifleri referans fiyatların yerine yazın. Yöntemin gerekçesini [parametrik maliyet modeli çalışmasında](/yayinlar/asrs-anahtar-teslim-maliyet-modeli) okuyabilir, ek yatırımın kaç yılda geri kazanıldığını [geri ödeme hesabı](/yazilar/asrs-yatirimi-geri-donus-suresi) yazısında görebilir, saha tarafındaki deneyimim için [ÜÇGE DRS proje dosyasına](/projeler/ucge-drs) bakabilirsiniz.
