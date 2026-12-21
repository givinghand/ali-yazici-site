---
title: "ASRS standartları: FEM, EN ve VDI rehberi"
description: "Otomatik depo (ASRS) projelerinde kullanılan FEM 9.xxx ve 10.2.xx, EN 15512, EN 15620, EN 16681, EN 528, VDI 4486 gibi standartların her birinin hangi işe denk geldiği ve resmi kaynak linkleri."
answer: "ASRS projelerinde raf yapısının hesabı EN 15512, toleranslar EN 15620, deprem tasarımı EN 16681, stacker crane güvenliği EN 528, çevrim süresi FEM 9.851, kabul ve erişilebilirlik testi FEM 9.222 ile yapılır. FEM sektör kılavuzu, EN Avrupa normu, VDI ise Alman mühendisler birliğinin yönergesidir."
date: 2026-12-11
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

| İş / soru | Ana standart | Destekleyen belge |
|---|---|---|
| Raf çelik yapısının statik hesabı | EN 15512 | FEM 10.2.20 (çözümlü örnek), EN 1993 |
| Raf montaj toleransları, sehim ve boşluklar | EN 15620 | FEM 9.831-1, FEM 9.832 (miniload) |
| Depremde raf tasarımı | EN 16681 | FEM 10.2.08, EN 1998, TBDY 2018 |
| Raf siparişinde teknik şartname | EN 15629 | FEM 10.2.03 |
| Rafın kullanımı, hasar ve periyodik muayene | EN 15635 | FEM 10.2.04, FEM 10.2.16 |
| Terimler ve tanımlar | EN 15878 | FEM 9.001, FEM 9.101 |
| Stacker crane (S/R makinesi) güvenliği | EN 528 | FEM 9.842, FEM 9.754 (miniload) |
| Stacker crane çelik yapı ve mekanizma hesabı | FEM 9.311, FEM 9.512 | FEM 9.881 (tahrik seçimi) |
| Çevrim süresi ve saatlik kapasite | FEM 9.851 | FEM 9.860 (mekik/shuttle sistemleri) |
| Kabul testi ve erişilebilirlik (availability) | FEM 9.222 | FEM 9.221, VDI 4486, FEM 9.201 |
| Raf ile makine arasındaki arayüzler | FEM 9.841 | FEM 10.2.10 |
| Depo zemini düzlemselliği | FEM 10.2.14 | EN 15620 |
| Konveyör güvenliği | EN 619 | — |
| Makine mevzuatı (CE) | 2006/42/AT → (AB) 2023/1230 | Makine Emniyeti Yönetmeliği |
| Yangın ve sprinkler | EN 12845, FM DS 8-9, NFPA 13 | Binaların Yangından Korunması Hakkında Yönetmelik |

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

**Ne işe yarar:** Stacker crane'in güvenlik gereklerini tanımlar: operatörlü kullanımdan tam otomatiğe kadar çalışma biçimleri, koridor sonu ve çarpışma önlemleri, bakımda güvenli erişim, elektromanyetik uyumluluk. Makineyi CE işaretiyle piyasaya süren üreticinin ana referansıdır. Güncel sürüm **EN 528:2021** (2008 sürümünün yerini aldı).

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
