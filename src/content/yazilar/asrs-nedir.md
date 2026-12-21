---
title: "ASRS nedir? Otomatik depo, en basit haliyle"
description: "ASRS (otomatik depolama ve geri alma sistemi) nedir, nasıl çalışır, stacker crane, mekik ve miniload ne demek? Hiç bilmeyenler için en temelden, örneklerle anlatım."
answer: "ASRS (Automated Storage and Retrieval System), ürünü rafa koyma ve raftan alma işini insan ya da forklift yerine makinelerin yaptığı otomatik depodur. Temel parçaları yüksek raf yapısı, koridorda raylı hareket eden stacker crane ya da mekikler, konveyörler ve depo yönetim yazılımıdır. Aynı arsada çok daha fazla palet saklar ve hatasız, sürekli çalışır."
date: 2026-11-13
updated: 2026-12-21
category: Maliyet
tags: [ASRS, otomatik-depo, stacker-crane, depo, temel-bilgi]
---

**ASRS**, İngilizce *Automated Storage and Retrieval System* kelimelerinin kısaltmasıdır. Türkçesi **otomatik depolama ve geri alma sistemi**. En basit haliyle: **ürünü rafa koyan ve raftan alan işi insan ya da forklift yerine makinenin yaptığı depo.**

Bu yazıyı, konuyu hiç bilmeyen birine anlatır gibi yazdım. Sonunda "ASRS nedir, neden pahalıdır, kime lazımdır?" sorularına rahatça cevap verebileceksiniz.

## Önce normal bir depo

Klasik bir depoda raflar vardır, aralarında koridorlar vardır. Forklift operatörü paleti alır, koridora girer, çatalı kaldırır ve paleti rafa koyar. Bir ürün lazım olduğunda yine forklift gidip getirir.

Bu düzende üç sınır vardır:

1. **Yükseklik:** Forklift en fazla 10–12 metreye kadar rahat çalışır.
2. **Koridor genişliği:** Forkliftin dönebilmesi için koridorlar geniş olmalıdır; bu da boşa giden alan demektir.
3. **İnsan:** Gece, hafta sonu, hata, yorgunluk.

## ASRS neyi çözer?

ASRS'de raflar **30–40 metreye** kadar yükselebilir. Koridorlarda forklift yerine raya bağlı, uzun bir makine çalışır. Bu makine yalnızca ileri-geri gider ve yukarı-aşağı kalkar; dönmesi gerekmediği için koridor çok dardır. Bilgisayar hangi paletin nerede olduğunu bilir ve makineye "3. koridor, 47. sütun, 18. kat" der. Makine gider, alır, getirir.

Sonuç: **Aynı arsaya kat kat fazla palet sığar**, depo 7/24 çalışır ve "ürün nerede?" diye aranmaz.

## ASRS'nin parçaları

Bir ASRS'yi bir apartmana benzetebilirsiniz:

- **Raf (çelik yapı):** Apartmanın kendisi. Her göz bir daire, her palet bir kiracı. Bazı ASRS'lerde raf aynı zamanda binanın taşıyıcısıdır; duvar ve çatı doğrudan rafa asılır. Buna **raf taşıyıcılı (rack-supported) depo** denir.
- **Stacker crane (istif vinci):** Apartmanın asansörü, ama hem yukarı-aşağı hem ileri-geri giden bir asansör. Her koridorda genellikle bir tane bulunur. Raya oturur, üstten de bir kılavuz raya tutunur.
- **Konveyörler:** Depo ile dış dünya arasındaki koridorlar. Kamyondan gelen palet konveyörle stacker crane'e kadar taşınır.
- **Yazılım (WMS ve WCS):** Apartmanın yöneticisi. Hangi palet hangi dairede, hangisi önce çıkacak, hepsini o bilir.

## Bir paletin yolculuğu

<figure class="rota"><svg viewBox="0 0 360 236" role="img" aria-label="Bir paletin mal kabulden rafa, raftan sevkiyata izlediği yol"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M150 26h200v52H150zM150 150h200v52H150z"/><path d="M175 26v52M200 26v52M225 26v52M250 26v52M275 26v52M300 26v52M325 26v52M175 150v52M200 150v52M225 150v52M250 150v52M275 150v52M300 150v52M325 150v52"/><path d="M150 114h200" stroke-width="3"/><path d="M8 88h112v16H8zM8 124h112v16H8z"/><path d="M120 84h20v60h-20z"/></g><path class="rin" d="M16 96H130V108H288V64"/><path class="rout" d="M262 64V120H130V132H16"/><path class="rin" d="M283 70l5-8 5 8"/><path class="rout" d="M22 127l-8 5 8 5"/><rect class="rcr" x="196" y="100" width="26" height="28"/><g class="rn"><g><circle cx="24" cy="74" r="10"/><text x="24" y="78">1</text></g><g><circle cx="72" cy="74" r="10"/><text x="72" y="78">2</text></g><g><circle cx="130" cy="70" r="10"/><text x="130" y="74">3</text></g><g><circle cx="209" cy="114" r="10"/><text x="209" y="118">4</text></g><g><circle cx="288" cy="50" r="10"/><text x="288" y="54">5</text></g><g><circle cx="130" cy="160" r="10"/><text x="130" y="164">6</text></g><g><circle cx="24" cy="156" r="10"/><text x="24" y="160">7</text></g></g><g class="rl"><text x="250" y="17">Raf</text><text x="250" y="220">Raf</text><text x="310" y="106">Koridor</text><text x="64" y="55">Giriş</text><text x="64" y="184">Çıkış</text></g></svg><figcaption>Üstten görünüş: mavi çizgi girişi, turuncu çizgi çıkışı gösterir.</figcaption></figure>

