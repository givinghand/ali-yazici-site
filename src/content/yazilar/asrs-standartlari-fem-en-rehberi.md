---
title: "ASRS standartları: FEM, EN ve VDI rehberi"
description: "Otomatik depo (ASRS) projelerinde kullanılan FEM 9.xxx ve 10.2.xx, EN 15512, EN 15620, EN 16681, EN 528, VDI 4486 gibi standartların her birinin hangi işe denk geldiği ve resmi kaynak linkleri."
answer: "ASRS projelerinde raf yapısının hesabı EN 15512, toleranslar EN 15620, deprem tasarımı EN 16681, stacker crane güvenliği EN 528, çevrim süresi FEM 9.851, kabul ve erişilebilirlik testi FEM 9.222 ile yapılır. FEM sektör kılavuzu, EN Avrupa normu, VDI ise Alman mühendisler birliğinin yönergesidir."
date: 2026-12-11
updated: 2026-12-21
category: Kalite
tags: [ASRS, FEM, EN 15512, EN 528, standartlar, raf-sistemleri, stacker-crane, otomatik-depo]
---

Bir **ASRS** (otomatik depolama ve geri alma sistemi) teklifi ya da şartnamesi okuyorsanız, sayfaların yarısı kısaltmalarla doludur: *FEM 9.851'e göre çevrim süresi*, *EN 15620'ye göre tolerans*, *FEM 9.222'ye göre kabul testi*... Bu yazı o kısaltmaları tek tek açar: **hangi standart hangi işe yarar, kim kullanır, resmi kaynağı nerede?**

Kısa cevap: raf yapısının hesabı **EN 15512**, toleranslar **EN 15620**, deprem **EN 16681**, stacker crane güvenliği **EN 528**, çevrim süresi **FEM 9.851**, kabul ve erişilebilirlik testi **FEM 9.222** ile yapılır. Ayrıntılar aşağıda.

> Not: Liste Aralık 2026 itibarıyla resmi yayıncı sayfalarından kontrol edilmiştir. Standartlar revize edilir; sözleşmeye yazmadan önce güncel sürümü yayıncıdan doğrulayın.

## FEM, EN ve VDI farkı

- **EN (Avrupa Normu):** CEN'in yayımladığı resmi standarttır. Türkiye'de TSE tarafından aynen kabul edilir ve **TS EN** numarasıyla satılır (örneğin TS EN 15512). Sözleşmelerde bağlayıcı referans genellikle budur.
- **FEM:** Avrupa Malzeme Taşıma Federasyonu'nun (Fédération Européenne de la Manutention) teknik kurallarıdır. Resmi standart değil, **sektör kuralıdır**; ama ASRS dünyasında fiilen standart gibi kullanılır. Bazı EN standartları da zaten FEM belgelerinden doğmuştur.
- **VDI:** Alman Mühendisler Birliği'nin yönergeleridir. Özellikle performans ve güvenilirlik ölçümünde sık atıf alır.
- **Eurocode'lar (EN 1990–1999):** Genel yapı tasarım standartlarıdır. Raf standartları kendi başına yetmediği yerde bunlara gönderme yapar.

## Tek tabloda standartlar

