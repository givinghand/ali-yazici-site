---
title: "Şantiye envanter takibi nasıl kurulur?"
seo: "Şantiye envanter takibi: çelik ve AS/RS malzemesi"
description: "Üretilecek, sahaya gelen ve taşerona teslim edilen miktarı aynı kod listesinde izleyin. Kontrol noktaları, sözleşme maddeleri ve sevkiyat hesabı."
answer: "Her ürün kodu için 3 miktar izlenir: üretilecek toplam, sahaya gelen ve çelik montaj ekibine teslim edilen. Aradaki farklar malzemenin fabrikada, depoda ya da taşeronda olduğunu gösterir. Taşeronun envanter sorumlusu her gün ana yükleniciye rapor verir, haftalık ortak sayım kaydı doğrular. Yeni sevkiyatın tarihi, sahadaki malzemenin kaç gün yeteceğinden hesaplanır."
date: 2026-12-24
updated: 2026-12-29
tags: [envanter, malzeme-takibi, sevkiyat, taşeron, çelik-montaj, otomatik-depo]
---

Sahada 11.400 kiriş var, ekip yine de duruyor. Çünkü beklediği parça kiriş değil, deprem çaprazı.

Çelik işlerinde ürün çeşidi çoktur: 15 çeşit cıvata, somun, kiriş, ayak, deprem kolonu, çapraz, sigma profil. Toplam tonaja bakarak hangisinin biteceğini göremezsiniz. Aşağıdaki düzen her ürünü kod bazında, fabrikadan montajın bittiği yere kadar izler. Örnekteki kodlar ve sayılar temsilîdir. Mutfakta 5 kilo un, 30 yumurta olması kek yapabileceğiniz anlamına gelmez; kabartma tozu yoksa fırını yakmanın faydası yok.


<aside class="anlati" aria-label="Bir örnekle düşünelim">
<p>Bir matkap depodan çıkmış, fakat hangi ekibe verildiği kaydedilmemiş olsun. Yeni ekip aynı aleti isteyince sahada bulunmasına rağmen tekrar satın alma gündeme gelebilir. Zimmet, iade ve bakım kaydı birlikte tutulduğunda satın alma kararı tahmine değil mevcut envantere dayanır.</p>
</aside>

## 3 miktar, 3 fark

Her ürün kodu için 3 miktar tutulur:

1. **Üretilecek toplam:** Onaylı projeye göre o üründen kaç adet gerekiyor?
2. **Sahaya gelen:** Bugüne kadar kaçı geldi, sayıldı ve sağlam kabul edildi?
3. **Taşerona teslim edilen:** Gelenlerin kaçı imza karşılığı çelik montaj ekibine verildi? İadeler düşülür.

Bunların yanına ilerleme raporundan dördüncü bir sayı gelir: **çelik montajı yapılan miktar.** Aralarındaki farklar malzemenin yerini söyler.

![4 miktar, aralarındaki 3 kontrol ve malzemenin bulunduğu yer](/yazilar/saha/envanter-akisi-tr.svg)

| Fark | Neyi gösterir? | Kime sorulur? |
|---|---|---|
| Toplam − gelen | Fabrikada ya da yolda olan | Üretici |
| Gelen − teslim edilen | Ana yüklenicinin deposunda olması gereken | Depo sorumlusu |
| Teslim edilen − montajı yapılan | Taşeronun elinde olması gereken | Taşeronun envanter sorumlusu |

## Örnek: 310 modüllük raf

Bir AS/RS deposunda 310 raf modülü kurulacak. Bugüne kadar 120 modülün çelik montajı bitti. Cıvata ve somunda %3 yedek var.

| Kod | Ürün | Toplam | Gelen | Teslim | Montajı yapılan |
|---|---|---:|---:|---:|---:|
| AY-01 | Ayak | 1.240 | 880 | 640 | 480 |
| KR-27 | Palet kirişi | 18.600 | 11.400 | 8.700 | 7.200 |
| DK-01 | Deprem kolonu | 310 | 200 | 160 | 120 |
| DC-01 | Deprem çaprazı | 1.550 | 780 | 690 | 600 |
| SG-20 | Sigma profil | 2.480 | 1.520 | 1.200 | 960 |
| CV-16 | Cıvata M16 | 95.790 | 66.000 | 45.000 | 36.000 |
| SM-16 | Somun M16 | 95.790 | 60.000 | 45.000 | 36.000 |

Aynı tablonun farkları malzemenin nerede olduğunu verir:

