---
title: "Yeni pafta geldiğinde eski kopyalar nasıl toplanır?"
seo: "Doküman kontrolü ve revizyon yönetimi"
description: "Bir paftanın 3 kopyasını geri çekme örneğiyle RFI yanıtlarını, revizyonları ve dağıtım listesini takip edin."
answer: "Yeni revizyon yayımlandığında 2 iş birlikte yapılır: yeni pafta dağıtım listesindekilere teslim edilir, eski kopyalar tek tek geri alınıp geçersiz olarak işaretlenir. Kayıt listesinde yanıt tarihi, dağıtım ve geri çekme ayrı sütunlarda izlenir. Numaralandırma düzeni, revizyon ve durum kodları proje başında yazılır."
date: 2026-09-04
updated: 2026-12-29
tags: [doküman-kontrol, revizyon, RFI, teknik-ofis, kalite]
---

A revizyonunun 3 kopyasını sahaya dağıttınız. İkisi geri geldi, üçüncüsü kalıp ekibinde. B revizyonu onaylanmış olsa da eski çizim hâlâ kullanılabilir. Kayıtta yanıt tarihini, dağıtımı ve geri çekmeyi ayrı izleyin.

Geçerliliğini yitirmiş bir paftayla çalışan ekip eski detayı uygularsa imalatı söküp yeniden yapmak gerekebilir. Aynı risk tabletteki eski dosyada da vardır. Taşındığınız evin eski adresini kapıdan sökmezseniz postacı oraya gitmeye devam eder. Suç postacıda değildir.


<aside class="anlati" aria-label="Bir örnekle düşünelim">
<p>Teknik ofiste yeni pafta yayımlanmış, sahada ise bir önceki çıktı kullanılıyor olsun. İki ekip de kendi elindeki belgeye göre doğru çalıştığını düşünürken aynı duvar farklı ölçülerle tarif edilir. Revizyonun dağıtımı, eski kopyaların geri çekilmesi ve teslim kaydı birlikte yürütüldüğünde doğru dosya yalnız sistemde bulunmaz, uygulayan kişinin eline de ulaşır.</p>
</aside>

## 1. Numaralandırma düzeni

Her dokümanın numarası; proje, disiplin, doküman tipi, bölge ve sıra numarasını içermeli. Örneğin *PRJ-STR-DWG-B1-0102*. Numaralandırma, proje başında yazılı bir prosedürle belirlenmeli ve tüm tasarımcılar ile taşeronlar aynı düzeni kullanmalı. Dosya adı “son_son_gerçek_son” diye biten bir klasörü herkes görmüştür. Numara düzeni o klasörün panzehiridir.

## 2. Revizyon ve durum kodları

Revizyon numarası (A, B, C ya da 00, 01, 02) ile dokümanın **durumu** ayrı şeylerdir. "Bilgi için", "onay için", "uygulamaya esas" gibi durum kodları açık olmalı. Sahaya yalnızca *uygulamaya esas* paftalar gitmeli. Daha yeni tarihli bir dosya, uygulama için onaylanmış olmayabilir; iki bilgi ayrı kontrol edilmelidir.

## 3. Doküman kayıt listesi

Teknik ofis, tüm dokümanların güncel revizyonunu, durumunu ve tarihini gösteren bir **kayıt listesi** tutar. "En son hangi revizyon?" sorusunun cevabı buradan okunur. Metraj, hakediş ve satın alma, bu listeye referansla yapılmalıdır; metraj tarafını [metraj yazısında](/yazilar/metraj-cikarirken-dogruluk) anlattım.

## 4. Dağıtım ve geri çekme

Yeni revizyon yayımlandığında 2 şey aynı anda yapılır: yeni pafta dağıtım listesindeki herkese iletilir, **eski paftalar geri çekilir**. Basılı paftalarda eskiler "iptal" damgasıyla işaretlenmeli ya da toplanmalı. Dağıtım, alındı kaydıyla tutulmalı.

## 5. Değişikliği gösterin

Revizyon bulutları ve revizyon tablosundaki kısa açıklama, değişikliğin ne olduğunu ilk bakışta göstermeli. "Genel revizyon" yazmak yerine değişen detayı ve aksı belirtin.

## 6. RFI ve teknik sorgular

Sahadan gelen sorular (RFI) numaralı, tarihli ve cevap süresi belirli şekilde kaydedilmeli. Cevap bir proje değişikliği gerektiriyorsa, revizyon sürecine bağlanmalı. Yanıtsız kalan RFI'ların listesi, haftalık toplantının sabit gündem maddesi olmalıdır. “Usta sana sorduk ya” cümlesinin belgesi yoktur; numaralı bir RFI’ın vardır.

### A'dan B'ye bir pafta

