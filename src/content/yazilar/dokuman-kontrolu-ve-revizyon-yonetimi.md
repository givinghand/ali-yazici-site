---
title: "Doküman kontrolü ve revizyon yönetimi"
description: "Numaralandırma, revizyon kodları, dağıtım listesi, eski paftaların geri çekilmesi ve RFI kaydı: teknik ofiste doküman kontrolünün temel kuralları."
answer: "Doküman kontrolü, sahada eski revizyonlu bir paftayla imalat yapılmasını önleyen sistemdir. Temel kuralları: proje başında belirlenen numaralandırma düzeni, revizyon ve durum kodları, güncel doküman kayıt listesi, dağıtım listesi ve eski paftaların geri çekilmesi, değişikliklerin paftada işaretlenmesi, RFI kaydı ve ortak dijital veri ortamı."
date: 2026-09-04
updated: 2026-12-21
category: Dijital inşaat
tags: [doküman-kontrol, revizyon, RFI, teknik-ofis, kalite]
---

Sahada yapılan en pahalı hatalardan biri, **eski revizyon** bir paftayla imalat yapmaktır. Sökme, yeniden yapma, gecikme ve tartışma; hepsi tek bir yanlış kâğıttan çıkar. Doküman kontrolü, bu riski sistemli şekilde sıfıra yaklaştırmanın yoludur.

## 1. Numaralandırma düzeni

Her dokümanın numarası; proje, disiplin, doküman tipi, bölge ve sıra numarasını içermeli. Örneğin *PRJ-STR-DWG-B1-0102*. Numaralandırma, proje başında yazılı bir prosedürle belirlenmeli ve tüm tasarımcılar ile taşeronlar aynı düzeni kullanmalı.

## 2. Revizyon ve durum kodları

Revizyon numarası (A, B, C ya da 00, 01, 02) ile dokümanın **durumu** ayrı şeylerdir. "Bilgi için", "onay için", "uygulamaya esas" gibi durum kodları açık olmalı. Sahaya yalnızca *uygulamaya esas* paftalar gitmeli.

## 3. Doküman kayıt listesi

Teknik ofis, tüm dokümanların güncel revizyonunu, durumunu ve tarihini gösteren bir **kayıt listesi** tutar. Bu liste, "en son hangi revizyon?" sorusunun tek doğru cevabıdır. Metraj, hakediş ve satın alma, bu listeye referansla yapılmalıdır; metraj tarafını [metraj yazısında](/yazilar/metraj-cikarirken-dogruluk) anlattım.

## 4. Dağıtım ve geri çekme

Yeni revizyon yayımlandığında iki şey aynı anda yapılır: yeni pafta dağıtım listesindeki herkese iletilir, **eski paftalar geri çekilir**. Basılı paftalarda eskiler "iptal" damgasıyla işaretlenmeli ya da toplanmalı. Dağıtım, alındı kaydıyla tutulmalı.

## 5. Değişikliği görünür kılmak

Revizyon bulutları ve revizyon tablosundaki kısa açıklama, değişikliğin ne olduğunu ilk bakışta göstermeli. "Genel revizyon" açıklaması, sahada kimsenin neyin değiştiğini bilmemesi demektir.

## 6. RFI ve teknik sorgular

Sahadan gelen sorular (RFI) numaralı, tarihli ve cevap süresi belirli şekilde kaydedilmeli. Cevap bir proje değişikliği gerektiriyorsa, revizyon sürecine bağlanmalı. Yanıtsız kalan RFI'ların listesi, haftalık toplantının sabit gündem maddesi olmalıdır.

### A'dan B'ye bir pafta

Merdiven donatısı paftası *PRJ-STR-DWG-B1-0102* üzerinden bütün zinciri izleyelim:

| Tarih | Olay | Kayıt |
|---|---|---|
| 20 Ağustos | A revizyonu imalata uygun olarak dağıtılır | Sahaya 2, demir taşeronuna 1 kopya |
| 1 Eylül | Demir ekibi bindirme boyunu sorar | RFI-001, cevap için 8 Eylül istenir |
| 6 Eylül | Statik proje cevap verir, cevap paftayı değiştirir | RFI-001 iki gün erken cevaplandı |
| 6 Eylül | B revizyonu yayımlanır | İlgili RFI: RFI-001, durum "imalata uygun" |
| 6 Eylül | A revizyonunun **3 kopyası da geri alınır** | A satırı "geçersiz", geri çekme notu işlendi |
| 7 Eylül | Ekip B kopyasını imzayla teslim alır | RFI-001 **kapandı** |

RFI'ı kapatan şey cevabın gelmesi değil, cevabın sahaya ulaşmasıdır. A'nın üç kopyasından biri bile sahada kaldıysa RFI açık tutulur. Şablondaki iki sayfa bu bağı kurar: RFI listesindeki numara, doküman listesinde "İlgili RFI" sütununa yazılır.

## 7. Dijital ortak veri ortamı

Bulut tabanlı bir ortak veri ortamı (CDE), sürüm kontrolünü ve dağıtımı otomatikleştirir; sahadaki tablet her zaman güncel paftayı gösterir. Ama araç, prosedürün yerini tutmaz: numaralandırma ve durum kuralları yoksa dijital ortam da karmaşık olur. BIM ile ilişkisini [5D yazısında](/yazilar/bim-ile-metraj-ve-5d-maliyet) ele aldım.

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

## Kısaca

Doküman kontrolü; tek numaralandırma, açık durum kodları, güncel kayıt listesi, kayıtlı dağıtım ve eski paftaların geri çekilmesidir. Bu beşi oturduğunda, "yanlış paftayla yaptık" cümlesi sahadan kaybolur.