| Kod | Fabrikada ya da yolda | Depoda | Taşeronda |
|---|---:|---:|---:|
| AY-01 | 360 | 240 | 160 |
| KR-27 | 7.200 | 2.700 | 1.500 |
| DK-01 | 110 | 40 | 40 |
| DC-01 | 770 | 90 | 90 |
| SG-20 | 960 | 320 | 240 |
| CV-16 | 29.790 | 21.000 | 9.000 |
| SM-16 | 35.790 | 15.000 | 9.000 |

Bu sayılar kayıttan çıkar. Depoda gerçekten 2.700 kiriş olup olmadığını yalnızca sayım gösterir. Buzdolabı listesinde süt yazıyor olabilir. Sütün olup olmadığını kapağı açınca öğrenirsiniz.

## Ürün kod listesi

Takip, herkesin aynı koda bakmasıyla başlar. Üretici, depo ve taşeron aynı ürüne farklı ad verirse 3 liste hiçbir zaman tutmaz.

- **Her farklı ürüne ayrı kod verin.** Boyu, kalınlığı, delik düzeni ya da kaplaması değişen parça ayrı üründür. M16×40 ile M16×50 cıvata aynı satıra yazılmaz.
- **Modül başına adedi yazın.** Toplam miktar buradan hesaplanır: modül sayısı × modül başına adet, bağlantı elemanlarında ayrıca yedek.
- **Revizyonu ayrı sütunda tutun.** Proje değişince toplam da değişir. Eski revizyona göre üretilmiş parçalar ayrı gösterilir.
- **Sayım birimini sabitleyin.** Cıvata koliyle gelir, adetle kullanılır. Listede tek birim olur, koli içi adet yanında yazar.

| Grup | Örnek ürünler | Nasıl izlenir? |
|---|---|---|
| Ana taşıyıcı | Ayak, deprem kolonu | Adet, modül ve revizyon |
| Yatay ve çapraz | Palet kirişi, deprem çaprazı, deprem kirişi | Adet, boy ve bağlantı tipi |
| Tamamlayıcı | Sigma profil, ray, bağlantı levhası | Adet ve boy |
| Bağlantı elemanı | Cıvata, somun, pul, ankraj | Koli ve adet, sınıf, boy ve parti no |

Yapısal cıvatada cıvata, somun ve pul birlikte çalışır. Farklı sistemlerin parçalarını karıştırmayın, koli etiketini son parça kullanılana kadar saklayın.

## 3 kontrol noktası

Miktar bir aşamadan diğerine yalnızca belgeyle geçer. Belge yoksa sayı değişmez.

| Geçiş | Belge | Kontrol | Kim imzalar? |
|---|---|---|---|
| Fabrikadan sahaya | Paketleme listesi, irsaliye | Koli kamyon inerken, parça aynı gün sayılır | Depo sorumlusu ve taşeronun envanter sorumlusu |
| Depodan taşerona | Modül bazında talep, teslim fişi | Talep, sıradaki modüllerin ihtiyacını aşıyor mu? | Depo sorumlusu ve teslim alan |
| Taşerondan yapıya | Günlük ilerleme, haftalık sayım | Teslim − montajı yapılan, elde sayılanla tutuyor mu? | 2 tarafın sorumlusu |

İrsaliyedeki miktar ile kabul edilen miktar ayrı sütunlara yazılır. Hasarlı ve yanlış kodlu parça gelen miktara eklenmez, ayrı listede kapanana kadar izlenir. Ayrıntısı [eksik parça ve raf modülü](/yazilar/eksik-parca-ve-raf-modulu) yazısında.

Aşağıdaki durumlardan biri görünürse kayıt aynı gün düzeltilir:

| Kayıtta görünen | Olası neden | Yapılacak |
|---|---|---|
| Gelen, toplamdan fazla | Fazla sevk ya da eski revizyon | Son revizyonla karşılaştırın, sevkiyatı durdurun |
| Teslim, gelenden fazla | Fişi olmayan kabul ya da yanlış kod | İrsaliyeleri kod kod kontrol edin |
| Montajı yapılan, teslimden fazla | Fişsiz malzeme ya da şişmiş ilerleme | Sahada modülleri sayın |
| Taşeronda 2 haftalık işten fazlası | Gereğinden fazla talep | Yeni teslimi bekletin, fazlasını depoya alın |

## Üretim tarafının takibi

Üretici “üretim %70” dediğinde bu bilgiyle sevkiyat planlanamaz. Her hafta kod bazında 4 sayı isteyin:

1. Kesimi ve deliği biten
2. Kaynağı biten
3. Boyası ya da galvanizi biten
4. Paketlenmiş, etiketlenmiş ve sevke hazır

