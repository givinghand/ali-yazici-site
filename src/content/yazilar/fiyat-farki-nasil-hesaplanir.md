---
title: "Fiyat farkı nasıl hesaplanır?"
description: "Kamu yapım işlerinde F = An × B × (Pn − 1) formülü: katsayılar, temel ve güncel endeks, negatif fiyat farkı ve en sık yapılan hatalar."
answer: "Kamu yapım işlerinde fiyat farkı F = An × B × (Pn − 1) formülüyle hesaplanır. An fiyat farkına esas hakediş tutarı, B sabit katsayı (0,90), Pn ise ağırlık katsayılarıyla çarpılmış güncel ve temel endeks oranlarının toplamıdır. Endeksler TÜİK'in Yİ-ÜFE alt sektör ve TÜFE serilerinden alınır; Pn 1'in altındaysa fark negatif çıkar ve kesilir."
date: 2026-04-24
updated: 2026-12-22
category: Maliyet
tags: [fiyat-farkı, hakediş, Yİ-ÜFE, TÜFE, kamu-ihale]
---

Enflasyonun yüksek seyrettiği dönemlerde bir yapım sözleşmesinin kârlı mı zararlı mı biteceğini çoğu zaman **fiyat farkı** belirler. Formül kısa, ama her terimi doğru yerden beslenmezse sonuç kolayca yanlış çıkar. Bu yazıda formülü parça parça açıyorum; hesabı denemek isterseniz [fiyat farkı hesaplayıcısı](/araclar/fiyat-farki) TÜFE ve Yİ-ÜFE'yi canlı olarak dolduruyor.

## Formül

**F = An × B × (Pn − 1)**

- **An:** Fiyat farkına esas hakediş tutarı. O ay iş programına göre yapılması gereken işin sözleşme fiyatlarıyla tutarı.
- **B:** Sabit katsayı, **0,90**. Hakedişin %90'ı için fiyat farkı hesaplanır; kalan %10, yüklenici kârı kabul edildiğinden fiyat farkı almaz.
- **Pn:** Fiyat farkı katsayısı. Girdilerin ihale ayından uygulama ayına ne kadar pahalandığını ağırlıklı olarak gösterir.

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

Motorinde endeks değil fiyat kullanılır: AYo ihale tarihindeki, AYn uygulama ayındaki ortalama satış fiyatıdır, ikisi de KDV hariçtir. Daha önce ilan edilen işlerde b3 yakıt, b4 ağaç, b5 diğer malzemedir; motorin terimi yoktur. Katsayıları **idare ihale dokümanında** belirler; toplamları 1'dir ve uygulama sırasında değiştirilemez.

- **"o" (temel) endeks:** İhale tarihinin içinde bulunduğu ayın endeksi.
- **"n" (güncel) endeks:** İdarece onaylı iş programına göre işin yapılması gereken ayın endeksi. Hakedişin düzenlendiği ay değil.
- **İşçilik** için TÜİK'in TÜFE genel endeksi, malzeme ve makine grupları için Yİ-ÜFE endeksleri kullanılır.

Bazı sözleşmelerde ağırlıklı formül yerine **genel endeks** yöntemi öngörülür. O durumda Pn, doğrudan Yİ-ÜFE genel endeksinin güncel/temel oranıdır.

## Bir örnek

İhale Kasım 2025'te yapılmış, Kasım 2026 için iş programına göre 10.000.000 TL'lik iş öngörülmüş olsun. Aynı hakediş iki yöntemle iki ayrı sonuç verir:

| | Genel endeks | Ağırlıklı formül |
|---|---:|---:|
| Kullanılan endeks | Yİ-ÜFE genel | TÜFE ve Yİ-ÜFE alt sektörleri |
| Pn | 1,279969 | 1,344744 |
| Hesap | 10.000.000 × 0,90 × 0,279969 | 10.000.000 × 0,90 × 0,344744 |
| **Fiyat farkı** | **2.519.722,47 TL** | **3.102.698,82 TL** |
| Araçta aç | [genel endeks örneği](/araclar/fiyat-farki/?ornek=genel) | [ağırlıklı örnek](/araclar/fiyat-farki/?ornek=1) |

