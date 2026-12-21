---
title: "İş programında kritik yol"
description: "İş kırılım yapısından bağımlılıklara, süre tahmininden kritik yola: sahada gerçekten kullanılan bir iş programı nasıl kurulur ve nasıl güncel tutulur?"
answer: "Kritik yol, iş programında birbirine bağlı aktivitelerden oluşan ve toplam süresi en uzun olan zincirdir; bu zincirdeki bir aktivitenin gecikmesi projenin bitişini doğrudan geciktirir. Kullanılabilir bir program için iş kırılım yapısı (WBS) kurulur, bağımlılıklar ve süreler belirlenir, kritik yol bulunur, kaynaklar dengelenir ve temel plan düzenli olarak güncellenir."
date: 2026-05-15
updated: 2026-12-21
category: Planlama
tags: [iş-programı, kritik-yol, CPM, Primavera, planlama]
---

İş programı, çoğu projede ihale dosyasına eklenip unutulan bir Gantt şemasıdır. Oysa doğru kurulduğunda **hangi işin gecikmesinin projeyi geciktireceğini** gösteren tek araçtır. Bu yazıda, sahada kullandığım sırayı özetliyorum.

## 1. İş kırılım yapısı (WBS)

Önce iş, yönetilebilir parçalara bölünür: blok → kat → imalat grubu. Kırılım ne çok kaba ne çok ince olmalı. Kural olarak bir aktivite, bir ekip tarafından **birkaç gün ile birkaç hafta** arasında bitirilebilecek büyüklükte olmalı. Aynı kırılımın maliyet kodlarıyla eşleşmesi, ileride ilerleme ve maliyet takibini birleştirmeyi kolaylaştırır.

## 2. Bağımlılıklar

Her aktivitenin öncülü ve ardılı tanımlanır. Çoğu ilişki "bitiş–başlangıç"tır (kalıp bitmeden beton dökülmez), ama "başlangıç–başlangıç" ve gecikmeli ilişkiler de gerçekçi bir program için gereklidir: bir kattaki kaba inşaat ilerlerken alt katta duvar başlayabilir. Öncülü veya ardılı olmayan aktivite (programın başı ve sonu hariç) bir uyarı işaretidir.

## 3. Süre tahmini

Süre = miktar ÷ (ekip sayısı × ekip verimi). Metraj ve [birim fiyat analizindeki](/yazilar/birim-fiyat-analizi-nasil-yapilir) verimler burada tekrar kullanılır. Hava koşulları, kür süreleri, onay ve denetim randevuları gibi "iş yapılmayan ama zaman geçen" kalemler de programa ayrı aktivite olarak girmelidir.

## 4. Kritik yol

Kritik yol, başlangıçtan bitişe **bolluğu (float) sıfır olan** aktiviteler zinciridir. Bu zincirdeki her günlük gecikme, bitiş tarihini bir gün öteler. Pratikte yalnızca kritik yolu değil, bolluğu birkaç gün olan "kritiğe yakın" aktiviteleri de izlemek gerekir; küçük bir aksama onları kritik yapar.

### Altı faaliyetli örnek

Bir katın kaba işini altı faaliyete bölelim. Süreler iş günüdür; faaliyet, 0. günün sonunda başlar kabul edilir.

| Faaliyet | Öncül | Süre | ES | EF | LS | LF | Bolluk |
|---|---|---:|---:|---:|---:|---:|---:|
| A Kolon ve perde donatısı | – | 3 | 0 | 3 | 0 | 3 | **0** |
| B Kolon ve perde betonu | A | 2 | 3 | 5 | 3 | 5 | **0** |
| C Döşeme kalıbı | B | 5 | 5 | 10 | 5 | 10 | **0** |
| D Tesisat kılıfları hazırlığı | A | 3 | 3 | 6 | 7 | 10 | 4 |
| E Döşeme donatısı ve kılıf montajı | C, D | 4 | 10 | 14 | 10 | 14 | **0** |
| F Döşeme betonu | E | 1 | 14 | 15 | 14 | 15 | **0** |

**İleri hesap:** ES, öncüllerin EF değerlerinin en büyüğüdür; EF = ES + süre. E faaliyeti C'yi (10) ve D'yi (6) bekler, bu yüzden 10. günde başlar. **Geri hesap:** LF, ardılların LS değerlerinin en küçüğüdür; LS = LF − süre. **Bolluk** = LS − ES.

