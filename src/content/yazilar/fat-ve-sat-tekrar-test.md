---
title: "Fabrika testinde kapatılan madde sahada tekrar açılır mı?"
seo: "FAT ve SAT farkı: hangi test tekrarlanır?"
description: "Fabrikada geçen bir testin sahada ne zaman geçerli kaldığını seri numarası, yazılım sürümü, yük ve arayüz değişikliğine bakarak belirleyin."
answer: "Fabrika kabul testinde (FAT) geçen bir madde, test edilen koşul sahada aynı kaldıysa kapalı kalır. Seri numarası, yazılım sürümü, yük ya da saha arayüzü değiştiyse yalnızca bu değişiklikten etkilenen bölüm saha kabul testinde (SAT) yeniden denenir. Fabrikada denenemeyen maddeler ise baştan SAT listesine yazılır."
date: 2026-12-22
updated: 2026-12-29
tags: [AS/RS, FAT, SAT, kabul-testi, otomatik-depo, istif-makinesi, yazılım-sürümü]
---

Bir paletin boyut kontrolü fabrikada geçti. Sahadaki giriş konveyörü değişince aynı testin hangi kısmı hâlâ geçerli?

Cevap “hepsi” de değil, “hiçbiri” de. Fabrikada neyin denendiğine ve sahada neyin değiştiğine satır satır bakmak gerekir. Aşağıdaki ekipman, sürüm ve ölçüler temsilîdir. Arabayı galeride deneyip beğendiniz, sonra lastiklerini değiştirdiniz. Motoru yeniden denemeye gerek yok, ama frene bir kez daha basmanız iyi olur.


<aside class="anlati" aria-label="Bir örnekle düşünelim">
<p>Fabrikada başarıyla çalışan bir ekipman sahaya geldiğinde diğer sistemlerle haberleşemiyor olsun. Fabrika testi kendi sınırları içinde doğru sonuç vermiş olsa da saha bağlantıları ayrıca doğrulanmalıdır. Hatanın giderilmesinden sonra hangi senaryoların tekrarlanacağı baştan tanımlandığında yalnız sorunlu parça değil, etkilenen bütün akış kontrol edilmiş olur.</p>
</aside>

## FAT neyi, SAT neyi ölçer?

| | Fabrika kabul testi (FAT) | Saha kabul testi (SAT) |
|---|---|---|
| Yer | Üreticinin tesisi | Montajı biten saha |
| Denenen | Ekipmanın kendisi, temel işlevler | Ekipman, saha arayüzü ve diğer sistemler birlikte |
| Yük | Test yükü ya da benzetim | Sahanın gerçek paleti |
| Yazılım | O günkü sürüm | Sahada kurulu sürüm |
| Bitince | Sevkiyata izin | Kabul dosyasına kanıt |

FAT kaydı SAT’ı kısaltır, onun yerine geçmez. Kısaltabilmesi için kaydın neyin hangi koşulda denendiğini söylemesi gerekir. Üzerinde yalnız “geçti” yazan bir form sahada işe yaramaz. Sonucun yanında test senaryosu, kabul ölçütü ve kayıtlı bulgular da bulunmalıdır.

## 4 değişiklik sorusu

Fabrikada kapanan her madde için sahada şunları sorun:

1. **Seri numarası aynı mı?** Fabrikada denenen ünite ile sahaya gelen ünite aynı mı, bir parçası değiştirildi mi?
2. **Yazılım sürümü aynı mı?** Yalnız ana sürüme değil, parametre dosyasına da bakın.
3. **Yük aynı mı?** Palet tipi, yük yüksekliği ve ağırlık fabrikadakiyle eşleşiyor mu?
4. **Arayüz aynı mı?** Önündeki ve arkasındaki ekipman, kot, hız ve sinyal listesi değişti mi?

4’üne de “aynı” diyebiliyorsanız madde kapalı kalır. Birinin cevabı “değişti” ise değişikliğin hangi ölçümü etkilediğini yazın. Tarifte tek malzeme değiştiyse yemeği baştan icat etmezsiniz, o malzemenin değdiği yerin tadına bakarsınız.

## Örnek: boyut kontrolü

Boyut kontrol kapısı fabrikada 1.200 × 800 mm palet ve 1.800 mm yük yüksekliğiyle denendi. Sahada giriş konveyörü daha hızlı bir modelle değiştirildi; kapının yazılımı da güncellendi.

