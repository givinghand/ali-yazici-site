---
title: "Bir palet otomatik depoda nasıl yerini bulur?"
seo: "ASRS nedir? Otomatik depo, en basit haliyle"
description: "Otomatik depoda bir paletin girişten raf gözüne yolunu izleyin. WMS, WCS, konveyör ve istif makinesinin görevlerini öğrenin."
answer: "AS/RS (ASRS), otomatik depolama ve geri alma sistemidir: ürünü rafa koyma ve raftan alma işini forklift yerine raylı istif makineleri ya da mekikler yapar. Temel parçaları yüksek raf, istif makinesi, konveyörler ve depo yazılımıdır. Dar koridorla aynı arsaya daha çok palet sığar ve manuel taşıma ihtiyacı azalır; arıza, bakım ve beklemeler ise sistemin kullanılabilirliğini etkiler."
date: 2026-11-13
updated: 2026-12-31
tags: [AS/RS, otomatik-depo, stacker-crane, depo, temel-bilgi]
---

Girişte paletin kimliği okunur. Depo yazılımı uygun adresi seçer. Konveyör paleti teslim noktasına taşır ve istif makinesi onu raf gözüne yerleştirir. Bu yazı, raylı bir sistemde o yolu adım adım izliyor.

Bu düzenin adı **otomatik depolama ve geri alma sistemi (AS/RS)**; İngilizcesi *Automated Storage and Retrieval System*, aramalarda ASRS olarak da geçer.


<aside class="anlati" aria-label="Kısa örnek">
<p>Kütüphanede kitabın rafı kayıtlıysa görevli doğrudan oraya gider; kayıt yoksa bütün salonu dolaşır. Otomatik depo da her paletin adresini bilerek çalışır.</p>
</aside>

## Önce normal bir depo

Klasik bir depoda raflar vardır, aralarında koridorlar vardır. Forklift operatörü paleti alır, koridora girer, çatalı kaldırır ve paleti rafa koyar. Ürün istendiğinde paleti yine forklift getirir. Adresleme ve stok takibinin nasıl yürütüldüğü işletmenin kayıt düzenine bağlıdır.

Bu düzende 3 sınır vardır:

1. **Yükseklik:** Forklift en fazla 10–12 metreye kadar rahat çalışır.
2. **Koridor genişliği:** Forkliftin dönebilmesi için koridorlar geniş olmalıdır; bu da boşa giden alan demektir.
3. **İnsan:** Gece, hafta sonu, hata, yorgunluk.

## AS/RS neyi çözer?

AS/RS'de raflar **30–40 metreye** kadar yükselebilir. Koridorda forklift yerine raya bağlı bir istif makinesi (stacker crane) çalışır. İleri-geri ve yukarı-aşağı hareket eder; dönmesi gerekmediği için koridor dardır. Bilgisayar hangi paletin nerede olduğunu bilir ve makineye "3. koridor, 47. sütun, 18. kat" der. Makine gider, alır, getirir. Böylece fiziksel hareket, kayıtlı bir adres ve görev üzerinden yönetilir.

Aynı arsaya daha fazla palet sığar, manuel taşıma ihtiyacı azalır ve her paletin adresi kayıtlıdır. Arızalar, bakımlar ve beklemeler sistemin kullanılabilirliğini etkiler.

## AS/RS'nin parçaları

- **Raf (çelik yapı):** Paletlerin durduğu gözlerden oluşur. Bazı sistemlerde raf aynı zamanda binanın taşıyıcısıdır; duvar ve çatı doğrudan rafa asılır. Buna **raf taşıyıcılı (rack-supported) depo** denir.
- **İstif makinesi (stacker crane, SRM):** Paleti koridor boyunca ve düşeyde aynı anda taşır. Alttaki raya oturur, üstten kılavuz raya tutunur. Yerleşimlerin çoğunda her koridorda bir tane bulunur.
- **Konveyörler:** Rampadan gelen paleti istif makinesinin teslim noktasına taşır.
- **Yazılım (WMS ve WCS):** WMS stok ve adres bilgisini tutar. WCS taşıma işlerini ekipmanlar arasında koordine eder. Bu bir örnek görev dağılımıdır; gerçek sınır projedeki entegrasyona bağlıdır. Bir kaydın bu yazılımlar arasındaki yolu için [palet izi örneğine](/yazilar/wms-wcs-plc-palet-izi) bakın.

## Bir paletin yolculuğu

<div data-gorsel="palet"></div>

