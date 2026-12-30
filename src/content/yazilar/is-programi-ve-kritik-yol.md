---
title: "Bir iş 2 gün gecikirse kat teslimi de gecikir mi?"
seo: "İş programında kritik yol"
description: "15 günlük kat programında bolluğu hesaplayın. Kalıp ve tesisat gecikmelerinin bitiş tarihini nasıl etkilediğini karşılaştırın."
answer: "Gecikme işin bolluğundan azsa ve diğer koşullar aynı kalırsa hayır. Örnek katta tesisat kılıflarının 4 gün bolluğu vardır; 2 günlük gecikme 15 günlük bitişi değiştirmez. Kalıp ise kritik yoldadır, 2 günlük gecikme bitişi 17. güne taşır. Kritik yol, toplam bolluğu sıfır olan işler zinciridir."
date: 2026-05-15
updated: 2026-12-29
tags: [iş-programı, kritik-yol, CPM, Primavera, planlama]
---

Bir katın kaba işini 6 faaliyete böldüğümüz örnekte kat 15 günde tamamlanıyor. Tesisat kılıflarının 4 gün bolluğu var; yani bu iş, bitiş tarihini etkilemeden 4 gün kayabilir. Diğer koşullar aynı kalırsa bu işteki 2 günlük gecikme teslim tarihini değiştirmiyor. Aynı gecikmeyi kritik bir işe uygulayalım: kalıp 2 gün gecikirse kat 17. günde biter. Sabah işe çıkarken de aynı hesabı yaparsınız: çay 5 dakika geç demlenirse yolda içersiniz, ama servisi 5 dakika kaçırırsanız gün kayar.