Planda yalnızca 4. sayıyı kullanın. Kaplamadan dönmemiş parça gelecek hafta sahada olmayabilir. Kritik ürünlerde fabrikaya gidip hazır paketleri sayın ve paket etiketlerini listeyle karşılaştırın.

Sevkiyatı tonaja göre değil **modül sırasına göre** isteyin. Üreticinin işine tek çeşit ürünle dolu bir kamyon gelir, sahanın işine ise bir bölgeyi tamamlayan karışık yük. Paketleme listesinde her kolinin modül ya da bölge kodu yazmalıdır. Kargocu kutuları boyuna göre dizer, siz odasına göre açmak istersiniz; kimin rahat edeceğini sipariş verirken siz söylersiniz.

## Envanter sorumlusu şartı

Taşeron, sözleşmeyle bir envanter sorumlusu görevlendirmeyi kabul etmelidir. Ustabaşının yan işi olursa kayıt ilk yoğun haftada durur. Bu kişi malzemeyi teslim alır, sayar ve her gün doğrudan ana yükleniciye rapor verir.

**Her gün:**

- Gelen kamyonları depo sorumlusuyla birlikte sayar, irsaliyeyi ve sayımı dosyaya koyar.
- Teslim fişlerini imzalar, malzemeyi modül bölgesine göre istifletir.
- Hangi modülde hangi malzemenin kullanıldığını ustabaşından alıp işler.
- Mesai bitmeden günlük envanter raporunu gönderir: gelen, teslim alınan, kullanılan, hasarlı, eksik.

**Her hafta:** Ortak sayıma katılır ve önümüzdeki 2 haftanın malzeme talebini hazırlar.

Bu kişi taşeronun çalışanıdır, bu yüzden tek kontrol o olamaz. Depo kaydını ana yüklenici kendisi tutar, 2 kayıt her hafta karşılaştırılır. Ücret, izin ve çalışma talimatı da taşeronda kalır. Ana yüklenici rapor ister, personeli yönetmez; bu sınırı sözleşmede hukuk birimiyle birlikte yazın. Kasayı da tutan, kasayı da sayan aynı kişi olmasın; bu, kimseye güvenmemek değil, 2 tarafı da şüpheden korumaktır.

## Sözleşme maddeleri

Süre ve oranlar (…) işe göre doldurulur, metin imzadan önce hukuk incelemesinden geçer.

> **Envanter sorumlusu:** Alt yüklenici, ilk malzeme tesliminden iş bitimine kadar sahada tam zamanlı en az bir envanter sorumlusu bulundurur. Sorumlu, günlük envanter raporunu her iş günü saat …’e kadar doğrudan Firmaya iletir. Değiştirilmesi Firmaya … gün önceden yazılı bildirilir, yerine gelen kişi görevi sayımla devralır.

> **Teslim ve sorumluluk:** Malzeme, imzalı teslim fişiyle alt yükleniciye geçer. Fişin imzalanmasından montajın kabulüne kadar kayıp ve hasardan alt yüklenici sorumludur. Teslimde görülen eksik ve hasar aynı gün yazılı bildirilir.

> **Sayım:** Taraflar her hafta birlikte sayım yapar ve tutanağı imzalar. Sayıma katılmayan taraf, … iş günü içinde itiraz etmezse sonucu kabul etmiş sayılır.

> **Fire ve kayıp:** Ana elemanlarda kayıp payı yoktur. Bağlantı elemanlarında pay, teslim edilen miktarın %…’idir. Payı aşan ve nedeni belgelenmeyen eksikler, ekteki birim bedellerle alt yüklenicinin hesabına yazılır.

> **İade:** Artan malzeme iş bitiminde koduna göre ayrılmış, sayılmış ve etiketlenmiş olarak depoya teslim edilir. Kesin hesap, iade tutanağı imzalanmadan kapatılmaz.

İade maddesinin kanuni dayanağı da var: malzemeyi iş sahibi sağladıysa yüklenici onu özenle kullanmak, hesabını vermek ve artanı geri vermekle yükümlüdür (TBK m.472). Sözleşme bunun nasıl ve ne zaman yapılacağını belirler. Diğer maddeler [taşeron yönetimi](/yazilar/santiye-taseron-yonetim-proseduru) yazısında.

## Excel düzeni

Başlangıç için 6 sayfalık bir Excel dosyası yeter. Her hareket bir satırdır, eski satırlar silinmez.

