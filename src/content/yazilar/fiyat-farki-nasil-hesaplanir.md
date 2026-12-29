---
title: "Aynı hakedişte 2 yöntem neden farklı sonuç verir?"
seo: "Fiyat farkı nasıl hesaplanır?"
description: "10 milyon TL’lik hakedişte genel ve ağırlıklı endeks sonuçları neden ayrışıyor? Ay, katsayı ve yuvarlama etkisini inceleyin."
answer: "Kamu yapım işlerinde fiyat farkı F = An × B × (Pn − 1) formülüyle hesaplanır. An fiyat farkına esas tutar, B sabit katsayı (0,90), Pn endeks oranıdır. Genel yöntemde Pn tek endeksten, ağırlıklı yöntemde ihale dokümanındaki katsayılarla 8 terimden gelir; 10 milyon TL’lik örnekte 2 sonuç arasında 582.976,35 TL fark vardır. Hangi yöntemin geçerli olduğunu sözleşme ve ihale dokümanı belirler."
date: 2026-04-24
updated: 2026-12-29
tags: [fiyat-farkı, hakediş, Yİ-ÜFE, TÜFE, kamu-ihale]
---

Fiyat farkı 2 yöntemle hesaplanabilir: genel endeksle ya da ağırlıklı formülle. 10 milyon liralık örnekte 2 sonuç arasında **582.976,35 TL** var. Hangi yöntemin geçerli olduğunu sözleşme ve ihale dokümanı belirliyor. Farkın nereden geldiğini anlamak için endeks kodlarını ve ayları karşılaştıralım.

Yanlış aya veya seriye ait endeks seçilirse formül doğru olsa da sonuç yanlış çıkar. [Fiyat farkı aracı](/araclar/fiyat-farki) seçtiğiniz aylara ait endeksleri yükler; kodları ihale dokümanınızla karşılaştırın. Mantığı aslında basit: işi aldığınız gün simit 10 lira, yaptığınız gün 15 lira ise aradaki 5 lirayı kimin ödeyeceğini bu formül söyler.


<aside class="anlati" aria-label="Hayattan bir sahne">
<p>Markette geçen ayki fiyatla bugünkü fiyatı karşılaştırırken aynı ürüne, aynı miktara ve doğru tarihe bakarsınız. Fiyat farkı hesabında da rastgele bir enflasyon oranı seçilmez. Sözleşmede yazan endeks, temel ay ve uygulama ayı aynı iş kalemine bağlandığında sonuç izlenebilir olur.</p>
</aside>

## Formül

**F = An × B × (Pn − 1)**

- **An:** Fiyat farkına esas hakediş tutarı. Onaylı iş programında o ay yapılması gereken işin sözleşme fiyatlarıyla tutarı.
- **B:** Sabit katsayı, **0,90**. Hakedişin %90'ı için fiyat farkı hesaplanır; kalan %10, yüklenici kârı kabul edildiğinden fiyat farkı almaz.
- **Pn:** Fiyat farkı katsayısı. Girdilerin ihale ayından uygulama ayına ne kadar pahalandığını ağırlıklı olarak gösterir.

Pn, formüldeki girdilerin ağırlıklarına göre hesaplanan güncel/temel fiyat oranını gösterir. Pn 1,20 ise seçilen endeks ve katsayılarla bulunan artış %20’dir; ödenecek fiyat farkı ayrıca sözleşmedeki formülle hesaplanır.

## Pn nasıl kurulur?

İlanı 28 Mart 2022 ve sonrasında yapılan ihalelerde formül motorini ayrı bir terim olarak alır:

**Pn = a(İn/İo) + b1(Çn/Ço) + b2(Dn/Do) + b3(AYn/AYo) + b4(Yn/Yo) + b5(Kn/Ko) + b6(Gn/Go) + c(Mn/Mo)**

| Katsayı | Girdi | Kaynak |
|---|---|---|
| a | İşçilik | TÜFE genel |
| b1 | Çimento, beton, tuğla gibi metalik olmayan mineral ürünler | Yİ-ÜFE 23 |
| b2 | Demir ve çelik | Yİ-ÜFE 24 |
| b3 | Motorin | EPDK satış fiyatı, TL/litre |
| b4 | Diğer katı ve sıvı yakıtlar | Yİ-ÜFE 19 |
| b5 | Ağaç ve mantar ürünleri | Yİ-ÜFE 16 |
| b6 | Diğer malzemeler | Yİ-ÜFE genel |
| c | Makine ve ekipman | Yİ-ÜFE 28 |

