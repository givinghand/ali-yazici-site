// İngilizce yazıların adresleri: içerik dosyaları Türkçe adla tutulur (src/content/yazilar/en/<tr-ad>.md),
// yayın adresi İngilizce anahtar kelimeyle verilir. Yeni bir İngilizce yazı eklenince buraya da eklenir;
// eklenmezse Türkçe adla yayınlanır. Eski (Türkçe adlı) İngilizce adresler yeni adrese yönlendirilir.
export const EN_SLUG: Record<string, string> = {
  'asrs-depo-maliyetini-ne-belirler': 'what-drives-asrs-warehouse-cost',
  'asrs-nedir': 'what-is-asrs-automated-warehouse',
  'asrs-standartlari-fem-en-rehberi': 'asrs-standards-guide-fem-en-vdi',
  'bim-ile-metraj-ve-5d-maliyet': 'bim-quantity-takeoff-and-5d-cost',
  'birim-fiyat-analizi-nasil-yapilir': 'how-to-do-unit-rate-analysis',
  'depo-raf-sistemleri-cesitleri': 'warehouse-racking-system-types',
  'dokuman-kontrolu-ve-revizyon-yonetimi': 'construction-document-control-and-revisions',
  'ek-is-ve-yeni-birim-fiyat': 'variations-and-new-unit-rates',
  'fiyat-farki-nasil-hesaplanir': 'price-escalation-calculation-turkish-public-works',
  'hakedis-hazirlarken-yapilan-7-hata': 'progress-payment-7-common-mistakes',
  'hakedis-nedir': 'what-is-a-progress-payment-hakedis',
  'is-programi-ve-kritik-yol': 'construction-schedule-and-critical-path',
  'kazanilmis-deger-analizi': 'earned-value-analysis-evm',
  'kesin-hesap-ve-kabul-sureci': 'final-account-and-acceptance',
  'merhaba': 'hello',
  'metraj-cikarirken-dogruluk': 'quantity-takeoff-accuracy',
  'nakit-akisi-ve-s-egrisi': 'cash-flow-and-s-curve',
  'taseron-sozlesmesinde-teknik-ofis-kontrolu': 'subcontract-review-technical-office-checklist',
  'santiye-taseron-yonetim-proseduru': 'construction-subcontractor-management-procedure',
  'teknik-ofis-nedir': 'what-is-a-construction-technical-office',
  'yeni-zelanda-ve-turkiye-santiye-kulturu': 'new-zealand-vs-turkey-construction-site-culture',
  'yapi-yaklasik-birim-maliyetleri-2026': 'turkey-building-unit-costs-2026',
  'santiye-sefi-nedir': 'what-does-a-site-manager-do',
  'gunluk-santiye-raporu-nasil-yazilir': 'daily-site-report-guide',
  'beton-dokumu-oncesi-kontrol-listesi': 'concrete-pour-checklist',
  'kaba-insaat-yapi-yaklasik-maliyet-farki': 'structural-frame-vs-official-building-cost',
  'asrs-yatirimi-geri-donus-suresi': 'asrs-payback-period',
  'asrs-testinde-durus-kaydi': 'asrs-test-downtime-record',
  'wms-wcs-plc-palet-izi': 'wms-wcs-plc-pallet-trace',
  'fat-ve-sat-tekrar-test': 'fat-sat-retest-decision',
  'vinc-beklemesi-ve-ekip': 'crane-waiting-time-and-crew',
  'eksik-parca-ve-raf-modulu': 'missing-parts-and-rack-modules',
  'montaj-teklifi-karsilastirma': 'comparing-erection-quotes',
  'kalip-metraji-iki-olcum-kurali': 'formwork-measurement-two-rules',
  'hakedis-ve-tahsilat-tarihleri': 'approved-payment-to-cash',
  'santiye-envanter-takibi': 'construction-site-inventory-tracking',
  'hakedis-ingilizce-karsiligi': 'hakedis-in-english',
};
const TR_SLUG: Record<string, string> = Object.fromEntries(Object.entries(EN_SLUG).map(([t, e]) => [e, t]));
// İçerik kimliği (en/<tr-ad>) ya da Türkçe ad → İngilizce adres parçası
export const enSlug = (idOrTr: string) => { const t = idOrTr.replace(/^[a-z]{2}\//, ''); return EN_SLUG[t] || t; };
// İngilizce adres parçası → Türkçe ad
export const trSlug = (en: string) => TR_SLUG[en] || en;