| Sayfa | Sütunlar | Kim doldurur? |
|---|---|---|
| Kod listesi | Kod, tanım, revizyon, modül başına adet, toplam | Teknik ofis |
| Üretim | Hafta, kod, kesim, kaynak, kaplama, sevke hazır | Üretici |
| İrsaliye | Tarih, irsaliye no, kod, irsaliye adedi, sayılan, hasarlı, yanlış kodlu, kabul edilen | Depo sorumlusu |
| Teslim | Tarih, fiş no, kod, modül, verilen, iade, teslim alan | Depo sorumlusu |
| Sayım | Tarih, kod, yer, sayılan, kayıttaki, fark, neden | 2 taraf |
| Özet | Kod bazında bütün miktarlar ve farklar | Formül, elle yazılmaz |

Özet sayfasındaki formüller basittir. Kod A sütununda olsun:

| Sütun | Formül |
|---|---|
| C, gelen | `=ETOPLA(İrsaliye!C:C;A2;İrsaliye!H:H)` |
| D, teslim | `=ETOPLA(Teslim!C:C;A2;Teslim!E:E)-ETOPLA(Teslim!C:C;A2;Teslim!F:F)` |
| Depoda olması gereken | `=C2-D2` |

Toplam B, montajı yapılan miktar E sütununda durur. E, günlük ilerleme raporundaki modül sayısının modül başına adetle çarpımıdır. İrsaliye ve teslim fişlerini numarasıyla tarayıp aynı klasöre koyun; böylece her sayının arkasındaki belge bulunur.

## Haftalık sayım

Her hafta her şeyi saymak gerekmez. Montajı durdurabilecek ürünleri her hafta, kalanları ayda bir sayın. Hesap 2 örnekte şöyle işler:

| Taşerondaki malzeme | KR-27 kiriş | CV-16 cıvata |
|---|---:|---:|
| Teslim edilen | 8.700 | 45.000 |
| Montajı yapılan | 7.200 | 36.000 |
| Tutanaklı hasarlı | 10 | 0 |
| Elde olması gereken | 1.490 | 9.000 |
| Sayılan | 1.478 | 8.100 |
| **Eksik** | **12** | **900** |

900 cıvata teslim edilenin %2’sidir. Sözleşmedeki pay %2 ise eksik bu sınırın içinde kalır. Kirişte pay olmadığından 12 adedin yeri aynı hafta bulunur: başka bölgeye mi gitti, fişi mi eksik, kesilip başka yerde mi kullanıldı?

## İşi durduran ürün

Sahadaki malzemenin kaç modüle yettiğini bulmak için montajı yapılmamış miktarı modül başına adede bölün. Depodaki ve taşerondaki malzeme birlikte sayılır.

| Kod | Sahada, montajı yapılmamış | Modül başına | Yettiği modül |
|---|---:|---:|---:|
| AY-01 | 400 | 4 | 100 |
| KR-27 | 4.200 | 60 | 70 |
| DK-01 | 80 | 1 | 80 |
| DC-01 | 180 | 5 | **36** |
| SG-20 | 560 | 8 | 70 |
| CV-16 | 30.000 | 300 | 100 |
| SM-16 | 24.000 | 300 | 80 |

<div data-gorsel="envanter"></div>

Sahada 100 modüllük ayak ve cıvata var, ama yalnızca **36 modül** tamamlanabilir. Sınırı en az bulunan ürün koyar. Haftalık toplantıda tonaj yerine bu sayıyı konuşun. 10 kişilik sofrada 10 tabak, 10 bardak ve 4 çatal varsa o sofrada 4 kişi yemek yer.

## Sevkiyat çağrısı

Ekip günde 4 modülün çelik montajını yapıyor. Yettiği modül sayısını 4’e bölünce malzemenin kaç iş günü dayanacağı çıkar. Bunu üretim hazırlığı ve nakliye dahil temin süresiyle, artı 2 günlük payla karşılaştırın:

| Kod | Yettiği gün | Temin + pay | Kalan süre | Karar |
|---|---:|---:|---:|---|
| DC-01 | 9 | 10 + 2 | −3 | Geç kalındı, bugün çağırın |
| KR-27 | 17,5 | 12 + 2 | 3,5 | Bu hafta çağırın |
| DK-01 | 20 | 14 + 2 | 4 | Bu hafta çağırın |
| SG-20 | 17,5 | 10 + 2 | 5,5 | Gelecek haftanın listesine alın |
| AY-01 | 25 | 14 + 2 | 9 | İzleyin |
| SM-16 | 20 | 5 + 2 | 13 | İzleyin |
| CV-16 | 25 | 5 + 2 | 18 | İzleyin |

