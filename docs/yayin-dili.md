# Türkçe yayın dili

Bu sitenin dili, teknik ofis ve şantiye deneyimini doğal Türkçeyle aktarmalıdır. Mesleki doğrulukla anlaşılır anlatım birlikte korunur.

- Miktar anlatılırken bağlamı belirtin: projedeki miktar, sözleşme miktarı, gerçekleşen imalat miktarı, hakedişe esas miktar. Çizim sürümü ve dağıtımı anlatılırken “pafta” yerinde bir terimdir.
- Nakit akışı ve gelecekteki finansman ihtiyacı için “öngörmek”, “öngörü” ifadelerini kullanın. Henüz metrajı olmayan bir ön hesapta “yaklaşık miktar” veya “ön maliyet hesabı” daha açıklayıcı olabilir. Yerleşik teknik kavram olan “maliyet tahmini”ni bağlamından bağımsız yasaklamayın.
- Haftalık iş programı, vardiya ve aylık hakediş gibi gerçek dönemleri koruyun. Dönem adıyla proje miktarını birbirinin yerine kullanmayın.
- “İş sizi yiyor”, “kavga çıkar”, “duvar süsüdür” gibi ifadeler yerine görülen durumu ve sonucunu açıkça anlatın. Mesleki kavramı benzetmeyle tanımlamak yerine önce doğru açıklamayı verin.
- Kesin sonuç bildiren cümleleri kontrol edin. Tek bir belirtiyi tek nedene bağlamayın; sözleşme, proje, ürün ve saha koşulları önemliyse cümlede görünür olsun. Teknik eşikleri veya hesap kabullerini sırf metni akıcı kılmak için değiştirmeyin.

## Açıklayıcı örnekler

Her Türkçe yazı ve açıklama belgesinde konuya özgü kısa bir anlatı bulunur. Amaç bilgiye ara vermek değil, o bilginin bir kararda nasıl kullanılacağını göstermektir. Anlatı bir durumla başlar, neye bakıldığını açıklar ve alınacak kararın etkisini gösterir. Her sayfaya aynı benzetmeyi veya aynı kapanış cümlesini eklemeyin.

Örnek: Ay sonundaki kredi kartı ekstresi geçmiş harcamayı gösterir. Ay ortasında yapılan kontrol ise artan giderleri ve kalan ödemeleri görüp sonraki günler için yol haritası çizmeyi sağlar. Maliyet kontrolü de gerçekleşeni raporlamanın yanında kalan işi ve nakit ihtiyacını öngörmeye yarar.

Temsili durumları gerçek bir proje, müşteri olayı veya yazarın yaşadığı bir anı gibi sunmayın. Kullanıcının vermediği birinci tekil şahıs deneyimi üretmeyin. Mevcut sayısal örnekleri, kaynakları ve ölçüm kurallarını koruyun.

## Uygulama

- Yazılarda anlatı, ilgili açıklamanın yanında `<aside class="anlati" aria-label="Bir örnekle düşünelim"><p>…</p></aside>` olarak bulunur. Her alıntı veya tutanak bu sınıfı almaz.
- Sözlük örnekleri `src/data/anlatilar.ts` içinde terim kimliğiyle, araç/şablon/malzeme örnekleri `src/data/sayfa-anlatilari.ts` içinde tutulur. Sayfalar bunları `Anlati.astro` ile gösterir.
- Anlatılarda ana metinden farklı serif yazı ailesi, ölçülü italik, belirgin kenar çizgisi ve açık/koyu temaya uyumlu zemin kullanılır. Animasyon veya otomatik hareket eklenmez.
- Yeni bir Türkçe belge eklendiğinde örneği de yazın. Çeviri sayfasına Türkçe anlatı taşımayın; diğer diller için ayrıca editoryal çeviri gerekir.
