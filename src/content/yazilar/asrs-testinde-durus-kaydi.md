---
title: "AS/RS testinde 15 dakikalık duruş kimin hesabına yazılır?"
seo: "ASRS testinde duruş kaydı ve kullanılabilirlik"
description: "Bir saatlik kabul denemesinde makine arızasını ve palet beklemesini ayırın. Aynı duruşların 2 ölçüm kuralıyla neden %90 ve %75 verdiğini görün."
answer: "Cevap, test sınırını tarif eden sözleşme maddesindedir. Sınır yalnızca istif makinesiyse girişteki palet beklemesi dış bekleme sayılıp süreden çıkarılır; sınır deponun tamamıysa aynı bekleme sistemin duruşudur. Bu yüzden yüzde hesaplanmadan önce duruşların başlangıcı, bitişi, nedeni ve sorumlusu 2 tarafça onaylanır."
date: 2026-12-22
updated: 2026-12-29
tags: [AS/RS, kabul-testi, kullanılabilirlik, otomatik-depo, istif-makinesi, kayıt]
---

Bir saatlik denemede makine 5 dakika arızalıydı. 10 dakika da girişte palet bekledi. Tutanakta hangi süreyi kullanacağız?

Yüzdeyi hesaplamadan önce 2 şeyi yazın: testin nerede başlayıp nerede bittiğini ve her duruşun kime ait olduğunu. Aşağıdaki saatler ve oranlar temsilîdir; belirli bir tesisin test kaydı değildir.


<aside class="anlati" aria-label="Bir örnekle düşünelim">
<p>Test sonunda toplam duruş süresi üzerinde anlaşan iki ekip düşünün. Biri sensör beklemesini makine arızası sayarken diğeri işletme kaynaklı bekleme olarak ayırmışsa aynı toplamdan farklı kullanılabilirlik oranları çıkar. Olay anında başlangıç, bitiş ve neden birlikte kaydedildiğinde toplantı hatırlananlara değil, ortak kayda dayanır.</p>
</aside>

## Önce test sınırı

Aynı 10 dakika, sınırı nereye çizdiğinize göre ya dış bekleme ya da sistem duruşu olur. Değerlendirme sınırı, hangi ekipmanın veya akışın performansının ölçüldüğünü belirler.

![AS/RS testinde ölçüm sınırı: istif makinesi ve deponun tamamı](/yazilar/saha/test-siniri-tr.svg)

- **Yalnız istif makinesi:** Koridor girişindeki teslim noktasında başlar, çıkıştaki teslim noktasında biter. Palet gelmediği için geçen süre makinenin kusuru değildir.
- **Deponun tamamı:** Konveyör, boyut kontrolü, depo yazılımı ve makine birlikte ölçülür. Palet beklemesi bu sınırın içindeyse sistemin duruşudur.

## Duruş kayıt tablosu

Test 10.00–11.00 arasında yapılıyor. Operatör, konveyör ekibi ve yazılım sorumlusu ayrı kayıt tutuyor:

| Kod | Başlangıç–bitiş | Süre | Ne oldu? | Kaydı tutan |
|---|---|---:|---|---|
| D1 | 10.05–10.10 | 5 dk | Çatal konum hatası, makine durdu | Operatör |
| D2 | 10.20–10.30 | 10 dk | Girişte palet yok, makine hazır bekliyor | Operatör |
| D3 | 10.22–10.26 | 4 dk | Yeni görev gelmedi | Yazılım |

3 satırı toplarsanız 19 dakika çıkar. Oysa D3, D2’nin içindedir: palet gelmediği için yazılım da yeni görev vermemiştir. Aynı dakikalar 2. kez sayılmaz ve toplam duruş **15 dakikadır**. D3 satırını silmeyin; yanına “D2 ile çakışıyor, süreye eklenmedi” yazın. Aynı anda hem telefonunuz çaldı hem kapı çaldıysa 2 ayrı 5 dakika kaybetmediniz, bir 5 dakika kaybettiniz.

## Aynı kayıt, 2 sonuç