Çaprazda malzeme 9 gün yetiyor, yenisi 10 günde geliyor. Bugün çağrılsa bile ekip bir gün bekler. Bir günlük iş 20 çaprazdır; bu kadarlık küçük bir partiyi öne almak, vinci ve ekibi bekletmekten çoğu zaman ucuzdur. Beklemenin tutarını [vinç beklemesi ve ekip](/yazilar/vinc-beklemesi-ve-ekip) yazısındaki gibi hesaplayabilirsiniz. Sipariş eşiğini, kalan stok ve tedarik süresini birlikte izleyerek belirleyin.

Günlük hızı son 2 haftanın gerçekleşen ortalamasından alın. Hız artarsa bütün tarihler öne gelir.

## Genel çelik imalatı

Fabrika, hangar ya da köprü gibi işlerde aynı 3 miktar geçerlidir, takip birimi değişir. Raf ürünleri birbirinin aynısıdır; çelik yapıda ise parçaların çoğu tektir ve kendi montaj numarasıyla izlenir.

| Konu | AS/RS rafı | Genel çelik imalatı |
|---|---|---|
| Takip birimi | Ürün kodu ve adet | Montaj numarası (parça markası) |
| Eksik parça | Aynı koddan başka parça kullanılabilir | Yerine başka parça konmaz, o parça beklenir |
| Toplamın kaynağı | Modül başına adet × modül | İmalat projesindeki parça listesi |
| İlerleme ölçüsü | Tamamlanan modül | Tamamlanan aks, yanında tonaj |
| Ek belge | Kaplama ve parti kaydı | Malzeme sertifikası, kaynak ve boya kontrolü |

420 parçalık bir çelik yapıda sahaya 260 parça gelmiş olsun:

| Bölge | Gereken | Gelen | Teslim | Durum |
|---|---:|---:|---:|---|
| Aks 1–3 | 96 | 96 | 96 | Malzemesi tam |
| Aks 3–5 | 88 | 81 | 60 | 7 parça eksik |
| Aks 5–7 | 110 | 68 | 0 | Bekliyor |
| Aks 7–9 | 126 | 15 | 0 | Erken gelen parçalar |
| **Toplam** | **420** | **260** | **156** | **%62 geldi** |

Parçaların %62’si sahada, ama malzemesi tam olan tek bölge Aks 1–3. Aks 7–9’un 15 parçası yer kaplarken Aks 3–5 7 parça bekliyor. Fabrikadan istenecek ilk şey bu 7 parçanın numarasıyla sevk tarihidir.

## Başlangıç kontrolü

İlk kamyon gelmeden önce:

<div data-gorsel="kontrol-ac"></div>

- Kod listesi son revizyonla eşleşiyor, üretici ve taşeron aynı listeyi kullanıyor.
- Her kodun toplamı ve modül başına adedi yazılı.
- Envanter sorumlusunun adı, görevi ve rapor saati sözleşmede var.
- Kayıp payı, birim bedeller ve iade usulü sözleşme ekinde.
- Paketleme listesinde modül ya da bölge kodu yazıyor.
- İstif alanı bölgelere ayrıldı, cıvata için kapalı ve kilitli yer hazır.
- Teslim fişi numaralı ve 2 imzalı.
- Haftalık sayımın günü ve katılacak kişiler belli.
- Her ürünün temin süresi üreticiden yazılı alındı.

<div data-gorsel="kontrol-kapa"></div>

Sevkiyat tarihlerini [3 haftalık plana](/sablonlar/uc-haftalik-detay-plan-sablonu) işlerseniz malzemesi hazır olmayan iş plana girmez.

## Sık sorulan sorular

**Envanter sorumlusunun ücretini kim öder?**
Taşeron öder ve teklifine baştan ekler. Şart sonradan getirilirse ek bedel talebi doğar, bu yüzden teklif isterken yazılmalıdır.

**Barkod ya da QR kod gerekli mi?**
Şart değil. Kod listesi ve teslim fişi oturduktan sonra etiket okutmak hız kazandırır. Kayıt düzeni yoksa yanlış bilgi yalnızca daha hızlı girilir.

**Küçük bir işte de 3 miktar ayrı mı tutulmalı?**
Evet, ama kod sayısı azalır. 20 kodluk bir işte aynı dosyayı haftada bir güncellemek çoğu zaman yeterlidir.

**Taşeronun deposu ayrı mı olmalı?**
Mümkünse evet. Teslim edilen malzeme ana yüklenicinin istifinde kalırsa sayımda kimin elinde olduğu ayrılamaz.