1. **Mal kabul:** Palet forkliftle giriş konveyörüne bırakılır, barkodu okunur.
2. **Kontur kontrolü:** Ölçü ve ağırlık denetlenir; taşan ya da ağır palet geri çevrilir.
3. **Giriş istasyonu:** Palet koridor başında makineyi bekler.
4. **Stacker crane:** Yazılımın verdiği adrese aynı anda yatay ve düşey gider.
5. **Raf gözü:** Palet bırakılır, adres stok kaydına işlenir.
6. **Çıkış istasyonu:** Makine boş dönmez; yakındaki bir çıkış paletini alıp koridor başına getirir. Buna **çift çevrim** denir.
7. **Sevkiyat:** Palet çıkış konveyöründen rampaya ulaşır.

## Kaç makine gerekir?

Raf kaç palet saklayacağınızı, çevrim süresi ise saatte kaç palet hareket ettireceğinizi belirler. Örnek: depoya saatte 75 palet giriyor, 75 palet çıkıyor; toplam 150 hareket. Bir makine saatte 25 çift çevrim yapıyorsa 50 palet taşır. Makinenin zamanının %85'ini verimli kullandığını kabul edelim: 150 ÷ (50 × 0,85) = 3,5, yani en az **4 makine**.

Aynı depoda 55.000 palet için 6 koridor gerekiyorsa makine sayısını hareket değil koridor belirler ve 6 olur. Tersi durumda, yani az palet ve çok hareket varsa, hız için koridor eklemek gerekir. Her ek koridorun bütçeye etkisi [6 ve 8 koridor karşılaştırmasında](/yazilar/asrs-depo-maliyetini-ne-belirler#6-ve-8-koridor).

## ASRS türleri

| Tür | Ne taşır? | Kısaca |
|---|---|---|
| **Palet ASRS (stacker crane'li)** | Palet | En yaygın tip. Yüksek raf, dar koridor, her koridorda bir makine. |
| **Miniload** | Kasa, koli, kutu | Küçük parçalar için hafif ve hızlı versiyon. E-ticaret ve yedek parça depolarında sık görülür. |
| **Mekikli (shuttle) sistem** | Palet veya kasa | Her katta raylar üzerinde koşan küçük arabalar (mekikler) ve bunları kat arasında taşıyan asansörler. Çok yüksek hız gerektiğinde tercih edilir. |
| **Soğuk hava ASRS** | Palet | Eksi 25 derecede insan çalıştırmak zor olduğu için otomasyon burada çok mantıklıdır. |

## ASRS kime lazım?

Şu sorulara "evet" diyorsanız ASRS'yi düşünmeye değer:

- Arsa pahalı ya da genişleme alanı yok mu?
- Günde çok sayıda palet giriş-çıkışı mı var?
- Depo 7/24 çalışmak zorunda mı?
- Soğuk hava, ilaç ya da gıda gibi kontrollü ortam gerekiyor mu?
- Hatalı sevkiyatın maliyeti yüksek mi?

Az sayıda paleti ara sıra hareket ettiren bir depo için ASRS genellikle gereksiz bir yatırımdır; klasik raf ve forklift daha ekonomiktir.

## Neden pahalı?

Çünkü bir ASRS aslında **üç işin birleşimidir**: çelik yapı (raf ve çoğu zaman bina), makine (stacker crane, konveyör) ve yazılım. Üstüne yüksek binanın zemin, temel, yangın ve deprem gereksinimleri gelir. Bu kalemleri tek tek [ASRS depo maliyetini ne belirler?](/yazilar/asrs-depo-maliyetini-ne-belirler) yazısında anlattım. Kendi projenizin kaba bütçesini görmek için [ASRS anahtar teslim hesap motorunu](/araclar/asrs-anahtar-teslim) kullanabilirsiniz.

## 6 temel terim

- **Çevrim (cycle):** Makinenin bir paleti alıp yerine koyup geri dönmesi. "Saatte 40 çevrim" kapasiteyi anlatır.
- **Tek derin / çift derin:** Rafta arka arkaya bir palet mi yoksa iki palet mi saklandığı.
- **Ön bölge (pre-zone):** Konveyörlerin, kontrol istasyonlarının ve paletlerin içeri girmeden kontrol edildiği alan.
- **Kontur kontrolü:** Paletin taşıp taşmadığını ölçen ışık kapısı; taşan palet rafa giremez.
- **Erişilebilirlik (availability):** Sistemin çalışması gereken sürenin yüzde kaçında gerçekten çalıştığı.
- **WMS / WCS:** Depo yönetim yazılımı / makineleri yöneten kontrol yazılımı.

## Sık sorulan sorular

**ASRS ile otomatik depo aynı şey mi?**
Evet, günlük kullanımda aynı anlamdadır. "Otomatik depo", "otomatik raf sistemi", "high-bay depo" da sık kullanılan isimlerdir.

**Stacker crane ile forklift arasındaki fark nedir?**
Forklift serbestçe dolaşan, insanın kullandığı bir araçtır. Stacker crane ise koridora sabitlenmiş, raya bağlı ve bilgisayarın yönettiği bir makinedir; çok daha yükseğe ve daha hassas çalışır.

**Hangi standartlara göre yapılır?**
Raf için EN 15512 ve EN 15620, makine için EN 528, performans için FEM 9.851 gibi standartlar kullanılır. Hepsini resmi linkleriyle [ASRS standartları rehberinde](/yazilar/asrs-standartlari-fem-en-rehberi) topladım.

Sıradaki adım olarak [depo raf sistemleri çeşitleri](/yazilar/depo-raf-sistemleri-cesitleri) yazısı, ASRS'nin raf dünyasındaki yerini gösteriyor. Sahadaki deneyimim için [ÜÇGE DRS proje dosyasına](/projeler/ucge-drs) bakabilirsiniz.
