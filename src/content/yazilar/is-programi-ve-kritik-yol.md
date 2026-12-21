---
title: "İş programında kritik yol"
description: "İş kırılım yapısından bağımlılıklara, süre tahmininden kritik yola: sahada gerçekten kullanılan bir iş programı nasıl kurulur ve nasıl güncel tutulur?"
answer: "Kritik yol, iş programında birbirine bağlı aktivitelerden oluşan ve toplam süresi en uzun olan zincirdir; bu zincirdeki bir aktivitenin gecikmesi projenin bitişini doğrudan geciktirir. Kullanılabilir bir program için iş kırılım yapısı (WBS) kurulur, bağımlılıklar ve süreler belirlenir, kritik yol bulunur, kaynaklar dengelenir ve temel plan düzenli olarak güncellenir."
date: 2026-05-15
updated: 2026-12-20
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