<figure class="rota"><svg viewBox="0 0 360 236" role="img" aria-label="Bir paletin mal kabulden rafa, raftan sevkiyata izlediği yol"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M150 26h200v52H150zM150 150h200v52H150z"/><path d="M175 26v52M200 26v52M225 26v52M250 26v52M275 26v52M300 26v52M325 26v52M175 150v52M200 150v52M225 150v52M250 150v52M275 150v52M300 150v52M325 150v52"/><path d="M150 114h200" stroke-width="3"/><path d="M8 88h112v16H8zM8 124h112v16H8z"/><path d="M120 84h20v60h-20z"/></g><path class="rin" d="M16 96H130V108H288V64"/><path class="rout" d="M262 64V120H130V132H16"/><path class="rin" d="M283 70l5-8 5 8"/><path class="rout" d="M22 127l-8 5 8 5"/><rect class="rcr" x="196" y="100" width="26" height="28"/><g class="rn"><g><circle cx="24" cy="74" r="10"/><text x="24" y="78">1</text></g><g><circle cx="72" cy="74" r="10"/><text x="72" y="78">2</text></g><g><circle cx="130" cy="70" r="10"/><text x="130" y="74">3</text></g><g><circle cx="209" cy="114" r="10"/><text x="209" y="118">4</text></g><g><circle cx="288" cy="50" r="10"/><text x="288" y="54">5</text></g><g><circle cx="130" cy="160" r="10"/><text x="130" y="164">6</text></g><g><circle cx="24" cy="156" r="10"/><text x="24" y="160">7</text></g></g><g class="rl"><text x="250" y="17">Raf</text><text x="250" y="220">Raf</text><text x="310" y="106">Koridor</text><text x="64" y="55">Giriş</text><text x="64" y="184">Çıkış</text></g></svg><figcaption>Üstten görünüş: mavi çizgi girişi, turuncu çizgi çıkışı gösterir.</figcaption></figure>

1. **Mal kabul:** Palet forkliftle giriş konveyörüne bırakılır, barkodu okunur.
2. **Kontur kontrolü:** Ölçü ve ağırlık denetlenir; taşan ya da ağır palet geri çevrilir.
3. **Giriş istasyonu:** Palet koridor başında makineyi bekler.
4. **İstif makinesi:** Yazılımın verdiği adrese aynı anda yatay ve düşey gider.
5. **Raf gözü:** Palet bırakılır, adres stok kaydına işlenir.
6. **Çıkış istasyonu:** Makine boş dönmez; yakındaki bir çıkış paletini alıp koridor başına getirir. Buna **çift çevrim** denir.
7. **Sevkiyat:** Palet çıkış konveyöründen rampaya ulaşır.

## Kaç makine gerekir?

Raf kaç palet saklayacağınızı, çevrim süresi ise saatte kaç palet hareket ettireceğinizi belirler. Örnek: depoya saatte 75 palet giriyor, 75 palet çıkıyor; toplam 150 hareket. Bir makine saatte 25 çift çevrim yapıyorsa 50 palet taşır. Makinenin zamanının %85'ini verimli kullandığını kabul edelim: 150 ÷ (50 × 0,85) = 3,5, yani en az **4 makine**. Depolama kapasitesiyle saatlik hareket kapasitesi bu nedenle ayrı ayrı kontrol edilmelidir.

