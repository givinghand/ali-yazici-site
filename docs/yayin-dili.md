# Türkçe yayın dili

Bu sitenin dili, teknik ofis ve şantiye deneyimini doğal Türkçeyle aktarmalıdır. Mesleki doğrulukla anlaşılır anlatım birlikte korunur.

- Miktar anlatılırken bağlamı belirtin: projedeki miktar, sözleşme miktarı, gerçekleşen imalat miktarı, hakedişe esas miktar. Proje, çizim sürümü ve dağıtımı anlatılırken “proje” deyin; “pafta” yazmayın. Tek istisna tapudaki “ada, pafta, parsel” terimidir.
- Nakit akışı ve gelecekteki finansman ihtiyacı için “öngörmek”, “öngörü” ifadelerini kullanın. Henüz metrajı olmayan bir ön hesapta “yaklaşık miktar” veya “ön maliyet hesabı” daha açıklayıcı olabilir. Yerleşik teknik kavram olan “maliyet tahmini”ni bağlamından bağımsız yasaklamayın.
- Haftalık iş programı, vardiya ve aylık hakediş gibi gerçek dönemleri koruyun. Dönem adıyla proje miktarını birbirinin yerine kullanmayın.
- “İş sizi yiyor”, “kavga çıkar”, “duvar süsüdür” gibi ifadeler yerine görülen durumu ve sonucunu açıkça anlatın. Mesleki kavramı benzetmeyle tanımlamak yerine önce doğru açıklamayı verin.
- Kesin sonuç bildiren cümleleri kontrol edin. Tek bir belirtiyi tek nedene bağlamayın; sözleşme, proje, ürün ve saha koşulları önemliyse cümlede görünür olsun. Teknik eşikleri veya hesap kabullerini sırf metni akıcı kılmak için değiştirmeyin.

## Açıklayıcı örnekler

Her Türkçe yazıda bir veya iki konuya özgü kısa sahne bulunur. Pazarda alınan üç kasa meyve, ayın beşindeki kira, eksik gelen dolap menteşesi gibi elle tutulur bir olay seçin. Kartta bir veya iki kısa cümle kullanın; sahnenin ardından aynı fikri uzun bir teknik açıklamayla tekrarlamayın. Yazıdaki iyi bir benzetmeyi karta taşıdığınızda paragraftan çıkarın. Her sayfaya aynı benzetmeyi veya aynı kapanış cümlesini eklemeyin.

Örnek: Ayın on beşinde kart uygulamanızda market harcamasının beklediğinizden fazla olduğunu görürseniz kalan alışverişinizi ay sonunu beklemeden ayarlarsınız.

Temsili durumları gerçek bir proje, müşteri olayı veya yazarın yaşadığı bir anı gibi sunmayın. Kullanıcının vermediği birinci tekil şahıs deneyimi üretmeyin. Mevcut sayısal örnekleri, kaynakları ve ölçüm kurallarını koruyun.

## Uygulama

- Yazılarda anlatı, ilgili açıklamanın yanında `<aside class="anlati" aria-label="Kısa örnek"><p>…</p></aside>` olarak bulunur. Her alıntı veya tutanak bu sınıfı almaz.
- Sözlük örnekleri `src/data/anlatilar.ts` içinde terim kimliğiyle, araç/şablon/malzeme örnekleri `src/data/sayfa-anlatilari.ts` içinde tutulur. Sayfalar bunları `Anlati.astro` ile gösterir.
- Anlatılar sarı tonlu, “Gündelik hayattan” etiketli kartlarda; serif yazı ailesi ve belirgin ilk harfle gösterilir. Açık ve koyu temada okunurluğu koruyun. Animasyon veya otomatik hareket eklemeyin.
- Yeni bir Türkçe belge eklendiğinde örneği de yazın ve 6 dile çevirin: yazı çevirisine aynı yerde `anlati` kartı, sözlük ve sayfa notlarına `src/data/anlati-ceviri/<dil>.json` içinde `s:<terim>` ya da `p:<sayfa>` anahtarı. Kart etiketi sayfanın diline göre `global.css` içinden gelir.
