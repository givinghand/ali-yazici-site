---
title: "Karışık parçalar için tepsili depo"
seo: "Tepsili ASRS (tray) nedir? Karışık parça deposu"
description: "Farklı boydaki parçalar tek ölçüde tepside saklanır, tepsi operatörün önüne gelir. Tepsili AS/RS'nin ölçülerini, kabullerini ve öbür tiplerden farkını görün."
answer: "Tepsili AS/RS'de yük metal bir tepsidir; üstüne farklı boyda parça, kutu ya da kalıp konur. İstif makinesi tepsiyi bütün olarak taşır ve çalışma istasyonuna getirir. Tepsi ölçüsü sabit olduğu için raf ve makine standart kalır, üzerindeki ürün değişebilir."
date: 2026-12-25
updated: 2026-12-29
tags: [AS/RS, tepsili-depo, depo, yedek-parça, raf-sistemleri]
---

Bir rafta 2 m'lik profil, yanında küçük bir motor, onun yanında açık bir vida kutusu. Bu ürünler ne palete ne kasaya düzgün sığar. Tepsili depo sorunu yükü değil, yükün altındaki yüzeyi standart yaparak çözer. Fırıncı da böyle yapar: poğaça, simit, kurabiye ayrı ayrı biçimdedir, ama hepsi fırına aynı tepsiyle girer.


<aside class="anlati" aria-label="Bir örnekle düşünelim">
<p>Bir işletmede aynı rafta küçük bağlantı parçalarıyla uzun profiller saklanıyor olsun. Küçük parçalara uygun bir kasa seçimi, uzun ürünün de aynı sistemde taşınabileceği anlamına gelmez. Önce gerçek ürünler ölçülüp tepsiye yerleştirildiğinde kullanılabilir alan ve taşıma düzeni ortaya çıkar; katalogdaki konum sayısı ancak bundan sonra anlam kazanır.</p>
</aside>

## Sistem nasıl çalışır?

<div data-gorsel="asrs-tepsi-sistem"></div>

Tepsi rafta kenarlarından destek alır. Makine tepsiyi çekip üstüne alır, koridor başındaki istasyona bırakır. Operatör gereken parçayı alır, tepsi rafa döner. 2 istasyon varsa operatör birinde çalışırken makine öbür tepsiyi hazırlar.

Yazılım parçanın yalnız hangi tepside değil, tepsinin neresinde olduğunu da tutabilir. Bir tepsiye birden çok ürün konduğunda bu kayıt şarttır. “Makas mutfakta” demekle “makas üst çekmecenin sol gözünde” demek arasındaki fark, acelesi olan herkese tanıdıktır.

## Modülün ölçüleri

<div data-gorsel="asrs-tepsi-modul"></div>

- **Göz boyu** tepsi boyuna eşittir, üstüne dikme ve çalışma payı eklenir. Çizimde 2,4 m boyunda, 80 cm derinliğinde tepsi var.
- **Kat aralığı** tepsinin üstündeki en yüksek ürüne göre seçilir. Bütün katları en yüksek ürüne göre açmak yer kaybettirir; ürünleri boyuna göre 2–3 gruba ayırıp katları ona göre dizmek daha verimlidir.
- **Koridor eni** tepsinin derinliğine makine payı eklenerek bulunur.
- **Taşıma kapasitesi** tepsi, ürün ve olası yığılmanın toplamına göre yazılır. Yükün tepside ortalanmaması makineyi zorlar.

Kat aralığını bütün ürünler için en yüksek parçaya göre belirlemek, daha alçak ürünlerde boş hacim yaratabilir. Yerleşimi gerçek ürün dağılımıyla kontrol edin.

## Tasarım kabullerimiz

Tepsi ölçüsü üreticiye ve ürüne göre çok değişir. Ön hesapta mini-load ile aynı raf ailesini kullanıyorum, proje ölçüsü gelince değiştiriyorum:

<div data-gorsel="asrs-kabul-tepsi"></div>

Kabuldeki göz, küçük tepsi ya da yan yana 2 kutu içindir. Çizimdeki gibi büyük tepside göz boyunu, gözdeki konum sayısını ve kat sayısını projeden girin; yoksa kapasite olduğundan fazla çıkar.

## Örnek hesap

<div data-gorsel="asrs-ornek-tepsi"></div>

Karşılaştırmada konum sayısı yerine **kullanılabilir tepsi alanına** bakın. Yarısı boş duran büyük tepsi, dolu duran küçük kasadan daha az ürün saklar. Konum sayısı yerine ürünlerin kapladığı kullanılabilir alanı karşılaştırın.

## Öbür tiplerle farkı

<div data-gorsel="asrs-kiyas-tepsi"></div>

<div data-gorsel="asrs-kiyas-tablo"></div>

[Mini-load](/yazilar/asrs-mini-load) tek tip kasayla daha hızlı çalışır ve daha sık kat verir. Tepsi ise ürün ölçüsünde serbestlik sağlar. Uzun ve ağır yükler için [paletli depo](/yazilar/asrs-palet-istif-makineli) ya da konsol raf gerekir. Tepsili dolaplarla da karıştırmayın: dolapta tek bir asansör 2 sıra tepsiye hizmet eder, AS/RS'de makine uzun bir koridor boyunca yürür.

## Ne zaman seçilir?

- Ürün boyları birbirinden çok farklıysa,
- Kalıp, yedek parça, profil ve hassas parça saklanıyorsa,
- Ürünler kasada zarar görüyorsa ya da kasaya sığmıyorsa,
- Saatlik hareketten çok, düzen ve kayıt önemliyse.

Ürünlerin çoğu aynı kasaya sığıyorsa mini-load daha ekonomik olur.

## Sık sorulan sorular

**Bir tepsiye kaç farklı ürün konabilir?**
Sınırı yazılım ve toplama hatası belirler. Tepsi bölmelere ayrılır ve her bölmenin ayrı adresi olursa birkaç ürün aynı tepside durabilir.

**Tepsili depo ne kadar yüksek yapılır?**
Çoğu kurulum 20 m'nin altındadır. Bütçe hesabında 25 m'nin üstünde uyarı veriyorum, çünkü bu yükseklikte makine ve raf ayrıca tasarlanmalıdır.

**Kat aralığı sonradan değişir mi?**
Delikli dikmede kiriş ya da destek yeri değiştirilebilir, ama yazılımdaki adresler ve makinenin durma noktaları da yeniden ayarlanır. Ürün grupları değişecekse bunu baştan yazın.