Motorinde endeks değil fiyat kullanılır: AYo ihale tarihindeki, AYn uygulama ayındaki ortalama satış fiyatıdır, ikisi de KDV hariçtir. Daha önce ilan edilen işlerde motorin terimi bulunmaz ve katsayı sırası farklıdır; ilan tarihinize ve ihale dokümanınıza göre geçerli katsayı tablosunu kontrol edin. Katsayıları **idare ihale dokümanında** belirler; toplamları 1'dir ve uygulama sırasında değiştirilemez.

- **"o" (temel) endeks:** İhale tarihinin içinde bulunduğu ayın endeksi.
- **"n" (güncel) endeks:** İdarece onaylı iş programına göre işin yapılması gereken ayın endeksi. Hakedişin düzenlendiği ay değil.
- **İşçilik** için TÜİK'in TÜFE genel endeksi, malzeme ve makine grupları için Yİ-ÜFE endeksleri kullanılır.

Bazı sözleşmelerde ağırlıklı formül yerine **genel endeks** yöntemi öngörülür. O durumda Pn, doğrudan Yİ-ÜFE genel endeksinin güncel/temel oranıdır.

## Bir örnek

İhale Kasım 2025'te yapılmış, Kasım 2026 için iş programına göre 10.000.000 TL'lik iş öngörülmüş olsun. Aynı hakediş 2 yöntemle 2 ayrı sonuç verir:

