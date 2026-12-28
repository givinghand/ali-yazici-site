# Haftalık SEO — tek seferlik bağlantılar

Bu depo için hazırlanmıştır: `givinghand/ali-yazici-site`, site: <https://alikyazici.com>.
Claude Code **Pro aboneliği** kullanılır. Claude API anahtarı veya API bakiyesi gerekmez.
Bilgisayarın açık kalması gerekmez; iş GitHub Actions üzerinde çalışır.

## Ali'nin bir kez yapacağı işlemler

### 1. Claude Pro yetkisini GitHub'a ekle

Bilgisayarında Pro hesabına giriş yaptığın Claude Code'un terminalinde çalıştır:

```sh
claude setup-token
```

Giriş isterse mevcut Pro hesabını seç. Oluşan token'ı sohbete, kaynak koda veya ekran görüntüsüne koyma.

1. [GitHub → Actions secrets](https://github.com/givinghand/ali-yazici-site/settings/secrets/actions) sayfasını aç.
2. **New repository secret** seç.
3. Name: `CLAUDE_CODE_OAUTH_TOKEN`; Secret: terminalde oluşturulan token. Kaydet.

Bu akış GitHub'ın kendi token'ını kullandığından ayrıca Claude GitHub App veya kişisel GitHub token'ı kurmana gerek yok.

### 2. Google Search Console için okuma hesabı oluştur

1. [Google Cloud Console](https://console.cloud.google.com/projectcreate) içinde `AKY SEO` gibi bir proje oluştur veya mevcut projenizi seç.
2. Aynı proje seçiliyken [Google Search Console API](https://console.cloud.google.com/apis/library/searchconsole.googleapis.com) sayfasından **Enable / Etkinleştir** seç. Buradaki Google API erişimi, Claude API aboneliği değildir.
3. [Service Accounts / Hizmet hesapları](https://console.cloud.google.com/iam-admin/serviceaccounts) → **Create service account**. Ad: `aky-seo-reader`. Google Cloud proje rolü verme; sonraki izin adımlarını boş bırakabilirsin.
4. Hesabın `...@....iam.gserviceaccount.com` biçimindeki e-posta adresini kopyala.
5. Hesap → **Keys → Add key → Create new key → JSON**. Dosyayı bilgisayarına indir. Özel anahtar içeren bu dosyayı sohbete veya GitHub dosyalarına yükleme.

### 3. Bu hesaba sitenin arama verisini aç

1. [Search Console](https://search.google.com/search-console) içinde `alikyazici.com` mülkünü seç.
2. **Settings / Ayarlar → Users and permissions / Kullanıcılar ve izinler → Add user / Kullanıcı ekle**.
3. Hizmet hesabının e-posta adresini gir; **Restricted / Kısıtlı** erişim ver. Sahiplik verme. Hesabın mülk sahibi olman gerekir.
4. [GitHub Actions secrets](https://github.com/givinghand/ali-yazici-site/settings/secrets/actions) içinde ikinci secret'ı oluştur:
   - Name: `GSC_CREDENTIALS_JSON`
   - Secret: indirdiğin JSON dosyasının **tamamı**; dosya adı veya yolu değil.

Mülk otomatik bulunur: önce `sc-domain:alikyazici.com`, sonra `https://alikyazici.com/` denenir.
Yalnızca `https://www.alikyazici.com/` gibi farklı bir mülkün varsa [Actions variables](https://github.com/givinghand/ali-yazici-site/settings/variables/actions) altında `GSC_SITE_URL` değişkenine Search Console'daki tam mülk kimliğini yaz.

### 4. Otomasyonu etkinleştir ve ilk bağlantı testini çalıştır

1. [Actions variables](https://github.com/givinghand/ali-yazici-site/settings/variables/actions) → **New repository variable**.
2. Name: `SEO_AUTOMATION_ENABLED`, Value: `true`.
3. [Actions → Haftalık SEO](https://github.com/givinghand/ali-yazici-site/actions/workflows/seo.yml) → **Run workflow → main → Run workflow**.
4. İşin yeşile dönmesini kontrol et. İlk seferde hata olursa adım adını paylaşman yeterli; anahtarları paylaşma.

Bu ilk test, geçerli veri ve faydalı öneri varsa siteye gerçek düzenleme gönderebilir. Haftalık onay, CSV aktarımı veya elle yayın işi yoktur.

## Her hafta ne olur?

Pazartesi yaklaşık **06:23 Türkiye saati** çalışır; GitHub zamanlamayı geciktirebilir.

1. Search Console'dan son kesinleşmiş veri günü belirlenir. Verinin tarih sınırı Google'ın Pacific Time dilimine göre ele alınır.
2. Son 28 gün ve önceki 28 günün sayfa verileri çekilir; API sayfaları atlanmaz. Aday sayfaların görünür sorguları da alınır.
3. En az 100 gösterimi, ortalama 1–30 konumu olan mevcut Türkçe yazılar değerlendirilir. Otomasyonun son 28 günde değiştirdiği sayfa tekrar seçilmez.
4. Claude Sonnet, Pro kotandan kullanarak en çok 3 sayfa için SEO başlığı, açıklama ve mevcut ifadeler üzerinden ilgili iç bağlantı önerir.
5. Ayrı doğrulayıcı yalnızca izin verilen değişiklikleri uygular. Bağlam dosyası Claude Code tarafından girişe eklenir; modelin araçları kapalıdır. Model komut çalıştıramaz, dosya okuyamaz veya düzenleyemez; yalnızca yapılandırılmış öneri döndürür.
6. Mevcut testler, otomasyona eklenen güvenlik testleri, tam site derlemesi ve mevcut site denetimi geçerse bot commit atar.
7. `Yayınla` iş akışı yeni main sürümünü tekrar test eder ve GitHub Pages'e yayımlar. GitHub'ın bot commit'lerinde push tetiklememe davranışı ayrıca `workflow_run` ile karşılanır.

Başka bir commit test sırasında main'e gelirse otomasyon onu zorla ezmez, o çalışmada yayın yapmaz. Sonraki haftanın analizi güncel içerikle yeniden başlar.

## İlk sürümün sınırları

- Türkçe blog yazıları kapsamdadır; diğer diller, hesap motorları, mevzuat bilgisi, fiyatlar, CV, ana başlıklar, tarihler ve teknik cevaplar otomatik değiştirilmez.
- Yazının gövdesine yeni teknik cümle eklenmez. İç bağlantı yalnızca mevcut benzersiz bir ifadeye, mevcut yayımlanmış bir başka Türkçe yazıya eklenebilir.
- Sayfa başına en çok 2 bağlantı; kod, başlık, tablo ve mevcut bağlantı satırlarında değişiklik yok.
- Düşük veri, yararlı değişiklik olmaması veya bekleme süresi nedeniyle sıfır değişiklik normaldir. Sistem sırf çalışmış olmak için içerik değiştirmez.
- Search Console API tüm sorguları garanti etmez; anonimleştirilmiş sorgular görünmeyebilir. Dönem farkları neden-sonuç veya sıralama artışı garantisi sayılmaz.
- Ham sorgular/ölçümler depoya, siteye veya indirilebilir Actions artifact'larına kaydedilmez. Geçici giriş dosyaları temizlenir. Bu veriler analiz için yetkilendirdiğin Claude hesabına gönderilir.
- Her commit'te değişen dosyaları ve `scripts/seo/state.json` geçmişini görebilirsin. Genel Actions özeti yalnızca uygun/değişen yazı sayısını ve çalışma durumunu verir; özel sorguları içermez.

## Rapor, hata ve durdurma

[Haftalık SEO çalışmalarını](https://github.com/givinghand/ali-yazici-site/actions/workflows/seo.yml) açarak son çalışmanın yeşil/kırmızı durumunu ve özetini görebilirsin. GitHub profilinde **Settings → Notifications → Actions → Send notifications for failed workflows only** tercihini açarsan hata bildirimleri GitHub tarafından gönderilir. Bu tercih hesabında ayrıca doğrulanmadı.

| Durum | Davranış / çözüm |
| --- | --- |
| İş `skipped` | `SEO_AUTOMATION_ENABLED=true` ve main dalını kontrol et. |
| Eksik secret | Adı yazılı olan GitHub secret'ını ekle. |
| Google 401/403 | API etkinliği, doğru proje/JSON anahtarı ve doğru mülkte hizmet hesabı erişimini kontrol et. |
| Claude giriş/kota hatası | Pro kullanım sınırı dolmuş veya token geçersiz olabilir; normal sonraki çalışma yeniden dener. Giriş yenilemek gerekiyorsa `claude setup-token` ile secret'ı yenile. |
| Uygun yazı yok | Henüz yeterli kesinleşmiş arama verisi olmayabilir. Otomasyon sonraki hafta yeniden değerlendirir. |
| Öneri doğrulaması/test/derleme hatası | Bu çalışma otomatik içerik commit'i göndermez. |
| Main çalışma sırasında değişti | Güvenli biçimde durur; sonraki hafta tekrar değerlendirir. |
| SEO başarılı, `Yayınla` başarısız | Commit vardır, yayın güncellenmemiştir. Yayınla adımındaki hatayı düzeltip onu yeniden çalıştır. |
| Otomasyonu durdur | `SEO_AUTOMATION_ENABLED=false` yap. |

Normal haftalarda işlem istemez. Pro kullanım sınırı, yetki iptali veya token süresi dolması gibi durumlarda tamamen müdahalesiz çalışma garanti edilemez. Ek Claude API harcamasına otomatik geçiş yoktur.

## Geliştirici doğrulaması

```sh
npm ci --ignore-scripts
npm test
npm run build
```

Girişler `scripts/seo/run.mjs collect`, öneri doğrulaması `apply`, testlerden sonraki dar kapsamlı Git işlemi `commit` komutuyla yürür. `SEO_PLAN` yalnızca yapılandırılmış JSON önerisidir; shell içine genişletilmez. Google ve Claude bağlantılarının uçtan uca testi gerçek yetkilendirmeler eklendikten sonra yapılabilir.

## Resmî kaynaklar

- [Claude Code GitHub Actions: Pro OAuth ve setup-token](https://code.claude.com/docs/en/github-actions)
- [Claude CLI: araç sınırı, izinler, JSON şeması](https://code.claude.com/docs/en/cli-reference)
- [Search Console Search Analytics API](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)
- [Search Console API yetkilendirmesi](https://developers.google.com/webmaster-tools/v1/how-tos/authorizing)
- [Search Console kullanıcı ve izinleri](https://support.google.com/webmasters/answer/7687615)
- [GitHub: GITHUB_TOKEN ile başka iş akışlarını tetikleme](https://docs.github.com/en/actions/how-tos/writing-workflows/choosing-when-your-workflow-runs/triggering-a-workflow)
