---
title: "Fiyat farkı nasıl hesaplanır? Pn, B ve An'ı sade bir dille"
description: "Kamu yapım işlerinde F = An × B × (Pn − 1) formülü: katsayılar, temel ve güncel endeks, negatif fiyat farkı ve en sık yapılan hatalar."
date: 2026-12-17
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

**Pn = a(İn/İo) + b1(Çn/Ço) + b2(Dn/Do) + b3(Yn/Yo) + b4(Kn/Ko) + b5(Gn/Go) + c(Mn/Mo)**

Her terim bir girdi grubunu temsil eder: işçilik, çimento ve beton gibi metalik olmayan mineral ürünler, demir-çelik, yakıt, ağaç ürünleri, diğer malzemeler ve makine-ekipman. Katsayıları **idare ihale dokümanında** belirler; toplamları 1'dir ve uygulama sırasında değiştirilemez.

- **"o" (temel) endeks:** İhale tarihinin içinde bulunduğu ayın endeksi.
- **"n" (güncel) endeks:** İdarece onaylı iş programına göre işin yapılması gereken ayın endeksi. Hakedişin düzenlendiği ay değil.
- **İşçilik** için TÜİK'in TÜFE genel endeksi, malzeme ve makine grupları için Yİ-ÜFE endeksleri kullanılır.

Bazı sözleşmelerde ağırlıklı formül yerine **genel endeks** yöntemi öngörülür. O durumda Pn, doğrudan Yİ-ÜFE genel endeksinin güncel/temel oranıdır.

## Bir örnek

İhale Kasım 2025'te yapılmış, Kasım 2026 için iş programına göre 10.000.000 TL'lik iş öngörülmüş olsun. Genel endeks yönteminde Yİ-ÜFE bu dönemde %28 artmışsa:

- Pn ≈ 1,28
- F = 10.000.000 × 0,90 × (1,28 − 1) ≈ **2.520.000 TL**

Yani yükleniciye hakedişe ek olarak yaklaşık 2,5 milyon TL fiyat farkı ödenir. Aynı hesabı aylık olarak yapıp kümülatif izlemek, nakit akışı planı için de gereklidir.

## Negatif fiyat farkı

Pn 1'in altına düşerse (endeks gerilerse) fiyat farkı **negatif** olur ve hakedişten kesilir. Bu durumda An'dan avans düşülmez. Endekslerin düştüğü dönemler nadir olsa da özellikle demir-çelik gibi oynak kalemlerde ağırlıklı formül negatif sonuç verebilir.

## Sık yapılan hatalar

1. **Hakediş ayının endeksini kullanmak.** Esas olan iş programındaki aydır. Gecikme yüklenicinin kusurundan kaynaklanıyorsa, programdaki ay ile fiilen yapılan ayın endekslerinden **düşük olanı** uygulanır.
2. **Katsayıları "makul" görünen değerlerle değiştirmek.** Katsayılar sözleşmenin parçasıdır; hesap yalnızca dokümandaki değerlerle yapılır.
3. **Yanlış endeks satırını okumak.** Alt sektör endekslerinde satır kodu kayması sık rastlanan bir hatadır. Her ay aynı tablo ve aynı satırdan okunduğunu iki kişi kontrol etmeli.
4. **Temel ayı sözleşme ayı sanmak.** Temel ay, ihale (teklif) tarihinin bulunduğu aydır.
5. **Fiyat farkını nakit akışına eklememek.** Yüksek enflasyonda fiyat farkı, hakedişin önemli bir kısmına ulaşabilir; finansman planına girmezse işletme sermayesi beklenmedik şekilde sıkışır.

## Kısaca

Formülün kendisi basit; asıl iş, doğru katsayıyı, doğru ayı ve doğru endeks satırını her ay tutarlı biçimde kullanmakta. Bu yazı genel bir rehberdir: resmi hesapta sözleşmeniz, ihale dokümanınız ve TÜİK'in yayımladığı tablolar esastır.
