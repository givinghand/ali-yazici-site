# Ali K. Yazıcı — kişisel site

Astro ile üretilen, Türkçe ve İngilizce birebir eş içerikli statik site: tek ana sayfa (özet, yaklaşım, projeler, firmalar, profil, araçlar, yazılar, iletişim; başta içindekiler), proje dosyaları, araçlar (hesap motorları), yazılar (blog) ve yayınlar. Sunucu, veritabanı ya da yönetim paneli yoktur; site yalnızca HTML/CSS/JS dosyalarından oluşur ve **GitHub Pages** üzerinde yayınlanır.

## Günlük kullanım

| Ne yapmak istiyorsunuz | Nereye dokunursunuz |
|---|---|
| Blog yazısı eklemek | `src/content/yazilar/_SABLON.md` dosyasını kopyalayın, adını değiştirin, `draft: false` yapın. öbür dillerdekiler aynı dosya adıyla `src/content/yazilar/<dil>/` içine. Kategorisi `src/data/kategoriler.ts` → `YERLER` listesine yazılır |
| Yazı kategorisi ya da alt konu eklemek | `src/data/kategoriler.ts`; yeni ana konunun İngilizce adresi `src/data/adresler.ts` → `KONU_EN`, öbür dillerdeki adı `src/data/i18n/<dil>.json` |
| Kategori sayfasının düzeni | `src/components/KatSayfa.astro` (kart: `KatKart.astro`). Yazı konuları, Gündem, Şablonlar, Mevzuat ve sözlük konuları aynı düzeni kullanır; yeni kategori sayfası da bununla kurulur |
| Sözlük konusu eklemek | `src/data/sozluk-konu.ts`; İngilizce adresi `src/data/adresler.ts` → `SOZLUK_EN` |
| Sözlük terimi eklemek | Metin `src/data/genel/<bölüm>.ts` ve 6 dil klasörü; konusu `src/data/sozluk-konu.ts` (yazılmazsa derleme durur); çizimi `scripts/sozluk/`; İngilizce adresi `src/data/adresler.ts` → `TERIM_EN` |
| Yapı malzemesi grubunun metni | `src/data/malzeme/<dil>.ts`; gruplar `sozluk-konu.ts` → `malzeme`, adresleri `adresler.ts` → `GRUP_EN` |
| Sayfa çevirisi / dil eşleşmesi | `src/i18n.ts` (TR ↔ EN adres eşlemesi); bileşenlerde metinler `T('Türkçe', 'English')` biçiminde yan yanadır |
| Makale / dergi yayını eklemek | `src/content/yayinlar/_SABLON.md` ile aynı şekilde; PDF'i `public/yayinlar/` içine koyun |
| CV bilgisini güncellemek | `src/data/cv.json` (TR ve EN). Hakkımda sayfası, proje dosyaları ve 7 dildeki CV PDF'i aynı dosyadan beslenir; PDF'ler her yayında kendiliğinden yeniden üretilir, ayrıca bir şey yapmak gerekmez |
| Yeni hesap motoru eklemek | `src/pages/araclar/<ad>.astro` oluşturun, `src/data/tools.ts` içine kaydını ekleyin |
| Firma logosu eklemek | `public/logos/<kisa-ad>.svg` (ör. `tekfen-construction.svg`, `kalyon-insaat.png`); dosya varsa şeritte baş harfler yerine logo görünür |
| ASRS motorunun katsayıları / listeleri | `src/lib/asrs.js` (Excel'deki "Arka Hesap Kitap" sayfasının karşılığı) |

GitHub web arayüzünde bir dosyayı düzenleyip kaydettiğinizde site 1–2 dakikada otomatik yeniden yayınlanır (Actions → **Yayınla**).

## Canlı piyasa verisi

`scripts/fetch-market.mjs`, her iş günü iki kez **Piyasa verisi** iş akışıyla çalışır ve `public/data/piyasa.json` dosyasını günceller:

- **Döviz:** TCMB günlük bülteni (`tcmb.gov.tr/kurlar/today.xml`), EUR / USD / GBP / CHF döviz satış; son ~30 iş gününün EUR geçmişi.
- **TÜFE ve Yİ-ÜFE:** TCMB'nin yayımladığı TÜİK aylık değişim tabloları; aylık oranlardan zincirleme endeks üretilir (baz ay seçimi sitede yapılır).

Aynı iş akışı `scripts/fetch-endeks.mjs` ile `public/data/endeks.json` dosyasını da günceller: Yapım İşleri Fiyat Farkı Esasları'nda kullanılan Yİ-ÜFE alt sektör endeksleri (16, 19, 23, 24, 28 ve alt kırılımları, genel), TÜFE ve brüt asgari ücret serisi (TÜİK verisinin hakedis.org derlemesi).

**Sitede hiçbir yerde elle kur, endeks ya da asgari ücret girilmez:** ASRS motoru, fiyat farkı hesaplayıcısı ve kaba yapı motoru bu iki dosyadan otomatik beslenir. Anahtar gerektirmez. Bir kaynak yanıt vermezse önceki değer korunur, uydurma veri yazılmaz; sayfa piyasa dosyasını okuyamazsa yedek olarak `open.er-api.com` kuru otomatik kullanılır.

Elle güncellemek için: Actions → Piyasa verisi → Run workflow, ya da yerelde `npm run market`.

## ASRS anahtar teslim hesap motoru

`ASRS_Anahtar_Teslim_Hesap_Motoru_AKY_v9.xlsx` modelinin birebir JavaScript karşılığıdır (`src/lib/asrs.js`). Excel'in yuvarlama (ROUND / ROUNDUP), "EKSİK VERİ / EKSİK FİYAT" metin yayılımı ve formül önceliği korunmuştur. Dört farklı senaryo LibreOffice ile yeniden hesaplanan Excel çıktısıyla hücre hücre karşılaştırılmış ve tamamı eşleşmiştir.

## Komutlar

```bash
npm install          # ilk kurulum
npm run dev          # http://localhost:4321 adresinde canlı önizleme
npm run build        # dist/ klasörüne üretim çıktısı
npm run market       # piyasa verisini (kur, TÜFE, Yİ-ÜFE) yeniden çek
npm run cv           # yalnız CV PDF'lerini yeniler (dist/cv/); npm run build içinde kendiliğinden çalışır
npm run og           # og.png ve sayfa bazlı paylaşım görsellerini (public/og/) üretir
```

`npm run build` (CV PDF'leri) ve `npm run og` için tarayıcı ve Python `pypdf` gerekir: `npx playwright-core install chromium`, `pip install pypdf`.

- **CV:** Tek tip, tek sütunlu, ATS uyumlu. `scripts/cv-pdf.mjs` İlk sayfa kapaktır (`src/components/CvKapak.astro`); sonrasında bütün görev maddeleri basılır, sayfa sınırı yoktur. Metinlerdeki `{butce}`, `{butceM}` ve `{tasarruf}` toplamlardan hesaplanır, elle yazılmaz. Kaynak: `src/pages/cv/[lang].astro`; veriler `cv.json`'dan. PDF'e başlık, yazar ve anahtar kelime bilgisi `scripts/pdf-meta.py` ile yazılır. CV'deki site adresi `src/data/site.ts` → `PUBLIC_SITE`.
- **Proje dosyaları:** `/projeler/<firma>` ve `/en/projects/<firma>` her deneyimden otomatik üretilir. Bir deneyime `"case": { "challenge": "…", "approach": "…", "result": "…", "lesson": "…" }` eklenirse ayrı bölümler olarak görünür.
- **Paylaşım görselleri:** Liste `src/data/og.ts`. Yeni yazı ya da sayfa ekledikten sonra `npm run og` çalıştırıp `public/og/` klasörünü commit edin.
- **Görsel künyeleri:** Görsellere başlık, açıklama, anahtar kelime ve hak sahibi bilgisi (XMP) `scripts/img-meta.py` ile gömülür (`npm run img-meta`; `npm run og` sonunda kendiliğinden çalışır). Yazı fotoğrafları `src/data/post-images.json`'daki alt metinden açıklayıcı dosya adıyla (`<alt-metin>.webp`) kaydedilir. Görseller `/sitemap-images.xml` görsel site haritasında listelenir.
- **Excel şablonları:** `python3 scripts/sablonlar.py [modül …]` `scripts/sablon/` altındaki 11 modülden örnekli ve boş dosyaları üretir, sayfa listesini `src/data/sablon-sayfalar.json`'a yazar (openpyxl ve LibreOffice gerekir). Ekran görüntüleri: `python3 scripts/sablon-gorsel.py`. Kabul testleri: `python3 tests/sablonlar_test.py`.
- **Excel şablonlarının belge özellikleri:** `scripts/xlsx-meta.py` (yazar, başlık, anahtar kelimeler); `scripts/sablonlar.py` sonunda kendiliğinden çalışır.
- **Fontlar:** `src/assets/fonts/` altında yerel kopya; Google'a istek gitmez.

## Yayın: GitHub Pages

- `.github/workflows/deploy.yml` → `main`'e her push'ta derler ve yayınlar. Pages ayarı: **Settings → Pages → Source: GitHub Actions**.
- Site `https://alikyazici.com` adresinde, kökte yayınlanır (taban yolu `/`). `public/CNAME` alan adını kayıt altında tutar; asıl ayar Settings → Pages → **Custom domain**. Eski `givinghand.github.io/ali-yazici-site/` adresleri GitHub tarafından yeni alan adına kendiliğinden yönlendirilir.
- `scripts/base-path.mjs` yalnız bir alt dizinde (ör. github.io proje adresi) yayınlanırsa bağlantılara taban yolu ekler; kökte hiçbir şey yapmaz.

### Alan adı (alikyazici.com, Hostinger)

1. Hostinger DNS paneli: kök (`@`) için dört `A` kaydı `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; `www` için `CNAME` → `givinghand.github.io`. Hostinger'ın varsayılan `A @` ve `CNAME www` kayıtları silinir.
2. DNS doğrulandıktan sonra Settings → Pages → **Enforce HTTPS**.
3. Alan adını hesaba kilitlemek için: GitHub → Settings (profil) → Pages → **Add a verified domain**.
4. Alan adı değişirse: `astro.config.mjs` (SITE), `src/data/site.ts` (PUBLIC_SITE), `public/CNAME`; ardından `npm run og` ve `python3 scripts/sablonlar.py`.

## Güvenlik

- **Hesap:** GitHub hesabında iki adımlı doğrulama (2FA, tercihen passkey veya authenticator) açık olsun.
- **Yazma yetkisi:** Depoya kimseyi collaborator olarak eklemeyin. Dışarıdan biri ancak pull request önerebilir; siz onaylamadan hiçbir şey yayına girmez.
- **Dal koruması:** `main` için force push ve silme kapalı.
- **İş akışları:** En az yetkiyle çalışır (`contents: read`, yalnızca piyasa iş akışı `contents: write`). Tüm Actions sürümleri commit SHA'sına sabitlenmiştir; Dependabot haftalık güncelleme PR'ı açar.
- **İçerik Güvenlik Politikası (CSP):** Her sayfada Astro'nun ürettiği, betik özetlerine (hash) dayalı CSP vardır; sayfaya sonradan dışarıdan betik enjekte edilemez, veri yalnızca kendi alan adına ve kur yedeği `open.er-api.com`'a gönderilebilir.
- **Gizli bilgi yok:** Sitenin hiçbir anahtar veya şifreye ihtiyacı yoktur. `public/` ve depodaki her şey herkese açıktır; kişisel belge veya gizli dosya koymayın.
- **Gizlilik:** Hesap motorları tamamen tarayıcıda çalışır; girilen veriler yalnızca ziyaretçinin cihazında (`localStorage`) tutulur, hiçbir sunucuya gönderilmez.

## ASRS aracı — İngilizce sürüm
`src/components/AsrsTool.astro` iki dilli ortak bileşendir: `/araclar/asrs-anahtar-teslim` (TR) ve `/en/tools/asrs-turnkey` (EN). Hesap motoru aynıdır; görünen metinler `src/lib/asrs-en.js` sözlüğünden çevrilir, kayıtlı girdiler her iki dilde ortaktır.

## Ziyaret istatistiği (isteğe bağlı)
Kapalı gelir. GoatCounter (çerezsiz, ücretsiz) hesabı açıp GitHub → Settings → Secrets and variables → Actions → **Variables** altına `GOATCOUNTER` = hesap kodu girerseniz bir sonraki yayında sayaç ve gerekli CSP izinleri otomatik eklenir.
