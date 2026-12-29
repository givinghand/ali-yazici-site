---
title: "Derin kanallı mekikli palet deposu"
seo: "Mekikli (shuttle) ASRS palet deposu nedir?"
description: "Mekikli AS/RS'de her katta bir araç çalışır, paletler kanalda arka arkaya durur. Kanal derinliği, asansör ve kabulleri 3B çizimlerle, öbür tiplerle kıyaslayarak görün."
answer: "Mekikli palet AS/RS'de istif makinesi yoktur. Her katta raylı bir araç paleti kanalın ağzına götürür, küçük mekik paleti kanalın içine taşır, katlar arasını asansör bağlar. Paletler arka arkaya durduğu için koridor sayısı azalır ve yoğunluk artar; karşılığında kanaldaki her palete doğrudan ulaşılamaz."
date: 2026-12-25
updated: 2026-12-29
tags: [AS/RS, shuttle, mekikli-raf, depo, raf-sistemleri]
---

İstif makineli depoda bir koridora tek makine girer; koridor meşgulse sıradaki palet bekler. Mekikli depoda bu iş katlara bölünür. 5 katta 5 araç aynı anda çalışabilir. Bu kez sınırı asansör koyar. Mekik sayısı artırılsa bile ortak asansörün kapasitesi bütün katların akışını sınırlayabilir.


<aside class="anlati" aria-label="Bir örnekle düşünelim">
<p>Sevkiyat öncesinde bütün katlardaki mekiklerin hazır olduğunu düşünün. Paletler asansör önünde birikiyorsa yeni mekik eklemek sırayı kısaltmayabilir. Giriş ve çıkış taleplerini aynı zaman diliminde inceleyince yatırımın hangi noktaya yapılması gerektiği anlaşılır; karar araç sayısından önce akışa dayanır.</p>
</aside>

## Sistem nasıl çalışır?

<div data-gorsel="asrs-mekik-sistem"></div>

1. Palet konveyörle asansöre gelir ve kendi katına çıkar.
2. Katın koridorundaki **ana araç** paleti kanalın ağzına götürür.
3. **Mekik** ana araçtan ayrılır, paletin altında kanala girer ve paleti boş yere bırakır.
4. Çıkışta sıra tersine işler.

Bazı sistemlerde ana araç yoktur; 4 yönlü mekik hem koridorda hem kanalda yürür. Ön hesapta ikisi de katta çalışan araç ve asansör olarak sayılır.

## Modülün ölçüleri

<div data-gorsel="asrs-mekik-modul"></div>

- **Kanal derinliği:** Arka arkaya duran palet sayısıdır. Bu tipin en önemli kararıdır; birkaç paletten 20 palete kadar çıkabilir.
- **Kanal eni:** Bir palet ve 2 yandaki ray payıdır. İstif makineli raftaki gibi göze 3 palet dizilmez, her kanalın kendi rayı vardır.
- **Kat aralığı:** Palet ve yük yüksekliğine mekiğin ve rayın yüksekliği eklenir. Bu yüzden aynı palette biraz daha büyüktür.
- **Koridor eni:** Ana aracın ve paletin genişliğine göre seçilir.

## Kanal derinliği seçimi

Kanala tek ürün konur. Ürün başına 6 palet varsa 20 paletlik kanalın 14 yeri boş kalır. Kural basit: **kanal derinliği, bir ürünün aynı partideki palet sayısını geçmesin.** Kanal doluluğu ve erişim sırası, yerleşimin işletmedeki verimini birlikte belirler.

| Ürün başına palet | 5 derin kanal | 10 derin kanal | 20 derin kanal |
|---:|---:|---:|---:|
| 5 | %100 dolu | %50 dolu | %25 dolu |
| 10 | %100 dolu | %100 dolu | %50 dolu |
| 20 | %100 dolu | %100 dolu | %100 dolu |

Tek taraftan çalışan kanalda son giren palet ilk çıkar. İlk giren ilk çıksın isteniyorsa kanalın 2 ucunda da koridor gerekir. Son kullanma tarihi olan ürünlerde bu kararı en başta verin. Stok devir kuralının kanal erişimiyle uyumlu olması gerekir.

## Tasarım kabullerimiz

<div data-gorsel="asrs-kabul-mekik"></div>

Bu tipte kapasiteyi yalnız koridor sayısından bulmuyorum, çünkü kanal derinliği projeye göre çok değişir. Palet kapasitesi projeden girilir, araç ve asansör sayısı saatlik harekete göre hesaplanır. Kanal rayları nedeniyle palet başına çelik, bina içi istif makineli raftan fazladır.

## Örnek hesap

<div data-gorsel="asrs-ornek-mekik"></div>

Araç sayısı kolay artar, asansör sonradan zor eklenir. Hareket büyüyecekse asansör boşluğunu ilk projede bırakın. Gelecekteki kapasite artışının yapısal ve mekanik hazırlıkları ilk tasarımda değerlendirilmelidir.

## Öbür tiplerle farkı

<div data-gorsel="asrs-kiyas-mekik"></div>

<div data-gorsel="asrs-kiyas-tablo"></div>

[İstif makineli depo](/yazilar/asrs-palet-istif-makineli) ürün çeşidi fazlayken, mekikli depo aynı üründen çok palet varken öne çıkar. Arıza davranışı da farklıdır: istif makinesi durunca koridorun tamamı bekler, bir mekik durunca o kat etkilenir. Asansör tekse asansör arızası bütün katları durdurur.

## Ne zaman seçilir?

- Az çeşit, çok palet varsa: içecek, gıda, soğuk depo,
- Saatlik hareket yüksekse,
- Bina alçak ama genişse,
- Hareket yıllar içinde artacak ve araç eklenerek büyünecekse.

Mekikli raf çatı ve cepheyi de taşıyabilir. O durumda [raf taşıyıcılı depo](/yazilar/asrs-raf-tasiyicili-depo) kuralları eklenir.

## Sık sorulan sorular

**Forkliftle çalışan mekikli raf da AS/RS mi?**
Forklift mekiği kanaldan kanala taşıyorsa sistem yarı otomatiktir. Ana araç, asansör ve yazılım bu işi kendisi yapıyorsa AS/RS sayılır. Yarı otomatik hâli [raf çeşitleri yazısında](/yazilar/depo-raf-sistemleri-cesitleri).

**Her kata bir mekik şart mı?**
Hayır. Bazı sistemlerde araç asansörle kat değiştirir. Araç sayısı azalır, ama kat değiştirme süresi saatlik hareketten düşülür.

**Mekik pili biterse ne olur?**
Mekik, işler arasında ana araçta ya da şarj noktasında dolar. Şarj süresini kapasite hesabına ekleyin; vardiya arası olmayan depoda yedek araç planlayın.
