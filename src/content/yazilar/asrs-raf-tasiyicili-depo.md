---
title: "Rafın binayı taşıdığı depo"
seo: "Raf taşıyıcılı (rack-clad) ASRS depo nedir?"
description: "Raf taşıyıcılı depoda çatı ve cephe doğrudan rafa oturur. Deprem hattı, çapraz, kiriş ve ankraj hesabını 3B çizimlerle ve öbür AS/RS tipleriyle kıyaslayarak görün."
answer: "Raf taşıyıcılı (rack-clad) depoda raf hem paletleri hem binayı taşır: çatı makasları ve cephe kaplaması doğrudan raf dikmelerine bağlanır. Ayrı bina çeliği gerekmez, ama raf artık kar, rüzgâr ve deprem yükünü de karşılar. Bu yüzden çelik tonajı, deprem bağlantıları ve ankraj sayısı bütçenin ana girdileri olur."
date: 2026-12-25
updated: 2026-12-29
tags: [AS/RS, raf-taşıyıcılı, çelik-yapı, deprem, depo]
---

Klasik depoda önce bina yapılır, sonra raf kurulur. Raf taşıyıcılı depoda sıra tersine döner: raf yükselir, çatı ve cephe ona asılır. 2 yapı yerine tek yapı vardır. Bu yazı o tek yapının neyi taşıdığını ve ön hesapta nasıl sayıldığını gösteriyor. Raf sistemi bu çözümde bina taşıyıcısının görevini de üstlenir.


<aside class="anlati" aria-label="Bir örnekle düşünelim">
<p>Montaj ekibi rafları kurarken çatı ekibinin de sahaya gelmek üzere olduğunu düşünün. İstif makinesinin içeri alınacağı açıklık önceden kararlaştırılmamışsa çatının erken kapanması işleri hızlandırmak yerine durdurabilir. Montaj sırası, geçici stabilite ve makine erişimi aynı programda ele alındığında her ekip bir sonraki ekibin çalışacağı koşulu da hazırlamış olur.</p>
</aside>

## Raf neyi taşır?

<div data-gorsel="asrs-kabuk-sistem"></div>

Raf dikmesi paletin ağırlığını indirir. Bu tipte aynı dikmeye 3 yük daha gelir:

- **Çatıdan:** makas, kaplama ve kar yükü,
- **Cepheden:** kaplamanın ağırlığı ve rüzgâr,
- **Depremden:** paletlerin, çeliğin ve kabuğun birlikte oluşturduğu yatay kuvvet.

İçerideki palet düzeni [istif makineli depoyla](/yazilar/asrs-palet-istif-makineli) aynıdır. Koridor eni, göz boyu ve kat aralığı aynı kurallarla seçilir. Değişen, çeliğin görevi ve inşaatın sırasıdır.

## Çelik montaj sırası

1. Temel dökülür, ankraj yerleri ölçülür.
2. Raf modülleri kurulur, düşeyliği ve hizası ölçülür.
3. Raylar ve istif makineleri yerleştirilir. Çatı kapandıktan sonra makineyi içeri almak zordur.
4. Cephe kuşakları ve çatı makasları rafa bağlanır.
5. Cephe, ardından çatı kaplanır.

Kaplama bitene kadar raf açıkta durur. Bu sürede rüzgâr yükü tamamlanmış binadakinden farklıdır; geçici bağlantıları statik proje vermelidir. Tamamlanmış yapının hesabı, bütün geçici montaj durumlarını kendiliğinden kapsamaz.

## Deprem hatları

<div data-gorsel="asrs-deprem"></div>

Robot koridorun 2 yanından palet aldığı için N koridorda 2N raf sırası vardır. Kenardaki 2 sıra tek başına durur ve duvar tarafında kendi hattına bağlanır. Ortadaki sıralar sırt sırta çift oluşturur ve her çift bir ortak hat kullanır. Hat sayısı böylece 2 + (N − 1), yani **N + 1** olur.