Kritik yol **A–B–C–E–F** ve kat süresi 15 gün. Tesisat kılıfları dört gün geç kalsa kat gecikmez; beşinci gün gecikirse yeni kritik yol D'den geçer. Kalıpta bir günlük gecikme ise doğrudan 16. güne taşınır.

Bu tablo planı kurar; uygulaması bir zincirdir. Kritik faaliyetleri **[üç haftalık detay plan şablonuna](/sablonlar/uc-haftalik-detay-plan-sablonu.xlsx)** kişi sayısıyla yazın, gerçekleşeni [günlük raporda](/yazilar/gunluk-santiye-raporu-nasil-yazilir) saatle kaydedin, ay sonunda parasal karşılığını [kazanılmış değerle](/yazilar/kazanilmis-deger-analizi) okuyun.

## 5. Kaynak dengeleme

Bağımlılıklara göre doğru görünen bir program, aynı hafta üç kalıp ekibi gerektiriyorsa uygulanamaz. Ekip ve vinç gibi kısıtlı kaynakları programa yüklemek, gerçekçi süreyi ortaya çıkarır. Kule vinç kullanımı, yüksek yapılarda çoğu zaman asıl kısıttır.

## 6. Temel plan ve güncelleme

Onaylanan program **temel plan** (baseline) olarak dondurulur. Sonra her hafta ya da ay, gerçekleşen başlangıç–bitiş tarihleri ve kalan süreler girilir. Temel plan ile güncel programın karşılaştırması, gecikmenin nerede başladığını gösterir; süre uzatımı taleplerinde de en güçlü belgedir.

## Sık yapılan hatalar

- Bitiş tarihine sabit kısıt koyup kritik yolu gizlemek.
- Tasarım onayı ve malzeme tedarik sürelerini programa koymamak.
- Programı yalnızca rapor için güncellemek, sahayla konuşmamak.

## Program kontrol listesi

- Her aktivitenin en az bir öncülü ve bir ardılı var mı (açık uç yok mu)?
- Aktivite süreleri bir ekibin birkaç gün ile birkaç hafta arasında bitirebileceği büyüklükte mi?
- Malzeme teslimleri, onay süreleri ve denetim randevuları programda aktivite olarak yer alıyor mu?
- Kritik yol mantıklı mı, yoksa sabit tarihlerle yapay olarak mı oluşuyor?
- Temel plan kaydedildi mi, güncellemeler hangi sıklıkla yapılacak belli mi?
- Kaynak histogramında ekip sayısı sahaya sığacak düzeyde mi?

## Sık sorulan sorular

**Kritik yol nasıl bulunur?**
İleri hesapla her aktivitenin en erken başlangıç ve bitişi, geri hesapla en geç başlangıç ve bitişi bulunur. En erken ve en geç tarihleri aynı olan, yani bolluğu sıfır olan aktiviteler kritik yolu oluşturur. Programlar bunu otomatik yapar; önemli olan bağımlılıkların doğru girilmesidir.

**Bolluk (float) kime aittir?**
Sözleşmede yazmıyorsa tartışmalıdır. Uygulamada çoğu sözleşme bolluğu projeye ait sayar; yani ilk kullanan taraf yararlanır. Bu madde imzadan önce netleştirilmelidir.

**İş programı ne sıklıkla güncellenmeli?**
Genellikle ayda bir, hakediş dönemiyle aynı anda; hızlı ilerleyen işlerde iki haftada bir. Güncellemede gerçekleşen tarihler girilir, kalan süreler yeniden tahmin edilir ve temel planla karşılaştırılır.

**Primavera mı, MS Project mi?**
Büyük ve çok paydaşlı projelerde Primavera P6, orta ölçekli işlerde MS Project yaygındır. Araçtan çok mantık önemlidir: doğru kırılım, doğru bağımlılık ve düzenli güncelleme.

## Kısaca

İyi bir iş programı; maliyetle uyumlu bir kırılım, doğru bağımlılıklar, verime dayalı süreler ve düzenli güncellemeyle kurulur. Programdan nakit akışına geçişi [nakit akışı ve S-eğrisi yazısında](/yazilar/nakit-akisi-ve-s-egrisi) anlattım.
