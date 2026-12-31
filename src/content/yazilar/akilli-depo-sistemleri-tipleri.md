---
title: "Akıllı depo sistemleri: bütün tipler ve seçim rehberi"
seo: "Akıllı depo tipleri: AS/RS, mekik, küp, robot, raf sistemleri"
description: "Seçici raftan küp depolamaya 20'den fazla depolama sistemi: nasıl çalışır, hangi yüke uyar, tipik hız ve kapasite değerleri ve seçim adımları."
answer: "Akıllı depo, yükü adresine yazılım yönetimli makinelerle götüren depodur. Palet için istif makinesi ve palet mekiği, kutu için mini-load, kutu mekiği, küp depolama ve robotlar, küçük parça için dikey asansör modülü kullanılır. Doğru tip yük birimine, saatlik harekete, bina yüksekliğine ve sıcaklığa göre seçilir."
date: 2026-12-31
tags: [AS/RS, akıllı depo, mekik, küp depolama, raf-sistemleri]
---

Akıllı depo tek bir makine değildir. Palet taşıyan 40 m'lik istif makinesi de, avuç içi büyüklüğündeki parçayı operatörün önüne getiren dikey asansör de bu ailenin üyesidir. Bu rehber bütün tipleri yan yana koyar; her birinin ne taşıdığını, nerede kazandırdığını ve nerede tıkandığını anlatır.

<div data-foto="palet-ve-kasa-yuk-birimleri" data-alt="Depo tipini önce yük birimi belirler: palet, koli ve plastik kasa"></div>

<aside class="anlati" aria-label="Kısa örnek">
<p>Ayakkabıyı ayakkabılığa, tencereyi mutfak dolabına koyarsınız; ölçüsü ve kullanım sıklığı yerini belirler. Depoda da palet, kasa ve küçük parça ayrı sistem ister.</p>
</aside>

## Önce veri

Sistem adı konuşulmadan önce 5 veri toplanır:

- **Yük birimi:** palet tipi, kasa ölçüsü, en ağır ve en yüksek yük.
- **Ürün çeşidi:** kaç kalem (SKU), kalem başına kaç palet ya da kasa.
- **Akış:** ortalama değil, en yoğun saatteki giriş ve çıkış.
- **Bina:** net yükseklik, zemin taşıma kapasitesi, kolon aralığı, deprem bölgesi.
- **Ortam:** kuru, soğuk (+4 °C) ya da donmuş (-25 °C).

Giriş ile çıkışın aynı saate yığılıp yığılmadığına ayrıca bakın. Bu çakışma atlanırsa kâğıttaki kapasitenin yaklaşık üçte biri sahada kaybolabilir.

## Palet depoları

Yük palet ise seçim, erişim ile yoğunluk arasındadır. Bir palete doğrudan ulaşmak isterseniz koridor gerekir; koridoru azaltırsanız paletler arka arkaya durur.

| Sistem | Nasıl çalışır | Uygun olduğu stok | Kontrol edilecek |
|---|---|---|---|
| Seçici palet rafı | Forklift her palete koridordan ulaşır | Çok çeşit, az adet | Koridor 2,8 ile 4,2 m |
| Çok dar koridorlu raf | Kılavuzlanan özel araç dar koridorda çalışır | Çok çeşit, pahalı arsa | Zemin düzgünlüğü |
| Çift derinlikli raf | Ön ve arka 2 palet | Kalem başına 2 ve üzeri palet | Teleskopik çatal |
| Girişli (drive-in) raf | Forklift kanalın içine girer | Aynı üründen çok palet | Son giren ilk çıkar |
| Geçişli raf | Bir uçtan yükler, diğerinden alır | Parti takibi | Kanal açıklığı |
| Geri itmeli raf | Palet, arabayla geriye itilir | Parti stok, tek yüz | Araba dönüşü |
| Akış rafı | Palet eğimli makarada yürür | İlk giren ilk çıkar | Fren makarası |
| Hareketli raf | Raf sıraları rayda kayar | Seyrek erişim, soğuk oda | Açılma süresi |

Forkliftli sistemlerin ayrıntılı karşılaştırması [raf sistemleri yazısında](/yazilar/depo-raf-sistemleri-cesitleri).

<div data-foto="hareketli-palet-rafi" data-alt="Hareketli palet rafı: yalnız istenen koridor açılır"></div>

## Otomatik palet

- **Raylı palet istif makinesi:** koridorda yürür, arabayı kaldırır, teleskopik çatalla paleti göze koyar. Tipik yükseklik 25 ile 42 m, koridor başına saatte 28 ile 38 çift çevrim. Ayrıntı: [paletli AS/RS](/yazilar/asrs-palet-istif-makineli) ve [istif makinesinin parçaları](/yazilar/istif-makinesi-parcalari).
- **Yarı otomatik palet mekiği:** mekiği forklift kanala bırakır, mekik paleti derine taşır. Derin parti stoklarında yatırımı düşük tutar.
- **İki yönlü otomatik mekik:** mekik kanalda çalışır, kanallar arası taşımayı transfer arabası ya da istif makinesi yapar.
- **Dört yönlü palet mekiği:** raf ızgarasında 2 yönde ilerler, kat değiştirmek için palet asansörü kullanır. 1.200 ile 1.500 kg taşır, asansör başına saatte 45 ile 65 palet verir. Darboğaz çoğunlukla asansördür. Ayrıntı: [mekikli depo](/yazilar/asrs-mekikli-depo).
- **Raf taşıyıcılı depo:** raf, çatıyı ve cepheyi de taşır; ayrı bina yapılmaz. Ayrıntı: [raf taşıyıcılı depo](/yazilar/asrs-raf-tasiyicili-depo).