Her hatta bağlantının kaç kolonda bir yapılacağını statik proje belirler. Her kolonda, 2, 3 ya da 5 kolonda bir olabilir. Aralık açıldıkça bağlantı sayısı ve işçilik azalır. Kolları tek tek tutmakla, 3 kişide bir el ele vermek arasında hem emek hem sağlamlık farkı vardır; bu dengeyi hesap kurar, usta gözü değil.

## Kiriş ve çapraz sayısı

Ön hesapta 2 soru sorulur: deprem kirişi var mı, deprem çaprazı var mı?

- **İkisi de yoksa** yalnız kolonlar birbirine bağlanır, işçilik düşüktür.
- **Varsa** bina yüksekliği 5 m'lik bölümlere ayrılır. Her bölümde **2 çapraz** ve **bir kiriş** sayılır.

30 m yüksekliğinde 30 ÷ 5 = 6 bölüm çıkar: bir modülde 12 çapraz ve 6 kiriş. Bu parçaları yerine getirip bağlamak kolon işine göre çok daha zordur. İşçilikte her parçayı kolonun 3 katı saymak bu yüzden gerçeğe daha yakın sonuç verir.

## Ayak altında ne var?

<div data-gorsel="asrs-ankraj"></div>

Her ayakta **4 ankraj** sayılır. Ankraj deliği, kimyasal dübel, tork kontrolü ve taban plakası altındaki grout ayrı işlerdir; metraj hepsinde ayak sayısından başlar. 2.448 ayaklı bir depoda 9.792 ankraj eder. Tek ayakta küçük görünen iş, 2.448 ile çarpılınca haftalara döner.

## Tasarım kabullerimiz

<div data-gorsel="asrs-kabul-kabuk"></div>

Bu değerler proje verisi yokken kullanılan ön tasarım kabulleridir. Çelik tonajı, ayak sayısı ve deprem aralığı statik projeden alınınca [bütçe aracındaki](/araclar/asrs-anahtar-teslim) kabulün yerine yazılır.

## Öbür tiplerle farkı

<div data-gorsel="asrs-kiyas-kabuk"></div>

<div data-gorsel="asrs-kiyas-tablo"></div>

Karşılaştırmada 2 bütçeyi aynı kapsama getirin. Bina içi rafın yanına ayrı binanın taşıyıcı çeliğini de yazmazsanız raf taşıyıcılı çözüm olduğundan pahalı görünür. Çatı ve cephe kaplaması 2 çözümde de vardır. Aynı kapsam sağlanmadan toplamlar arasındaki fark bir sistemin daha pahalı olduğunu göstermez.

## Ne zaman seçilir?

- Sıfırdan yapılan, yüksek ve yalnız depo olarak kullanılacak binalarda,
- Yükseklik arttıkça: ayrı bina çeliğinin maliyeti büyür, bu çözümün avantajı da büyür,
- Yerleşim uzun süre değişmeyecekse. Raf aynı zamanda bina olduğu için söküp başka düzene geçemezsiniz.

Mevcut binada kullanılamaz. Alçak depoda ise 2 çözümün bütçesini yan yana hesaplamak gerekir.

## Sık sorulan sorular

**Raf taşıyıcılı depo için yapı ruhsatı gerekir mi?**
Evet, raf binanın taşıyıcısı olduğu için yapı olarak değerlendirilir. Başvuru belgelerini projeye başlamadan belediye ve yapı denetimle netleştirin.

**Depremde paletler yerinde kalır mı?**
Bu, tasarımın konusudur. Rafın deprem hesabı EN 16681 ve yerel deprem yönetmeliğine göre yapılır; paletin kiriş üzerinde kayması da ayrıca değerlendirilir. Standartların listesi [AS/RS standartları rehberinde](/yazilar/asrs-standartlari-fem-en-rehberi).

**Hat sayısı gerçekten koridor sayısı artı bir mi?**
Evet. 6 koridorda 12 raf sırası vardır: 2 kenar sıra ve 5 sırt sırta çift. 2 kenar hattı ile 5 ortak hat 7 eder.