| Gereksinim | FAT kanıtı | Saha farkı | SAT sonucu |
|---|---|---|---|
| 1.800 mm’den yüksek yükü reddetmeli | 20 denemenin 20’si doğru, sürüm 2.3 | Sürüm 2.4, yükseklik ayarı aynı | 5 denemeyle doğrulandı, geçti |
| Yana 30 mm taşan yükü reddetmeli | 20 denemenin 20’si doğru, 0,30 m/sn | Konveyör 0,45 m/sn | **20 deneme tekrar edildi**, 2 hata; hız ayarı sonrası geçti |
| Reddedilen palet ayrı hatta gitmeli | Benzetimle denendi | Gerçek ret hattı ilk kez bağlandı | İlk kez sahada denendi, geçti |
| Barkod okunmalı | 100 etiketin 100’ü okundu | Etiket ve okuyucu aynı | Tekrar edilmedi, FAT kaydı geçerli |
| Kapı gövdesi projedeki ölçüde olmalı | Ölçü tutanağı, seri no BK-07 | Seri no aynı, nakliye hasarı yok | Gözle kontrol, FAT kaydı geçerli |

Aynı kapının 5 maddesinden 2’si fabrikadaki haliyle geçerli kaldı, biri kısaltılmış, biri tam tekrarlandı, biri de ilk kez sahada denendi. “Boyut kontrolü yeniden yapıldı” demek bu ayrımı kaybettirir.

## Tekrar testi kararı

| Durum | Karar |
|---|---|
| Koşul aynı, kanıt ayrıntılı | FAT kaydı geçerli, SAT’ta gözle kontrol |
| Koşul değişti, etkisi sınırlı | Yalnız etkilenen ölçüm, azaltılmış sayıda |
| Koşul değişti, sonucu doğrudan etkiliyor | Tam tekrar, fabrikadaki deneme sayısıyla |
| Fabrikada denenmedi ya da benzetimle denendi | SAT’ta ilk kez, gerçek ekipmanla |
| FAT kaydı koşulu yazmıyor | Kanıt yok sayılır, test tekrarlanır |

Deneme sayısını azaltma kararını tek başınıza vermeyin. Gerekçesini yazıp üretici ile işverenin temsilcisine onaylatın; sözleşmede sayı yazıyorsa o geçerlidir.

## SAT dosyasında ne olmalı?

- FAT tutanağı, seri numarası ve yazılım sürümüyle,
- Sevkiyattan sonra değişen parça ve ayarların listesi,
- Yukarıdaki 4 sütunlu tablo, her gereksinim için bir satır,
- Tekrarlanan testlerin ham sonuçları; başarısız denemeler dahil,
- Açık kalan maddeler ve [eksik-kusur listesindeki](/sablonlar/eksik-kusur-listesi) numaraları.

Bu dosya geçici kabulde istenen kanıtların bir bölümüdür. Kabul heyeti, tutanak ve kesin hesap sırası için [kesin hesap ve kabul süreci](/yazilar/kesin-hesap-ve-kabul-sureci) yazısına bakın. Test sırasında yaşanan beklemelerin nasıl kaydedileceği ise [duruş kaydı](/yazilar/asrs-testinde-durus-kaydi) örneğinde.

## Sık sorulan sorular

**Yazılım güncellendi diye bütün testler tekrarlanır mı?**
Hayır. Güncelleme notunda hangi işlevin değiştiğine bakılır ve o işlevi kullanan testler tekrarlanır. Not yoksa üreticiden isteyin; değişikliği bilinmeyen bir sürümde kapsam daraltılamaz.

**FAT yapılmadıysa SAT yeterli olur mu?**
Olabilir, ama süre uzar ve kusurlar sahada giderilir. Fabrikada bir günde değişen parça sahada sevkiyat beklemesine dönüşebilir. SAT planına bu süreyi ekleyin. Fabrikada giderilebilecek bir uygunsuzluk, sahada ilave lojistik ve program etkisi yaratabilir.

**Sahada geçemeyen maddeyi kim kapatır?**
Düzeltmeyi yapan firma “giderildi” der; kapatma onayını testi yeniden izleyen yetkili verir. Bu 2 adımı listede ayrı tutun.
