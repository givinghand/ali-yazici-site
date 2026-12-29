// Yalnız Türkçe açıklama sayfalarında kullanılan, konuya özel temsili örnekler.
export const ARAC_ANLATILARI: Record<string, string> = {
  'fiyat-farki': "Geçen ay pazardan aldığınız aynı marka zeytinyağını bu ay yeniden alırsınız; şişe ve miktar aynı değilse iki fiyatı karşılaştırmanın anlamı kalmaz.",
  'yapi-yaklasik-maliyet': "Aynı büyüklükte iki çantadan biri okul, biri kamp için hazırlanmış olsun; litreleri eşit diye içindekilerin bedeli eşit olmaz. Yapı alanını araca yazmadan önce kullanım amacı ve sınıfı doğrularsınız.",
  'yapi-denetim-bedeli': "Ailenizle bir gezi planlarken dört kişi için ayırdığınız oteli altı kişiye çıkınca aynı bütçeyle bırakamazsınız. Yapı denetim bedelinde de alan ve sınıf değişirse eski sonucu tekrar kullanmak doğru değildir.",
  'kaba-yapi-maliyet': "Yeni bir eve taşınırken kaç koli çıkacağını odaların büyüklüğünden kabaca kestirirsiniz; gerçek sayı eşyaları paketleyince belli olur.",
  'asrs-anahtar-teslim': "İki araç ilanında aynı model yazsın; birinin fiyatına kış lastiği ve bakım dahildir, diğerinde değildir. Otomatik depo tekliflerini de yalnız palet sayısı ve toplam bedelle kıyaslamak aynı hatayı yapar.",
};
export const SABLON_ANLATILARI: Record<string, string> = {
  'hakedis-icmal-sablonu': "Ev arkadaşınızla ortak alışveriş defteri tutarsınız; geçen ay ödediği deterjanı bu ayın hesabına yeniden yazarsanız bakiye şaşar. Hakediş icmalinde de birikimli tutarla bu dönemin ödemesini ayırırsınız.",
  'gunluk-santiye-raporu-sablonu': "Arabanız yolda durduğunda yalnız “geciktim” yazarsanız yarın hangi saatte ne olduğunu hatırlamak zordur. Vinç bekleyen ekibi rapora saat, yer ve etkilenen iş ile kaydedersiniz.",
  'nakit-akisi-s-egrisi-sablonu': "Ayın beşinde kira, yirmisinde maaş varsa ay sonu toplamınız iyi olsa da aradaki günlerde para gerekir. Şablonda tedarikçi ödemesini ve hakediş tahsilatını gerçek tarihlerine yazarsınız.",
  'birim-fiyat-analizi-sablonu': "İki evde aynı makarna pişsin; birinde malzeme kapıda, diğerinde aşçı markete gidip yarım saat sıra bekler. Porsiyon maliyeti yalnız makarnadan oluşmaz.",
  'metraj-cetveli-sablonu': "Terziye verdiğiniz ölçü kâğıdında yalnız “kol 60” yazarsa hangi ceket için olduğunu sonra ararsınız. Metraj cetvelindeki her duvar miktarına mahal, proje ve revizyon eklemek de aynı sebeple önemlidir.",
  'beton-dokum-onay-formu': "Fırına tepsiyi sürmeden önce kapağın kapanıp kapanmadığını kontrol edersiniz; pişirme başladıktan sonra eksik malzemeyi ekleyemezsiniz. Beton pompası kurulmadan rezervasyon, kalıp ve donatı kontrolü de böyle tamamlanır.",
  'uc-haftalik-detay-plan-sablonu': "Hafta sonu misafir gelecekse pasta malzemesinin cumartesi sabah değil, alışverişe çıkmadan önce eksik olduğunu bilmek istersiniz.",
  'kazanilmis-deger-evm-sablonu': "Kitabın yarı parasını ödediniz diye yarısını okumuş olmazsınız. Projede de harcanan tutar tamamlanan işi tek başına göstermez.",
  'ek-is-takip-tablosu': "Lokantada menü dışı bir tatlı istersiniz; sipariş verildi, mutfak yaptı ama hesap fişine yazılmadıysa kasada tartışma çıkar. Ek iş listesinde de talep, onay, imalat ve ödeme ayrı adımlardır.",
  'rfi-ve-dokuman-kayit-listesi': "Aile grubunda buluşma saati değişir; bir kişiye yeni saat ulaşmazsa o eski yerde bekler. Teknik soruya gelen cevabın da ilgili projeye ve sahadaki ekibe ulaşması gerekir.",
  'eksik-kusur-listesi': "Yeni evin kapısını teslim alırken “bir yerde çizik var” demek tamirciye adres vermez. Oda, kapı numarası, fotoğraf ve düzeltme tarihi yazarsanız herkes aynı izi bulur.",
};
export const MALZEME_ANLATILARI: Record<string, string> = {
  'betonarme-malzemeleri': "Bir sandalyenin sağlam ahşaptan yapılması, vidalar yanlış yere takılmışsa oturunca sallanmasını önlemez. Betonarme de beton ve demirin yalnız kendi belgelerinden ibaret değildir.",
  'harc-ve-dolgu': "Masanızın sallanan ayağının altına rastgele karton sıkıştırabilirsiniz; ağır bir makinenin tabanında aynı mantık güvenli değildir. Oradaki boşluğun yük aktarması ve zamanla büzülmemesi gerekir.",
  'celik-ve-baglanti': "Yeni dolap için kalın raf alıp iki zayıf vidayla duvara asarsanız rafın sağlamlığı tek başına yetmez. Çelik yapıda da profil, cıvata, kaynak ve ankraj bir arada çalışır.",
  'duvar-malzemeleri': "Kışın iki mont da aynı kalınlıkta görünür; biri ağırdır, diğeri rüzgârı daha iyi keser. Duvar bloklarının da aynı santimetrede olması aynı ses, ısı ve taşıma davranışını vaat etmez.",
  'siva-ve-boya': "Lekeli bir masaya yeni örtü sermek masayı düzeltmez; örtü bir süre sonra alttaki kabarıklığı gösterir. Boya öncesinde duvardaki nem ve dalga da önce ele alınır.",
  'yalitim-malzemeleri': "Yağmurluğun kumaşı su geçirmez olsun, fermuarı açık kalırsa yine ıslanırsınız. Yalıtım levhası doğru seçilse de boru geçişi ve pencere kenarı açık bırakılırsa sistem kesintiye uğrar.",
  'kaplama-malzemeleri': "Mağazada parlak fayans çok güzel görünür; ıslak girişte kayacağını düşünmeden eve götürürseniz güzel seçim sorun olur. Kaplamada renk kadar kayma, aşınma ve temizlik koşulları da önemlidir.",
  'cati-ve-cephe': "Yeni bir şemsiyenin kumaşı sağlam olsun; telleri ve dikişleri gevşekse ilk rüzgârda iş görmez. Çatı ve cephede de kaplama levhası, alt taşıyıcı ve su tahliye birleşimleri bir sistemdir.",
};