<div data-foto="giydirme-raf-deposu-insaati" data-alt="Raf taşıyıcılı depoda raf, binanın taşıyıcı sistemidir"></div>

<div data-foto="dort-yonlu-palet-mekigi-raf-kanali" data-alt="Palet mekiği raf kanalında kendi rayında ilerler"></div>

## Kutu depoları

- **Mini-load:** her koridorda hafif bir istif makinesi çalışır. Koridor başına saatte 60 ile 110 çift çevrim. Ayrıntı: [mini-load](/yazilar/asrs-mini-load).
- **Çok katlı kutu mekiği:** her katta ayrı mekik vardır. Koridor başına saatte 400 ile 800 kutu çıkarabilir.
- **Küp depolama:** kutular üst üste durur, robotlar ızgaranın üstünden alır. İstasyon başına saatte 200 ile 450 kutu.
- **Rafa tırmanan robot:** yerde yürür, rafa bağlanıp yukarı çıkar.
- **Mastlı mobil robot:** yerden ayrılmaz, kendi mastıyla kutuyu alır.
- **Rafı getiren mobil robot:** rafın tamamını operatöre taşır.

Bu 4 robotlu çözümün farkları [robotlu kutu depolama yazısında](/yazilar/robotlu-kutu-depolama).

<div data-foto="cok-katli-kutu-mekigi" data-alt="Çok katlı kutu mekiği: her kat kendi aracıyla çalışır"></div>

<div data-foto="kup-depolama-izgarasi" data-alt="Küp depolama ızgarasında koridor yoktur"></div>

## Küçük parça

**Dikey asansörlü modül** tepsiyi operatör ağzına getirir, **dikey karusel** bağlı rafları döndürür. İkisi de taban alanı pahalıysa kazandırır. **Konsol raf** boru ve profil, **geniş açıklıklı raf** elle alınan karışık koli, **asma kat** ise yüksekliği kullanmak içindir. Ayrıntı: [dikey depolama](/yazilar/dikey-depolama-asansoru).

<div data-foto="dikey-asansorlu-depolama-modulu" data-alt="Dikey asansörlü modülde operatör yürümez, tepsi gelir"></div>

<div data-foto="dar-koridorlu-kutu-deposu" data-alt="Dar koridorda yüksek kutu rafı ve kılavuzlu toplama aracı"></div>

## Tipik değerler

| Sistem | Taşıdığı yük | Yükseklik ya da derinlik | Tipik hız |
|---|---|---|---|
| Palet istif makinesi | Palet | 25 ile 42 m | 28 ile 38 çift çevrim/saat |
| Dört yönlü mekik | 1.200 ile 1.500 kg | Modüler | 45 ile 65 palet/saat/asansör |
| Mini-load | Kutu | 25 m'ye kadar | 60 ile 110 çift çevrim/saat |
| Kutu mekiği | Kutu | Katlı raf | 400 ile 800 kutu/saat/koridor |
| Küp depolama | 30 ile 35 kg kutu | 16 ile 24 kutu (5,4 ile 8,5 m) | 200 ile 450 kutu/saat/istasyon |
| Dikey asansör modülü | 250 ile 1.000 kg tepsi | 25 mm tepsi adımı | Tepsi çevrimine bağlı |

Değerler ön seçim içindir. Üreticiye ve projeye göre değişir; teklifte sizin yük ve sipariş verinizle doğrulatın.

## Seçim adımları

1. Yük, bina ve sıcaklık koşulunu karşılamayan sistemleri eleyin.
2. Kalan 2 ya da 3 adayı aynı kapasite ve aynı yoğun saatle boyutlandırın.
3. Her adaya bir arıza senaryosu uygulayın: bir makine durursa hangi ürüne ulaşılamaz?
4. İlk yatırımı değil, 10 yıllık toplam sahip olma maliyetini (TCO) karşılaştırın.
5. İşverene bir asıl, bir alternatif öneri sunun.

Büyük depoların çoğu karmadır: palet stoğu istif makinesinde ya da mekikte, günlük toplama kutu sisteminde durur. İkisi arasındaki ikmal hattı da aynı hesaba girmelidir.

Maliyet tarafını [ASRS hesap aracında](/araclar/asrs-anahtar-teslim) kendi ölçülerinizle deneyebilirsiniz. Terimler [sözlükte](/sozluk).

## Sık sorulan sorular

**Akıllı depo ile AS/RS aynı şey mi?**
AS/RS, paleti ya da kutuyu otomatik koyup alan sistemlerin adıdır. Akıllı depo ise bunlara yazılımı, konveyörü, mobil robotu ve toplama istasyonunu da ekleyen bütündür.

**En hızlı sistem hangisi?**
Kutu akışında çok katlı mekik öne çıkar. Palette tek bir "en hızlı" yoktur; koridor, asansör ve makine sayısı sonucu belirler.

**Mevcut binaya otomatik depo kurulur mu?**
Kurulur. Zemin düzgünlüğü, döşeme kapasitesi, net yükseklik ve yangın sistemi önce ölçülür. Alçak binada mekik, küp depolama ve mobil robot daha uygundur.

**Soğuk depoda hangi sistem seçilir?**
İnsanın az girdiği istif makinesi ve palet mekiği yaygındır. -25 °C'de batarya kapasitesini %25 ile 30 düşük kabul edin.
