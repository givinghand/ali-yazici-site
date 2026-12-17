# Ali Yazıcı — kişisel site

Astro ile üretilen statik site: ana sayfa, hakkımda, projeler, araçlar (hesap motorları), yazılar (blog), yayınlar ve İngilizce profil. Sunucu, veritabanı ya da yönetim paneli yoktur; site yalnızca HTML/CSS/JS dosyalarından oluşur.

## Günlük kullanım

| Ne yapmak istiyorsunuz | Nereye dokunursunuz |
|---|---|
| Blog yazısı eklemek | `src/content/yazilar/_SABLON.md` dosyasını kopyalayın, adını değiştirin, `draft: false` yapın |
| Makale / dergi yayını eklemek | `src/content/yayinlar/_SABLON.md` ile aynı şekilde; PDF'i `public/yayinlar/` içine koyun |
| CV bilgisini güncellemek | `src/data/cv.json` (TR ve EN). Ardından `npm run cv` ile PDF'leri yeniden üretin |
| Yeni hesap motoru eklemek | `src/pages/araclar/<ad>.astro` oluşturun, `src/data/tools.ts` içine kaydını ekleyin |
| Alan adını değiştirmek | `astro.config.mjs` içindeki `SITE` satırı |

GitHub web arayüzünden bir `.md` dosyası düzenleyip kaydettiğinizde Cloudflare siteyi 1–2 dakikada otomatik yeniden yayınlar.

## Komutlar

```bash
npm install          # ilk kurulum
npm run dev          # http://localhost:4321 adresinde canlı önizleme
npm run build        # dist/ klasörüne üretim çıktısı
npm run cv           # CV PDF'leri (public/cv/) ve paylaşım görselini (public/og.png) yeniden üretir
```

`npm run cv` için Playwright gerekir: `npm i -D playwright && npx playwright install chromium`.

## Yayına alma (Cloudflare Pages, ücretsiz)

1. Bu klasörü **özel (private)** bir GitHub deposuna gönderin.
2. Cloudflare panelinde: Workers & Pages → Create → Pages → Connect to Git → depoyu seçin.
3. Framework preset: **Astro** · Build command: `npm run build` · Output: `dist`.
4. Ortam değişkeni: `SITE_URL=https://alanadiniz.com`.
5. Custom domains → alan adını ekleyin (alan adı Cloudflare'deyse DNS kendiliğinden ayarlanır, SSL ücretsizdir).

## Güvenlik kontrol listesi

- GitHub ve Cloudflare hesaplarında iki adımlı doğrulama (2FA) açık olsun.
- Depo özel kalsın; başka kimseye yazma yetkisi vermeyin.
- GitHub → Settings → Branches: `main` için branch protection (force push ve silme kapalı).
- Siteye gizli anahtar, şifre veya kişisel belge koymayın: `public/` içindeki her şey herkese açıktır.