| | Kural A: yalnız istif makinesi | Kural B: deponun tamamı |
|---|---|---|
| Gözlem süresi | 60 dk | 60 dk |
| Süreden çıkarılan dış bekleme | 10 dk (D2) | Yok |
| Paydadaki süre | 50 dk | 60 dk |
| Sayılan duruş | 5 dk (D1) | 15 dk (D1 + D2) |
| Çalışılan süre | 45 dk | 45 dk |
| **Kullanılabilirlik** | **45 ÷ 50 = %90** | **45 ÷ 60 = %75** |

2 sonuç da doğru hesaplanmıştır, fakat farklı soruları cevaplar. Tutanağa yalnızca “%90” yazılırsa 6 ay sonra kimse hangi sınırın kullanıldığını bilemez.

## Payda kontrolü

En sık görülen hata, payı bir kuraldan, paydayı ötekinden almaktır. Yalnız D1’i düşüp 60 dakikaya bölerseniz (60 − 5) ÷ 60 = %91,7 çıkar. Bu sayı A kuralına da B kuralına da uymaz: palet beklemesini ne duruş saymış ne de süreden çıkarmıştır. Pay ve payda aynı duruş sınıflandırmasına dayanmalıdır.

Kontrol için şu eşitliği kullanın: **çalışılan süre + sayılan duruş + çıkarılan süre = gözlem süresi.** A kuralında 45 + 5 + 10 = 60, B kuralında 45 + 15 + 0 = 60. Toplam tutmuyorsa yüzdeye geçmeyin.

## Süreleri kim onaylar?

Test bittiğinde önce süreleri, sonra oranı imzalatın:

1. Ham kayıtları (makine günlüğü, yazılım günlüğü, el notu) aynı saat ayarıyla yan yana koyun.
2. Çakışan satırları işaretleyin, tek süreye indirin.
3. Her duruşun nedenini ve sorumlusunu 2 tarafın temsilcisi onaylasın. Anlaşılmayan satır “itirazlı” kalsın.
4. İtirazlı satır varsa oranı 2 türlü hesaplayıp ikisini de tutanağa yazın.
5. Test süresinin, örnek sayısının ve hedef oranın sözleşmedeki maddesini belirtin.

Maç bitmeden kronometreyi kimin tuttuğunda anlaşmayanlar, bittikten sonra skorda hiç anlaşamaz.

Bir saatlik deneme kaydı düzenini sınamak içindir. Kabul oranı için sözleşmede ya da seçilen yöntemde yazan süreyi kullanın. Yöntemler (FEM 9.222 ve VDI 4486) arasındaki farkı [AS/RS standartları](/yazilar/asrs-standartlari-fem-en-rehberi) yazısında bulabilirsiniz. Palet beklemesinin kaynağını bulmak ayrı bir iştir; onun için [palet izini sürme](/yazilar/wms-wcs-plc-palet-izi) örneğine bakın.

## Sık sorulan sorular

**Planlı bakım duruş sayılır mı?**
Sözleşmede yazana bağlıdır. Çoğu ölçüm yöntemi planlı bakımı gözlem süresinin dışında tutar; yine de saatini kayda geçirin, sonradan itiraz çıkabilir.

**Duruş nedeni o anda anlaşılmıyorsa ne yazılır?**
“Neden araştırılıyor” yazın ve makinenin hata kodunu ekleyin. Nedeni tahminle doldurmayın; test tutanağı imzalanmadan önce satırı kapatın.

**Kullanılabilirlik ile kapasite aynı şey mi?**
Hayır. Kullanılabilirlik sistemin çalışmaya hazır olduğu süreyi, kapasite saatte taşınan palet sayısını ölçer. Makine hiç durmadan da hedef palet sayısının altında kalabilir.

## Kaynaklar

- [FEM 9.222 metni (İngilizce)](https://www.fem-eur.com/wp-content/uploads/2016/03/FEM-9_222_Englisch.pdf)
- [VDI 4486: İntralojistikte güvenilirlik](https://www.vdi.de/mitgliedschaft/vdi-richtlinien/details/vdi-4486-zuverlaessigkeit-in-der-intralogistik-leistungsverfuegbarkeit)