| İş | Ana belge ve baskı | Destekleyen | Kapsam | İlgili ekip | Kabulde istenecek kayıt |
|---|---|---|---|---|---|
| Raf çelik yapısının statik hesabı | **EN 15512:2020 + A1:2022** | FEM 10.2.20 (2021), EN 1993 | Palet rafı; raf taşıyıcılı binada Eurocode ile birlikte | Statik | Onaylı hesap raporu |
| Montaj toleransı, sehim ve boşluk | **EN 15620:2021** | FEM 9.831-1 (2012), FEM 9.832 (2001) | Raf ve palet boşlukları; makine ve zemin hariç | Montaj, harita | Yüksüz ve yüklü ölçüm tutanağı |
| Depremde raf tasarımı | **EN 16681:2016** | FEM 10.2.08 (2011), EN 1998 | Deprem bölgesindeki palet rafı | Statik | Spektrum ve zemin sınıfı yazılı hesap |
| Raf siparişinde şartname | **EN 15629:2008** | FEM 10.2.03 (2003) | İşverenin vereceği yük, palet, zemin bilgisi | İşveren, satın alma | İmzalı bilgi formu |
| Kullanım, hasar ve muayene | **EN 15635:2008** | FEM 10.2.04 (2001), FEM 10.2.16 (2017) | İşletme dönemi, hasar sınıfları | İşletme | Yıllık muayene raporu |
| Terimler ve tanımlar | **EN 15878:2010** | FEM 9.001, FEM 9.101 (2016) | Ortak sözlük | Sözleşme | Şartnamede tanım maddesi |
| Stacker crane güvenliği | **EN 528:2021 + A1:2022** | FEM 9.842 (2014), FEM 9.754 (1988) | Raya bağlı S/R makinesi | Makine | CE uygunluk beyanı, koruma testi |
| Crane yapısı ve mekanizması | **FEM 9.311 (1978), FEM 9.512 (1997)** | FEM 9.881 (2000) | Çelik yapı, tahrik ve kaldırma | Makine | Yorulma ve sınıf hesabı |
| Çevrim süresi ve kapasite | **FEM 9.851 (2003)** | FEM 9.860 (2017, mekik) | Tek ve çift çevrim | Otomasyon | Ölçülmüş çevrim tablosu |
| Kabul testi ve erişilebilirlik | **FEM 9.222 (1989)** | FEM 9.221 (1981), VDI 4486, FEM 9.201 (2025) | Sistemin tamamı, duruş hesabı | Devreye alma, işveren | Test süresi ve duruş kaydı |
| Raf ile makine arayüzü | **FEM 9.841 (2012)** | FEM 10.2.10 (2012) | Raf, ray, makine, bina sınırları | Koordinasyon | İmzalı arayüz listesi |
| Depo zemini düzlemselliği | **FEM 10.2.14-1 (2018)** | EN 15620:2021 | Zemin toleransı ve oturma | İnşaat, harita | Montaj öncesi kot haritası |
| Konveyör güvenliği | **EN 619:2022** | — | Birim yük taşıyan konveyörler | Makine | CE beyanı, acil durdurma testi |
| Makine mevzuatı (CE) | **2006/42/AT; 20.01.2027’den sonra (AB) 2023/1230** | Makine Emniyeti Yönetmeliği | Makine ve hat bütünü | Makine, hukuk | Teknik dosya ve beyan |
| Yangın ve sprinkler | **EN 12845:2015 + A1:2019, FM DS 8-9, NFPA 13** | EN 12845-2:2024 (ESFR) | Sigortacının kabul ettiği baskı | Yangın, sigorta | Sigortacı onayı, akış testi |

## 1. Raf yapısı

### EN 15512 — Ayarlanabilir palet raflarının yapısal tasarımı

**Ne işe yarar:** Palet rafının dikme (upright), kiriş, çapraz ve bağlantılarının nasıl hesaplanacağını belirler. Raf tedarikçisinin statik hesap raporu bu standarda göre hazırlanır. Güncel sürüm **EN 15512:2020** (A1:2022 değişikliğiyle birlikte). Rafın binayı da taşıdığı **rack-supported** (raf taşıyıcılı) depolarda, çatı ve cephe yükleriyle birlikte Eurocode'lara da başvurulur.

**Kim kullanır:** Raf üreticisinin statik ekibi, yapı denetimi, işverenin kontrol mühendisi.