Ağırlıklı sütunda örnek katsayılar kullanıldı: a = 0,30, b1 = 0,20, b2 = 0,20, b3 (motorin) = 0, b4 = 0,10, b5 = 0,05, b6 = 0,05, c = 0,10. Aradaki 582.976,35 TL, bu ağırlıklarla oluşan sepetin genel endeksten hızlı artmasından gelir; başka katsayılarla sonuç ters dönebilir. Hangi yöntemin geçerli olduğunu hesap değil sözleşme belirler.

Fiyat farkını aylık aylık olarak hesaplayıp kümülatif izlemek, nakit akışı planı için de gereklidir.

## Negatif fiyat farkı

Pn 1'in altına düşerse (endeks gerilerse) fiyat farkı **negatif** olur ve hakedişten kesilir. Bu durumda An'dan avans düşülmez. Pn 1'in üzerindeyken ise o hakedişten mahsup edilen avans önce An'dan çıkarılır. Endekslerin düştüğü dönemler nadir olsa da özellikle demir-çelik gibi oynak kalemlerde ağırlıklı formül negatif sonuç verebilir.

## Sık yapılan hatalar

1. **Hakediş ayının endeksini kullanmak.** Esas olan iş programındaki aydır. Gecikme yüklenicinin kusurundan kaynaklanıyorsa, programdaki ay ile fiilen yapılan ayın endekslerinden **düşük olanı** uygulanır.
2. **Katsayıları "makul" görünen değerlerle değiştirmek.** Katsayılar sözleşmenin parçasıdır; hesap yalnızca dokümandaki değerlerle yapılır.
3. **Yanlış endeks satırını okumak.** Alt sektör endekslerinde satır kodu kayması sık rastlanan bir hatadır. Her ay aynı tablo ve aynı satırdan okunduğunu iki kişi kontrol etmeli.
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
İlanı 28 Mart 2022 ve sonrasında yapılan kamu ihalelerinde. İhale dokümanındaki katsayı tablosunda b3 satırı motorindir; önceki işlerde b3 genel yakıt endeksidir.

**Endeksler nereden alınır?**
TÜİK'in yayımladığı Yİ-ÜFE alt sektör endekslerinden ve TÜFE'den. Sitedeki [fiyat farkı hesaplayıcısı](/araclar/fiyat-farki) bu serileri otomatik olarak getirir.

**Fiyat farkı KDV'ye tabi midir?**
Fiyat farkı hakediş bedelinin bir parçası olarak faturalandığı için genel olarak KDV hesaplanır. Sözleşmenize özel vergi uygulamasını mali müşavirinizle doğrulayın.

## Kısaca

Formülün kendisi basit; asıl iş, doğru katsayıyı, doğru ayı ve doğru endeks satırını her ay tutarlı biçimde kullanmakta. Bu yazı genel bir rehberdir: resmi hesapta sözleşmeniz, ihale dokümanınız ve TÜİK'in yayımladığı tablolar esastır.

## Kaynaklar

- [4734 sayılı Kamu İhale Kanununa göre ihale edilen yapım işlerinde uygulanacak fiyat farkına ilişkin esaslar (Resmî Gazete 31.08.2013, sayı 28751; Bakanlık metni)](https://webdosya.csb.gov.tr/db/yfk/icerikler//8-yap-m--sler-nde-uygulanacak-f-yat-fark-na--l-sk-n-esaslar-29.11.2013-ve-sonrasi-20190924100020.doc): formül ve katsayılar 5. maddede.
- 5202 sayılı Cumhurbaşkanı Kararı (Resmî Gazete 24.02.2022, sayı 31760): motorin terimini ekleyen ve 28.03.2022'den sonra ilan edilen işlere uygulanan değişiklik.
- [TÜİK veri portalı](https://data.tuik.gov.tr): Yİ-ÜFE alt sektör ve TÜFE tabloları.
- [Kamu İhale Kurumu](https://www.kik.gov.tr): güncel mevzuat ve kurul kararları.