İş programı, bağımlılıklar ve takvimler doğru girildiğinde [gecikmenin etkisini gösterir](https://www.gao.gov/assets/d1689G.pdf). İlerleme bilgisiyle güncellenmeyen bir Gantt şemasından bu cevap okunamaz.


<aside class="anlati" aria-label="Kısa örnek">
<p>Yola çıkmadan önce arabanın anahtarını bulmanız gerekir; bagaja ikinci valizi daha hızlı koymak anahtar yoksa sizi erken ulaştırmaz. İş programında da her gecikme bitiş tarihini aynı şekilde etkilemez.</p>
</aside>

## 1. İş kırılım yapısı (WBS)

Önce iş, yönetilebilir parçalara bölünür: blok → kat → imalat grubu. Kırılım ne çok kaba ne çok ince olmalı. Kural olarak bir aktivite, bir ekip tarafından **birkaç gün ile birkaç hafta** arasında bitirilebilecek büyüklükte olmalı. Aynı kırılımın maliyet kodlarıyla eşleşmesi, ileride ilerleme ve maliyet takibini birleştirmeyi kolaylaştırır.

## 2. Bağımlılıklar

Her aktivitenin öncülü ve ardılı tanımlanır. Çoğu ilişki "bitiş–başlangıç"tır (kalıp bitmeden beton dökülmez), ama "başlangıç–başlangıç" ve gecikmeli ilişkiler de gerçekçi bir program için gereklidir: bir kattaki kaba inşaat ilerlerken alt katta duvar başlayabilir. Öncülü veya ardılı olmayan aktivite (programın başı ve sonu hariç) bir uyarı işaretidir. Bağımlılıklar, sahadaki gerçek başlama ve tamamlama koşullarını temsil etmelidir.

## 3. Süre tahmini

Süre = miktar ÷ (ekip sayısı × ekip verimi). Metraj ve [birim fiyat analizindeki](/yazilar/birim-fiyat-analizi-nasil-yapilir) verimler burada tekrar kullanılır. Hava koşulları, kür süreleri, onay ve denetim randevuları gibi "iş yapılmayan ama zaman geçen" kalemler de programa ayrı aktivite olarak girmelidir.

## 4. Kritik yol

Kritik yol, başlangıçtan bitişe **toplam bolluğu (float) sıfır olan** aktiviteler zinciridir. Tarih kısıtı ve farklı çalışma takvimi yoksa bu zincirdeki bir günlük gecikme bitişi bir gün öteler. Pratikte yalnızca kritik yolu değil, bolluğu birkaç gün olan "kritiğe yakın" aktiviteleri de izlemek gerekir; küçük bir aksama onları kritik yapar. Yemekte pilavı beklersiniz ama salata kimseyi bekletmez. Kritik yol, sofranın kurulmasını belirleyen o pilavdır.

### 6 faaliyetli örnek

Bir katın kaba işini 6 faaliyete bölelim. Süreler iş günüdür; faaliyet, 0. günün sonunda başlar kabul edilir.

| Faaliyet | Öncül | Süre | ES | EF | LS | LF | Bolluk |
|---|---|---:|---:|---:|---:|---:|---:|
| A Kolon ve perde donatısı | – | 3 | 0 | 3 | 0 | 3 | **0** |
| B Kolon ve perde betonu | A | 2 | 3 | 5 | 3 | 5 | **0** |
| C Döşeme kalıbı | B | 5 | 5 | 10 | 5 | 10 | **0** |
| D Tesisat kılıfları hazırlığı | A | 3 | 3 | 6 | 7 | 10 | 4 |
| E Döşeme donatısı ve kılıf montajı | C, D | 4 | 10 | 14 | 10 | 14 | **0** |
| F Döşeme betonu | E | 1 | 14 | 15 | 14 | 15 | **0** |

<div data-gorsel="ag"></div>

**İleri hesap:** ES, öncüllerin EF değerlerinin en büyüğüdür; EF = ES + süre. E faaliyeti C'yi (10) ve D'yi (6) bekler, bu yüzden 10. günde başlar. **Geri hesap:** LF, ardılların LS değerlerinin en küçüğüdür; LS = LF − süre. **Toplam bolluk** = en geç başlama (LS) − en erken başlama (ES); bitiş tarihini değiştirmeden kullanılabilecek süredir. **Serbest bolluk** ise ardıl işin en erken başlamasını etkilemeyen gecikmedir: D için 10 − 6 = 4 gün. 2 saatlik bir duruşun bolluğa göre 3 farklı sonucunu [vinç beklemesi örneğinde](/yazilar/vinc-beklemesi-ve-ekip) görebilirsiniz.

Kritik yol **A–B–C–E–F** ve kat süresi 15 gün. Tesisat kılıfları 4 güne kadar gecikirse kat gecikmez; 5. gün gecikirse kritik yol D'den geçer. Kalıpta 2 günlük gecikme ise bitişi 17. güne taşır.

A–B–C–E–F dizisindeki işleri **[3 haftalık plana](/sablonlar/uc-haftalik-detay-plan-sablonu.xlsx)** kişi sayısıyla aktarın, gerçekleşeni [günlük raporda](/yazilar/gunluk-santiye-raporu-nasil-yazilir) saatle kaydedin, ay sonunda parasal karşılığını [kazanılmış değerle](/yazilar/kazanilmis-deger-analizi) okuyun.

<aside class="anlati" aria-label="Kısa örnek">
<p>Akşam yemeğinde salatayı beş dakika geç doğrarsanız kimse fark etmez; pirinci ocağa beş dakika geç koyarsanız sofra beş dakika gecikir. Pilav kritik yoldadır, salatanın bolluğu vardır.</p>
</aside>

## 5. Kaynak dengeleme

Bağımlılıklara göre doğru görünen bir program, aynı hafta 3 kalıp ekibi gerektiriyorsa uygulanamaz. Ekip ve vinç gibi kısıtlı kaynakları programa yüklemek, gerçekçi süreyi ortaya çıkarır. Kule vinç kullanımı, yüksek yapılarda çoğu zaman asıl kısıttır. Aynı kaynak farklı işlere aynı anda atanmışsa programın kaynak kısıtlarıyla yeniden düzenlenmesi gerekir.

Aynı 6 faaliyetle 2 örnek. İlkinde tesisat ekibi 5. güne kadar başka katta, ikincisinde kalıp ekibi 2 gün geç geliyor:

| Dengeleme | Önce | Sonra | Kat bitişi |
|---|---|---|---|
| D işi 2 gün kayar | 3.–6. gün | 5.–8. gün | 15. günde kalır, bolluk 4 günden 2’ye iner |
| C işi 2 gün kayar | 5.–10. gün | 7.–12. gün | 15. günden **17. güne** kayar |

## 6. Temel plan ve güncelleme

Onaylanan program **temel plan** (baseline) olarak dondurulur. Sonra her hafta ya da ay, gerçekleşen başlangıç–bitiş tarihleri ve kalan süreler girilir. Temel plan ile güncel programın karşılaştırması, gecikmenin nerede başladığını gösterir ve süre uzatımı talebine eklenir. Kilo vermeye başlarken tartıldığınız günkü rakamı bir kenara yazmazsanız, 2 ay sonra ne kadar verdiğinizi bilemezsiniz.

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
Genellikle ayda bir, hakediş dönemiyle aynı anda; hızlı ilerleyen işlerde 2 haftada bir. Güncellemede gerçekleşen tarihler girilir, kalan süreler yeniden tahmin edilir ve temel planla karşılaştırılır.

**Primavera mı, MS Project mi?**
Büyük ve çok paydaşlı projelerde Primavera P6, orta ölçekli işlerde MS Project yaygındır. İkisinde de sonuç, girilen kırılıma, bağımlılığa ve güncellemeye bağlıdır.

Programdan aylık harcamaya geçiş için [nakit akışı ve S-eğrisi yazısına](/yazilar/nakit-akisi-ve-s-egrisi) bakabilirsiniz.