| | Genel endeks | Ağırlıklı formül |
|---|---:|---:|
| Kullanılan endeks | Yİ-ÜFE genel | TÜFE ve Yİ-ÜFE alt sektörleri |
| Pn | 1,279969 | 1,344744 |
| Görünen katsayıyla | 10.000.000 × 0,90 × 0,279969 ≈ 2.519.721 TL | 10.000.000 × 0,90 × 0,344744 ≈ 3.102.696 TL |
| **Tam hassasiyetle fiyat farkı** | **2.519.722,47 TL** | **3.102.698,82 TL** |
| Araçta aç | [genel endeks örneği](/araclar/fiyat-farki/#?ornek=genel) | [ağırlıklı örnek](/araclar/fiyat-farki/#?ornek=1) |

| Formülde | Bu örnekte (genel endeks) |
|---|---|
| An, hakediş tutarı | 10.000.000 TL |
| B, sabit katsayı | 0,90 |
| Pn − 1, artış oranı | 1,279969 − 1 = 0,279969 |
| **F = An × B × (Pn − 1)** | **10.000.000 × 0,90 × 0,279969 ≈ 2.519.721 TL** |

Tablodaki Pn 6 haneye yuvarlandığı için elle yapılan çarpma birkaç lira farklı çıkar; araç yuvarlanmamış katsayıyı kullanır. Resmî hesapta kaç hane kullanılacağını ihale dokümanınızdan kontrol edin.

Ağırlıklı sütunda örnek katsayılar kullanıldı: a = 0,30, b1 = 0,20, b2 = 0,20, b3 (motorin) = 0, b4 = 0,10, b5 = 0,05, b6 = 0,05, c = 0,10. Aradaki 582.976,35 TL, bu ağırlıklarla oluşan sepetin genel endeksten hızlı artmasından gelir; başka katsayılarla sonuç ters dönebilir. Geçerli yöntemi sonucun büyüklüğüne bakarak değil, sözleşmeden okuyun. Genel endeks ülkenin ortalama mutfağıdır, ağırlıklı formül sizin mutfağınız. Evde çok et pişiyorsa ete gelen zam ortalamadan önce sizi yakar.

Fiyat farkını her ay ayrı ayrı hesaplayıp birikimli toplamını izleyin; aynı satır nakit akışı planına da girer.

## Negatif fiyat farkı

Pn 1'in altına düşerse (endeks gerilerse) fiyat farkı **negatif** olur ve hakedişten kesilir. Bu durumda An'dan avans düşülmez. Pn 1'in üzerindeyken ise o hakedişten mahsup edilen avans önce An'dan çıkarılır. Endekslerin düştüğü dönemler nadir olsa da özellikle demir-çelik gibi oynak kalemlerde ağırlıklı formül negatif sonuç verebilir.

| Pn | Hesap | Fiyat farkı | Anlamı |
|---|---|---:|---|
| 1,03 | 10.000.000 × 0,90 × 0,03 | **+270.000 TL** | Hakedişe eklenir |
| 0,97 | 10.000.000 × 0,90 × (−0,03) | **−270.000 TL** | Hakedişten kesilir |

Eksi işareti hesap hatası değildir; endeksin ihale ayına göre %3 gerilediğini gösterir. Terazi 2 yöne de tartar; fiyat düştüğünde fark bu kez idareye gider.

## Sık yapılan hatalar

1. **Hakediş ayının endeksini kullanmak.** Esas olan iş programındaki aydır. Gecikme yüklenicinin kusurundan kaynaklanıyorsa, programdaki ay ile fiilen yapılan ayın endekslerinden **düşük olanı** uygulanır.
2. **Örnek katsayıyla hesap yapmak.** Katsayılar sözleşmenin parçasıdır; hesap yalnızca dokümandaki değerlerle yapılır.
3. **Yanlış endeks satırını okumak.** Alt sektör endekslerinde satır kodu kayması sık rastlanan bir hatadır. Her ay aynı tablo ve aynı satırdan okunduğunu 2 kişi kontrol etmeli.
4. **Temel ayı sözleşme ayı sanmak.** Temel ay, ihale (teklif) tarihinin bulunduğu aydır.
5. **Fiyat farkını nakit akışına eklememek.** Yüksek enflasyonda fiyat farkı, hakedişin önemli bir kısmına ulaşabilir; finansman planına girmezse işletme sermayesi beklenmedik şekilde sıkışır.

## Hesap kontrol listesi

- Sözleşmedeki fiyat farkı hükmü ve katsayılar (a, b1–b6, c) dokümandan aynen alındı mı?
- Temel endeks olarak teklif tarihinin bulunduğu ay kullanıldı mı?
- Güncel endeks, iş programına göre işin yapılması gereken ayın endeksi mi?
- Gecikmede yüklenici kusuru varsa düşük olan endeks uygulandı mı?
- An'dan avans ve sözleşme dışı tutarlar ayrıldı mı?
- Endeks satırları her ay aynı tablodan okundu ve ikinci bir kişi kontrol etti mi?

## Sık sorulan sorular

**Fiyat farkı özel sektör sözleşmelerinde de uygulanır mı?**
Ancak sözleşmede yazıyorsa. Özel sektörde formül ve endeksler taraflarca serbestçe belirlenebilir; kamu formülü sık sık örnek alınır ama zorunlu değildir.

**Temel endeks hangi aydır?**
İhale (teklif) tarihinin bulunduğu ayın endeksidir; sözleşmenin imzalandığı ay değildir.

**Motorin terimi hangi işlerde var?**
İlanı 28 Mart 2022 ve sonrasında yapılan kamu ihalelerinde. İhale dokümanındaki katsayı tablosunda b3 satırı motorindir. Önceki işlerde b3’ün hangi endeksi gösterdiğini ilan dönemine ve ihale dokümanına bakarak kontrol edin.

**Endeksler nereden alınır?**
TÜİK'in yayımladığı Yİ-ÜFE alt sektör endekslerinden ve TÜFE'den. Sitedeki [fiyat farkı hesaplayıcısı](/araclar/fiyat-farki) bu serileri otomatik olarak getirir.

**Fiyat farkı KDV'ye tabi midir?**
Fiyat farkı hakediş bedelinin bir parçası olarak faturalandığı için genel olarak KDV hesaplanır. Sözleşmenize özel vergi uygulamasını mali müşavirinizle doğrulayın.

<p class="fine">Genel bilgilendirme amaçlıdır; resmî hesapta sözleşmeniz, ihale dokümanınız ve TÜİK’in yayımladığı tablolar esastır.</p>

## Kaynaklar

- [4734 sayılı Kamu İhale Kanununa göre ihale edilen yapım işlerinde uygulanacak fiyat farkına ilişkin esaslar (Resmî Gazete 31.08.2013, sayı 28751; Bakanlık metni)](https://webdosya.csb.gov.tr/db/yfk/icerikler//8-yap-m--sler-nde-uygulanacak-f-yat-fark-na--l-sk-n-esaslar-29.11.2013-ve-sonrasi-20190924100020.doc): formül ve katsayılar 5. maddede.
- 5202 sayılı Cumhurbaşkanı Kararı (Resmî Gazete 24.02.2022, sayı 31760): motorin terimini ekleyen ve 28.03.2022'den sonra ilan edilen işlere uygulanan değişiklik.
- [Esaslarda yapılan değişiklikler işlenmiş metin (30.10.2023)](https://webdosya.csb.gov.tr/db/corum/icerikler/yap-m_-sler-nde_uygulanacak_f-yat_fark-na_-l-sk-n_esaslar_deg-s-kl-kler_-slenm-s-20231030134645.pdf)
- [Kamu İhale Kurumu duyurusu, 30.07.2025: mevzuat değişikliği](https://ihale.gov.tr/Duyuru/759/kamu_ihale_mevzuatinda_degisiklik_duyurusu.html)
- [TÜİK veri portalı](https://data.tuik.gov.tr): Yİ-ÜFE alt sektör ve TÜFE tabloları.
- [Kamu İhale Kurumu](https://www.kik.gov.tr): güncel mevzuat ve kurul kararları.