**Resmi kaynak:** [BSI — EN 15512:2020](https://knowledge.bsigroup.com/products/steel-static-storage-systems-adjustable-pallet-racking-systems-principles-for-structural-design-1) · Türkçe sürüm için [TSE](https://www.tse.org.tr)

### EN 15620 — Toleranslar, deformasyonlar ve boşluklar

**Ne işe yarar:** Rafın ne kadar eğri kurulabileceğini, yük altında ne kadar sehim yapabileceğini ve palet ile raf arasında ne kadar boşluk bırakılacağını tanımlar. Stacker crane ile çalışan tek ve çift derin raflar kapsamdadır. ASRS'de makine milimetrik çalıştığı için bu standart, sahada en çok tartışılan belgedir. Güncel sürüm **EN 15620:2021**.

**Önemli ayrıntı:** Standart, stacker crane'in ve zeminin kendi toleranslarını kapsamaz; bunlar FEM belgeleriyle ve sözleşmeyle tamamlanır.

**Resmi kaynak:** [BSI — EN 15620:2021](https://knowledge.bsigroup.com/products/steel-static-storage-systems-tolerances-deformations-and-clearances)

### EN 16681 — Palet raflarının deprem tasarımı

**Ne işe yarar:** Deprem bölgesindeki palet raflarının nasıl hesaplanacağını belirler. Eurocode 8'in (EN 1998) raf için uyarlanmış hali gibi düşünülebilir. Türkiye'nin büyük bölümü deprem bölgesi olduğu için, burada tonajı ve dolayısıyla maliyeti en çok etkileyen belge budur. Sürüm **EN 16681:2016**.

**Türkiye notu:** Binalar için [Türkiye Bina Deprem Yönetmeliği (TBDY 2018, Resmî Gazete 18.03.2018, sayı 30364)](https://www.resmigazete.gov.tr/eskiler/2018/03/20180318.htm) geçerlidir. Raf taşıyıcılı depolarda raf aynı zamanda bina olduğu için hangi yönetmelik ve standardın esas alınacağı, proje başında yerel otorite ve yapı denetimle netleştirilmelidir.

**Resmi kaynak:** [BSI — EN 16681:2016](https://knowledge.bsigroup.com/products/steel-static-storage-systems-adjustable-pallet-racking-systems-principles-for-seismic-design) · [FEM 10.2.08 (deprem önerileri)](https://www.fem-rands.org/publications)

### EN 15629 ve EN 15635 — Sipariş ve kullanım

- **EN 15629 (Depolama ekipmanının şartnamesi):** İşverenin raf siparişi verirken hangi bilgileri vermesi gerektiğini listeler: yük, palet tipi, forklift ya da makine bilgisi, bina ve zemin bilgileri. Teklif karşılaştırmasında "elma ile elmayı" kıyaslamanın aracıdır. [BSI — EN 15629](https://knowledge.bsigroup.com/products/steel-static-storage-systems-specification-of-storage-equipment)
- **EN 15635 (Kullanım ve bakım):** Raf hasarının nasıl sınıflandırılacağını (yeşil, sarı, kırmızı), kimin ne sıklıkla muayene edeceğini anlatır. İşletmeye geçtikten sonra en çok işe yarayan standarttır. [BSI — EN 15635](https://knowledge.bsigroup.com/products/steel-static-storage-systems-application-and-maintenance-of-storage-equipment)
- **EN 15878 (Terimler ve tanımlar):** Şartnamede kullanılan kelimelerin ortak sözlüğüdür. [BSI — EN 15878](https://knowledge.bsigroup.com/products/steel-static-storage-systems-terms-and-definitions)

### FEM Raf ve Depolama (10.2.xx) belgeleri

FEM'in raf grubu (FEM R&S), EN standartlarının arasını dolduran kodlar yayımlar. ASRS için en çok kullanılanlar:

- **FEM 10.2.07:** Drive-in ve drive-through raf tasarımı
- **FEM 10.2.09:** Cantilever (konsol) raf tasarımı
- **FEM 10.2.10:** Raya bağlı S/R makineli sistemlerde arayüzler
- **FEM 10.2.11:** Raya bağlı sistemlerde kaza anındaki kinetik enerji etkisi
- **FEM 10.2.14:** Depo zeminleri
- **FEM 10.2.16:** Raf koruyucularının tasarımı ve kullanımı
- **FEM 10.2.18:** Mobil raf tabanları
- **FEM 10.2.19:** Shuttle (mekik) raf tasarımı
- **FEM 10.2.20:** EN 15512:2020'ye göre çözümlü palet rafı örneği

**Resmi kaynak:** [FEM Racking & Storage yayın listesi](https://www.fem-rands.org/publications)

## 2. Crane ve konveyör

### EN 528 — Raya bağlı S/R makinelerinin güvenliği

**Ne işe yarar:** Stacker crane'in güvenlik gereklerini tanımlar: operatörlü kullanımdan tam otomatiğe kadar çalışma biçimleri, koridor sonu ve çarpışma önlemleri, bakımda güvenli erişim, elektromanyetik uyumluluk. Makineyi CE işaretiyle piyasaya süren üreticinin ana referansıdır. Güncel sürüm **EN 528:2021 + A1:2022** (2008 sürümünün yerini aldı).

**Resmi kaynak:** [BSI — EN 528:2021](https://knowledge.bsigroup.com/products/rail-dependent-storage-and-retrieval-equipment-safety-requirements-for-s-r-machines)

### FEM 9.xxx — Stacker crane hesabı ve performansı

FEM'in İntralojistik Sistemler grubunun belgeleri, ASRS şartnamelerinin omurgasıdır:

- **FEM 9.311:** S/R makinelerinin çelik yapısının hesap kuralları
- **FEM 9.512:** S/R makinelerinin mekanizmalarının hesap kuralları
- **FEM 9.881:** Tahrik (motor) seçimi için proje verileri
- **FEM 9.851:** **Çevrim süresi hesabı.** "Bu sistem saatte kaç palet giriş-çıkış yapar?" sorusunun standart cevabı bu belgeye göre verilir. Tekliflerde kapasite kıyaslarken mutlaka aynı yöntemin kullanıldığını kontrol edin.
- **FEM 9.860:** Mekik (shuttle) tipi otomatik sistemlerde çevrim süresi
- **FEM 9.221 ve 9.222:** Performans verisi, güvenilirlik, **kabul testi ve erişilebilirlik**. "Sistem %98 erişilebilir olacak" taahhüdünün nasıl ölçüleceğini belirler.
- **FEM 9.831-1 ve 9.832:** Yüksek raflı ve miniload depolarda tolerans ve boşluk hesap esasları
- **FEM 9.841:** Raya bağlı sistemlerde arayüzler (raf, ray, makine, bina sınırları)
- **FEM 9.842:** EN 528'e göre kaza anındaki kinetik enerji etkisi
- **FEM 9.754:** Otomatik miniload makinelerinin güvenlik kuralları
- **FEM 9.865:** İntralojistik ekipmanın enerji tüketiminin belirlenmesi
- **FEM 9.871:** S/R makineleri için işletme defteri

**Resmi kaynak:** [FEM Teknik Rehber listesi](https://fem-eur.com/technical-guidance/) · [FEM İntralojistik Sistemler](https://fem-eur.com/intralogistic-systems/)

### VDI 4486 — İntralojistikte güvenilirlik ve performans erişilebilirliği

**Ne işe yarar:** Erişilebilirliği yalnızca "makine çalışıyor mu" diye değil, "istenen performansı veriyor mu" diye ölçer. FEM 2025'te FEM 9.222 ile VDI 4486'yı ilişkilendiren bir teknik not (FEM 9.201) de yayımladı. Kabul testi maddesini yazarken hangi yöntemin esas alınacağını açıkça seçin.

**Resmi kaynak:** [VDI 4486](https://vdi.de/en/home/vdi-standards/details/vdi-4486-reliability-for-intralogistics-performance-availability)

### EN 619 — Birim yük konveyörlerinin güvenliği

Ön bölgedeki palet konveyörleri, asansörler ve transfer arabaları için güvenlik standardıdır. Stacker crane'den ayrı bir makine olarak değerlendirilir. Türkçe sürümüne [TSE](https://www.tse.org.tr) üzerinden ulaşılabilir.

## 3. CE ve mevzuat

ASRS bir **makine** olarak kabul edilir ve CE işareti taşımak zorundadır. Avrupa'da bugün geçerli olan [2006/42/AT Makine Direktifi](https://eur-lex.europa.eu/eli/dir/2006/42/oj), **20 Ocak 2027**'den itibaren yerini [(AB) 2023/1230 Makine Tüzüğü](https://eur-lex.europa.eu/eli/reg/2023/1230/oj)'ne bırakıyor. Türkiye'de direktifin karşılığı **Makine Emniyeti Yönetmeliği**'dir. 2027 ve sonrasında devreye alınacak projelerde hangi mevzuata göre CE beyanı verileceği sözleşmede yazılı olmalıdır.

## 4. Yangın ve sprinkler

Yüksek raflı depo, yangın açısından en zor yapı tiplerindendir. Sprinkler tasarımında üç kaynak sık kullanılır:

- **EN 12845:** Avrupa sprinkler tasarım, montaj ve bakım standardı
- **FM Global veri sayfaları (özellikle DS 8-9):** Sigortacı FM'in raf içi sprinkler kuralları; [ücretsiz erişim](https://www.fm.com/resources/fm-data-sheets)
- **NFPA 13:** ABD kaynaklı sprinkler standardı; [NFPA 13 sayfası](https://www.nfpa.org/codes-and-standards/nfpa-13-standard-development/13)

Türkiye'de ayrıca **Binaların Yangından Korunması Hakkında Yönetmelik** uygulanır. Hangi kuralın esas alınacağını çoğu zaman **sigorta şirketi** belirler; bu karar raf yerleşimini ve raf içi sprinkler maliyetini doğrudan değiştirdiği için teklif aşamasında netleşmelidir. Maliyete etkisini [ASRS maliyet yazısında](/yazilar/asrs-depo-maliyetini-ne-belirler) anlattım.

## Şartname için 5 öneri

1. **Sürüm yazın:** "EN 15620'ye uygun" yerine "EN 15620:2021'e uygun" yazın. Sürüm yazılmazsa tartışma çıkar.
2. **Kapasite için yöntem belirtin:** Saatlik kapasiteyi "FEM 9.851'e göre çift çevrim" gibi tanımlayın.
3. **Kabul testini baştan tanımlayın:** FEM 9.222 mi, VDI 4486 mı; süre, hedef oran ve hariç tutulan duruşlar.
4. **Arayüzleri ayırın:** Zemin, raf, ray, makine ve yazılım sınırları kimde? FEM 9.841 ve 10.2.10 bunun için var.
5. **Deprem ve yangın kararını erken alın:** EN 16681 ve sprinkler seçimi tonajı ve maliyeti en çok oynatan iki karardır.

Bu kararların bütçeye etkisini görmek için [ASRS anahtar teslim hesap motorunu](/araclar/asrs-anahtar-teslim) deneyebilirsiniz.

## Değişiklik günlüğü

| Tarih | Ne değişti? |
|---|---|
| 21.12.2026 | Tabloya baskı yılı, kapsam, ilgili ekip ve kabul kaydı sütunları eklendi. EN 528 için A1:2022 eki, EN 619 için 2022 baskısı ve ESFR sprinkler için EN 12845-2:2024 işlendi. FEM yılları federasyonun yayın listesinden kontrol edildi. |
| 11.12.2026 | İlk yayın. |

Sırada izlenen değişiklik: (AB) 2023/1230 sayılı Makine Tüzüğü 20 Ocak 2027'de uygulanmaya başlıyor. Bu tarihten sonra teslim edilecek makinelerde CE beyanının hangi mevzuata göre verildiğini sorun.

## Sık sorulan sorular

**FEM standartları zorunlu mu?**
Hayır, FEM belgeleri sektör kuralıdır. Ancak sözleşmede atıf yapıldığında bağlayıcı hale gelir. ASRS projelerinde neredeyse her zaman atıf yapılır.

**EN 15512 ile EN 16681 arasındaki fark nedir?**
EN 15512 rafın normal yükler altındaki hesabıdır. EN 16681 bunun üzerine deprem etkisini ekler. Deprem bölgesinde ikisi birlikte kullanılır.

**Stacker crane hangi standarda göre tasarlanır?**
Güvenlik için EN 528, çelik yapı için FEM 9.311, mekanizmalar için FEM 9.512, performans için FEM 9.851.

**Türkiye'de bu standartların Türkçesi var mı?**
EN standartları TSE tarafından TS EN olarak kabul edilir; bir kısmı Türkçe, bir kısmı İngilizce metinle yayımlanır. Güncel durum için [TSE](https://www.tse.org.tr) katalogunu kontrol edin. FEM belgeleri Türkçe değildir.

**Standartları ücretsiz nereden indirebilirim?**
EN standartları ücretlidir (TSE, BSI, DIN gibi ulusal kuruluşlardan satın alınır). Bazı eski FEM belgeleri [FEM sitesinde](https://fem-eur.com/technical-guidance/) ücretsiz indirilebilir; FM veri sayfaları ücretsizdir.

ASRS'ye yeni başlıyorsanız önce [ASRS nedir?](/yazilar/asrs-nedir) ve [depo raf sistemleri çeşitleri](/yazilar/depo-raf-sistemleri-cesitleri) yazılarına göz atabilirsiniz.
