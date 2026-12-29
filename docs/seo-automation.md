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

1. Site derlenir; dizine açık tüm sayfalar (7 dil; yazılar, sözlük, şablonlar, araçlar ve diğerleri) taranır.
2. Search Console'dan son 28 günün sayfa verisi alınır ve her sayfa bir kategoriye ayrılır:

| Kategori | Koşul (28 gün) | Çözüm |
| --- | --- | --- |
| Çok talep gören | 100+ gösterim, sıra 1–30 | Yeni bölüm, soru-cevap, başlık/açıklama, iç bağlantı |
| Görünüyor ama tıklanmıyor | 30–99 gösterim, sıra 1–15, tıklama oranı %2'nin altında | Başlık ve açıklama |
| İlk sayfaya yakın | 30–99 gösterim, sıra 11–30 | Başlık/açıklama, kısa bölüm, iç bağlantı |
| Geride | 30+ gösterim, sıra 30 sonrası | Bölüm, soru-cevap, iç bağlantı |
| İyi gidiyor / Veri az | diğerleri | Dokunulmaz |

3. Kategori başına en çok 5, toplam en çok 12 sayfa işlenir. Değişen sayfa 28 gün yeniden seçilmez.
4. Öneriler `src/data/seo-ek.json` dosyasına yazılır; sayfaların kaynak metni değişmez. Bir öneriyi geri almak için o sayfanın kaydını silmek yeterlidir.
5. Sayfada geçmeyen sayı, dış bağlantı, işaretleme ve yinelenen başlık içeren öneriler uygulanmaz.
6. Testler ve tam derleme geçerse değişiklik kaydedilir, `Yayınla` siteyi yayımlar.
7. Çalışmanın özetinde kategori sayıları, değişen sayfalar ve (10 günlük veri birikince) önce/sonra ölçümü görünür. Arama sorguları yazılmaz.

Metinler yayımlanmadan önce ayrıca insan onayından geçmez.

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

## Haftalık içerik (yeni sayfalar)

`.github/workflows/icerik.yml`, pazartesi yaklaşık 07:23 Türkiye saati.

- Konu kaynakları: Search Console'da karşılığı zayıf aramalar, Google arama kutusu tamamlamaları (resmi olmayan servis) ve mevcut konu haritasındaki boşluklar.
- Yazı haftada en çok 5; sözlük teriminde sınır yok (bir planda en çok 100). Her biri 7 dilde ve çizimiyle eklenir.
- Her öğe yayından önce ayrı bir denetim isteğinden geçer; elenenler `scripts/icerik/state.json` içinde tutulur ve yeniden önerilmez.
- Sayfalar insan onayı olmadan yayımlanır. Bir terimi ya da yazıyı kaldırmak için o haftanın `İçerik:` commit'i geri alınır.
- Claude aboneliğinin kotasını kullanır. Kota ya da süre dolarsa biten içerik yayımlanır, kalanı sonraki hafta yeniden değerlendirilir.