Aynı depoda 12.000 palet için 4 koridor gerekiyorsa bu yerleşimde 4 koridor için 4 makine gerekir. Sonra yoğun saatteki talebin karşılanıp karşılanmadığı kontrol edilir: 4 × 50 × 0,85 = 170 hareket, 150 hareketlik talebin üzerindedir. Tersi durumda, yani az palet ve çok hareket varsa, hız için koridor eklemek gerekir. Her ek koridorun bütçeye etkisi [4 ve 6 koridor karşılaştırmasında](/yazilar/asrs-depo-maliyetini-ne-belirler#4-ve-6-koridor).

## AS/RS türleri

| Tür | Ne taşır? | Kısaca |
|---|---|---|
| **Palet AS/RS (istif makineli)** | Palet | Yüksek raf, dar koridor; çoğunlukla koridor başına bir makine. |
| **Miniload** | Kasa, koli, kutu | Küçük parçalar için hafif ve hızlı versiyon. E-ticaret ve yedek parça depolarında sık görülür. |
| **Mekikli (shuttle) sistem** | Palet veya kasa | Her katta raylar üzerinde koşan küçük arabalar (mekikler) ve bunları kat arasında taşıyan asansörler. Saatlik hareket sayısı yüksek olduğunda tercih edilir. |
| **Soğuk hava AS/RS** | Palet | −25 °C gibi sıcaklıklarda personelin koridorda çalışma süresini azaltır. |

Bütün tipleri tek tabloda görmek için [akıllı depo sistemleri rehberine](/yazilar/akilli-depo-sistemleri-tipleri), makinenin içi için [istif makinesinin parçalarına](/yazilar/istif-makinesi-parcalari) bakın.

## Hangi depoya uygun?

Şu sorulardan birkaçına "evet" diyorsanız AS/RS'yi klasik depo ile karşılaştırın:

- Arsa pahalı ya da genişleme alanı yok mu?
- Günde çok sayıda palet giriş-çıkışı mı var?
- Depo 7/24 çalışmak zorunda mı?
- Soğuk hava, ilaç ya da gıda gibi kontrollü ortam gerekiyor mu?
- Hatalı sevkiyatın maliyeti yüksek mi?

Az sayıda paleti ara sıra hareket ettiren bir depo için klasik raf ve forklift çoğunlukla daha ekonomiktir. Yatırım kararı kapasite ihtiyacı ve işletme maliyetleriyle birlikte değerlendirilmelidir.

## Bütçeyi ne büyütür?

Bir AS/RS 3 işi birleştirir: çelik yapı (raf ve çoğu zaman bina), makine (istif makinesi, konveyör) ve yazılım. Bunlara yüksek binanın zemin, temel, yangın ve deprem gereksinimleri eklenir. Bu kalemleri tek tek [2 koridorun bütçeye etkisi](/yazilar/asrs-depo-maliyetini-ne-belirler) yazısında anlattım. Kendi projenizin ön bütçesi için [otomatik depo bütçe aracını](/araclar/asrs-anahtar-teslim) kullanabilirsiniz. Bütçesi şaşan projelerde çoğunlukla zemin, temel ve yangın kalemleri unutulmuştur: herkes makinenin fiyatını konuşur, altındaki betonu kimse sormaz.

## 6 temel terim

- **Çevrim (cycle):** Makinenin bir paleti alıp yerine koyup geri dönmesi. "Saatte 40 çevrim" kapasiteyi anlatır.
- **Tek derinlikli / çift derinlikli:** Rafta arka arkaya bir palet mi yoksa 2 palet mi saklandığı.
- **Ön bölge (pre-zone):** Konveyörlerin, kontrol istasyonlarının ve paletlerin içeri girmeden kontrol edildiği alan.
- **Kontur kontrolü:** Paletin taşıp taşmadığını ölçen ışık kapısı; taşan palet rafa giremez.
- **Sistem kullanılabilirliği (availability):** Planlanan çalışma süresinin yüzde kaçında sistemin iş yapabilir durumda olduğu. Ölçüm süresi ve hangi duruşların sayılacağı sözleşmede yazılır; rafta tek tek palete ulaşabilme anlamındaki erişimle karıştırılmamalıdır.
- **WMS / WCS:** Depo yönetim yazılımı / makineleri yöneten kontrol yazılımı.

## Sık sorulan sorular

**AS/RS ile otomatik depo aynı şey mi?**
Günlük kullanımda çoğu zaman evet. AS/RS, AS-RS ve ASRS aynı kısaltmanın yazımlarıdır. "High-bay" ise yalnızca yüksek raflı depoyu anlatır; otomatik olması gerekmez.

**Stacker crane ile forklift arasındaki fark nedir?**
Forklift serbestçe dolaşan, operatörün kullandığı bir araçtır. Stacker crane, yani istif makinesi, koridordaki raya bağlıdır ve kontrol yazılımından gelen görevleri yapar.

**Hangi standartlara göre yapılır?**
Raf için EN 15512 ve EN 15620, makine için EN 528, çevrim süresi hesabı için FEM 9.851 gibi belgeler kullanılır. Hepsini kaynak bağlantılarıyla [AS/RS standartları yazısında](/yazilar/asrs-standartlari-fem-en-rehberi) topladım.

Sıradaki adım olarak [depo raf sistemleri çeşitleri](/yazilar/depo-raf-sistemleri-cesitleri) yazısı, AS/RS'yi diğer raf tipleriyle karşılaştırıyor. Sahadaki deneyimim için [ÜÇGE DRS proje dosyasına](/projeler/ucge-drs) bakabilirsiniz.