Merdiven donatısı paftası *PRJ-STR-DWG-B1-0102* üzerinden bütün zinciri izleyelim:

| Tarih | Olay | Kayıt |
|---|---|---|
| 20 Ağustos | A revizyonu imalata uygun olarak dağıtılır | Sahaya 2, demir taşeronuna 1 kopya |
| 1 Eylül | Demir ekibi bindirme boyunu sorar | RFI-001, cevap için 8 Eylül istenir |
| 6 Eylül | Statik proje cevap verir, cevap paftayı değiştirir | RFI-001: 2 gün erken cevaplandı |
| 6 Eylül | B revizyonu yayımlanır | İlgili RFI: RFI-001, durum "imalata uygun" |
| 6 Eylül | A revizyonunun **3 kopyası da geri alınır** | A satırı "geçersiz", geri çekme notu işlendi |
| 7 Eylül | Ekip, B revizyonunu teslim alıp dağıtım listesini imzalar | RFI-001 takip kaydı **kapandı** |

Zincirin sonunda kayıt listesinde 2 ayrı bilgi durur:

| Revizyon | Doküman durumu | Dağıtım durumu |
|---|---|---|
| A | **GEÇERSİZ**, yerine B geçti | 3 kopyanın 3’ü geri alındı |
| B | İmalata uygun | 7 Eylül’de teslim alındı, liste imzalı |

Bu örnekte dağıtım tamamlanana kadar takip kaydı açık tutuluyor: A'nın 3 kopyasından biri sahada kaldıysa kayıt kapanmaz. Sözleşmenizde RFI yanıtla kapanıyorsa "Yanıtlandı" ve "Sahada uygulandı" için 2 ayrı durum sütunu kullanın. Şablondaki 2 sayfa bu bağı kurar: RFI listesindeki numara, doküman listesinde "İlgili RFI" sütununa yazılır.

## 7. Dijital ortak veri ortamı

Bulut tabanlı bir ortak veri ortamı (CDE), sürüm kontrolünü ve dağıtımı otomatikleştirir; sahadaki tablet her zaman güncel paftayı gösterir. Numaralandırma ve durum kuralları yine de önceden yazılmalıdır; yoksa aynı pafta 2 farklı adla yüklenir. BIM ile ilişkisini [5D yazısında](/yazilar/bim-ile-metraj-ve-5d-maliyet) ele aldım.

## Doküman kontrol listesi

- Numaralandırma prosedürü proje başında yazıldı ve tüm taraflara dağıtıldı mı?
- Doküman kayıt listesi her yeni revizyonla aynı gün güncelleniyor mu?
- Sahadaki pafta setleri düzenli olarak kayıt listesiyle karşılaştırılıyor mu?
- Eski revizyonlar geri çekilip "geçersiz" damgasıyla arşivleniyor mu?
- Değişiklikler paftada bulut ve revizyon üçgeniyle işaretleniyor mu?
- RFI'lar numaralı, tarihli ve cevap süresiyle takip ediliyor mu?

## Sık sorulan sorular

**Revizyon kodu ile durum kodu farkı nedir?**
Revizyon kodu dokümanın kaçıncı sürümü olduğunu (A, B, C ya da 00, 01, 02), durum kodu ise ne amaçla kullanılabileceğini (bilgi için, onay için, imalat için) gösterir. Sahada yalnızca "imalata uygun" durumundaki paftalar kullanılmalıdır.

**RFI nedir, nasıl yazılır?**
Request for Information; sahadan tasarımcıya ya da işverene sorulan yazılı teknik sorudur. İyi bir RFI tek konuya odaklanır, ilgili pafta ve aksı belirtir, varsa önerilen çözümü yazar ve cevap için bir tarih ister.

**Ortak veri ortamı (CDE) şart mı?**
Küçük projelerde düzenli bir klasör yapısı ve kayıt listesi yeterli olabilir. Çok paydaşlı projelerde ise ISO 19650 yaklaşımına uygun bir CDE, tek ve güncel doküman kaynağı sağlar.

**Eski revizyonla yapılan imalatın maliyeti kime aittir?**
Dağıtım ve geri çekme kayıtlarına bağlıdır. Güncel pafta zamanında dağıtılmışsa risk uygulayan taraftadır; bu yüzden dağıtım listesi ve teslim tutanakları önemlidir.

Sahadaki günlük kayıtların düzeni için [günlük şantiye raporu](/yazilar/gunluk-santiye-raporu-nasil-yazilir) yazısına bakabilirsiniz.

**[RFI ve doküman kayıt listesini indir (.xlsx)](/sablonlar/rfi-ve-dokuman-kayit-listesi.xlsx)** · [Tüm şablonlar](/sablonlar)
