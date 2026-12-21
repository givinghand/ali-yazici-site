---
title: "Nakit akışı ve S-eğrisi"
description: "Maliyet yüklü iş programından aylık harcama ve hakediş tahminine, kümülatif S-eğrisine ve finansman ihtiyacına: teknik ofisin nakit akışı tablosu nasıl kurulur?"
answer: "Nakit akışı tablosu, maliyet yüklenmiş iş programından her ay için planlanan harcama ve hakediş gelirini çıkarır; kümülatif grafiği S şeklinde olduğu için S-eğrisi denir. Gelir, harcamadan hakediş onay ve ödeme süresi kadar geç geldiği için iki eğri arasındaki fark projenin finansman ihtiyacını gösterir."
date: 2026-06-05
updated: 2026-12-21
category: Planlama
tags: [nakit-akışı, S-eğrisi, finansman, iş-programı, hakediş]
---

Bir proje kâğıt üzerinde kârlı olup nakit sıkışıklığı yüzünden zor duruma düşebilir. Bunu önlemenin yolu, iş programını parayla konuşturmaktır: **nakit akışı tablosu** ve onun grafiği olan **S-eğrisi**.

## 1. Programa maliyet yükle

Her aktiviteye bütçedeki tutarı atanır. Aktivite süresince harcamanın nasıl dağıldığı (eşit, başta yoğun, sonda yoğun) belirlenir. Böylece her ay için planlanan **harcama** ortaya çıkar. Aynı işlem sözleşme fiyatlarıyla yapılınca, planlanan **hakediş geliri** de bulunur.

## 2. Neden "S"?

Projenin başında hazırlık ve mobilizasyon nedeniyle harcama yavaş artar, ortada imalatlar paralel yürüdüğü için hızlanır, sonda ince işler ve kabul süreçleriyle yine yavaşlar. Kümülatif harcamanın zamana göre grafiği bu yüzden "S" biçimindedir. Eğrinin beklenmedik bir şekli (örneğin başta çok dik), programda ya da bütçe dağılımında bir sorun olduğunu gösterebilir.

## 3. Gelir gecikmeli gelir

Harcama yapıldığı ay çıkar; hakediş ise genellikle bir sonraki ay onaylanır ve ödemesi sonra gelir. Bu gecikmeye ek olarak:

- **Teminat ve kesintiler** hakediş tutarını azaltır.
- **Avans** başta nakit girişi sağlar, sonra hakedişlerden mahsup edilir.
- **Fiyat farkı** (kamu işlerinde) gelir tarafına eklenir; endeks varsayımı burada önemlidir. Ayrıntılar [fiyat farkı yazısında](/yazilar/fiyat-farki-nasil-hesaplanir).

## 4. Finansman ihtiyacı

Kümülatif gelir eğrisi ile kümülatif gider eğrisi arasındaki fark, projenin **finansman ihtiyacını** gösterir. Bu farkın en büyük olduğu ay, işletme sermayesi ya da kredi limiti planlamasında esas alınır. Taşeron ödeme vadeleri ve malzeme tedarik koşulları bu açığı doğrudan etkiler.

### 30 gün mü, 60 gün mü?

Şablondaki örnekte toplam harcama 9.350.000 TL, tahsilat ise yapılan işin %90'ı. Harcama hiç değişmeden yalnızca tahsilat gecikmesi bir aydan iki aya çıkıyor:

| Ay | Kümülatif harcama | Açık, 30 gün vade | Açık, 60 gün vade |
|---|---:|---:|---:|
| 3 | 1.450.000 | 865.000 | 1.270.000 |
| 4 | 2.650.000 | 1.345.000 | 2.065.000 |
| 5 | 4.150.000 | 1.765.000 | 2.845.000 |
| **6** | **5.650.000** | **1.915.000** | **3.265.000** |
| 7 | 6.950.000 | 1.865.000 | 3.215.000 |
| 8 | 7.950.000 | 1.695.000 | 2.865.000 |

Her iki durumda da en dar boğaz **6. ay**. Ama 60 günlük vadede bulunması gereken para 1.915.000 TL'den 3.265.000 TL'ye çıkar: aynı iş için **1.350.000 TL**, yani %70 daha fazla işletme sermayesi. Sözleşmede vade pazarlığı yaparken konuşulan tutar budur; bir aylık gecikmenin bedeli teklife finansman gideri olarak yazılmalıdır. Şablonun "Vade" sayfasında gecikme ayını ve tahsil edilen oranı değiştirip kendi rakamınızı görebilirsiniz.

## 5. Planlanan ve gerçekleşen

Proje ilerledikçe gerçekleşen harcama ve hakedişler aynı grafiğe işlenir. Planlanan eğrinin altında kalan gerçekleşen ilerleme, gecikmenin parasal karşılığıdır. Bu karşılaştırmayı bir adım ileri taşıyan yöntem [kazanılmış değer analizidir](/yazilar/kazanilmis-deger-analizi).

## Pratik ipuçları

- Nakit akışını iş programından ayrı bir Excel'de değil, programla aynı kırılımda tutun.
- Enflasyonun yüksek olduğu dönemlerde tabloyu sabit fiyatla değil, endeks varsayımıyla kurun.
- Her ay güncelleyin; nakit akışı tablosu yaşayan bir belgedir.

## Nakit akışı kontrol listesi

- İş programındaki her aktiviteye maliyet ve sözleşme bedeli yüklendi mi?
- Harcama dağılımı (eşit, başta yoğun, sonda yoğun) aktivitenin doğasına uygun mu?
- Hakediş onay ve ödeme süresi gelir tarafında gecikme olarak işlendi mi?
- Avans, avans mahsubu, teminat kesintisi ve teminat iadesi ayrı satırlarda mı?
- Taşeron ve tedarikçi ödeme vadeleri gider tarafına yansıtıldı mı?
- Fiyat farkı tahmini gelir tarafına eklendi mi?

## Sık sorulan sorular

**S-eğrisi neden S şeklindedir?**
İşin başında mobilizasyon ve hazırlık nedeniyle harcama yavaş artar, ortada birçok ekip aynı anda çalıştığı için hızlanır, sonda ince işler ve kapanış nedeniyle yeniden yavaşlar. Kümülatif grafiği bu yüzden S'ye benzer.

**Finansman ihtiyacı nasıl bulunur?**
Her ay kümülatif harcamadan kümülatif tahsilat çıkarılır. Bu farkın en yüksek olduğu ay, projenin ihtiyaç duyduğu en büyük işletme sermayesini gösterir.

**Planlanan ve gerçekleşen eğri ayrışırsa ne yapılır?**
Önce nedenine bakılır: iş mi gecikti, maliyet mi arttı? Bu ayrımı tek tabloda yapmak için [kazanılmış değer analizi](/yazilar/kazanilmis-deger-analizi) kullanılır.

**Nakit akışı ne sıklıkla güncellenmeli?**
Ayda bir, iş programı ve hakediş güncellemesiyle birlikte. Yüksek enflasyon dönemlerinde fiyat farkı tahmini de her ay yenilenmelidir.

**[Nakit akışı ve S-eğrisi şablonunu indir (.xlsx)](/sablonlar/nakit-akisi-s-egrisi-sablonu.xlsx)** · [Tüm şablonlar](/sablonlar)

## Kısaca

S-eğrisi, iş programının finans diliyle anlatımıdır. Gelir ve gider eğrileri arasındaki açığı önceden görmek, projeyi teknik değil finansal bir krizden korur.
