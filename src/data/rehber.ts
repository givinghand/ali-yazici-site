// Şantiye yöneticisi ve teknik ofis rehberi (/rehber, /en/guide): yazılar, araçlar ve sözlük terimleri işin akışına göre.
// posts: yazıların Türkçe adı; tools: araç adı; terms: sözlük kimlikleri. Yeni yazı eklenince uygun aşamaya ekleyin.
export type Stage = { id: string; tr: [string, string]; en: [string, string]; posts: string[]; tools?: string[]; terms?: string[] };
export const STAGES: Stage[] = [
  { id: 'temeller', tr: ['Temeller', 'Şantiyede kim ne yapar, para ve iş nasıl döner? Yeni başlayanlar için önce bu yazılar.'], en: ['Foundations', 'Who does what on site, and how do money and work flow? Start with these posts.'],
    posts: ['santiye-sefi-nedir', 'teknik-ofis-nedir', 'hakedis-nedir', 'yeni-zelanda-ve-turkiye-santiye-kulturu'], terms: ['santiye-sefi', 'teknik-ofis', 'hakedis', 'taseron'] },
  { id: 'teklif', tr: ['Teklif ve maliyet', 'İhaleden önce: metraj, birim fiyat analizi ve yaklaşık maliyetle doğru teklif bedeline ulaşmak.'], en: ['Bid and cost', 'Before the tender: reaching the right bid price through take-off, unit rate analysis and cost estimates.'],
    posts: ['metraj-cikarirken-dogruluk', 'birim-fiyat-analizi-nasil-yapilir', 'yapi-yaklasik-birim-maliyetleri-2026', 'bim-ile-metraj-ve-5d-maliyet'], tools: ['yapi-yaklasik-maliyet', 'kaba-yapi-maliyet'], terms: ['metraj', 'poz', 'birim-fiyat-analizi', 'boq', 'yaklasik-maliyet'] },
  { id: 'sozlesme', tr: ['Sözleşme ve taşeron', 'İmzadan önce: taşeron sözleşmesinde teknik kontroller ve işin sonuna kadar elde tutulan koz.'], en: ['Contract and subcontractors', 'Before signing: technical checks in subcontracts and leverage that lasts until the job is done.'],
    posts: ['taseron-sozlesmesinde-teknik-ofis-kontrolu', 'santiye-taseron-yonetim-proseduru'], terms: ['birim-fiyat-sozlesme', 'goturu-bedel', 'ara-yuz', 'yaptirim-merdiveni', 'teminat'] },
  { id: 'planlama', tr: ['Planlama ve kontrol', 'İş başladığında: iş programı, kritik yol, nakit akışı ve kazanılmış değerle projeyi rakamla izlemek.'], en: ['Planning and control', 'Once work starts: tracking the project in numbers with the programme, critical path, cash flow and earned value.'],
    posts: ['is-programi-ve-kritik-yol', 'nakit-akisi-ve-s-egrisi', 'kazanilmis-deger-analizi'], terms: ['wbs', 'kritik-yol', 's-egrisi', 'evm', 'cpi-spi'] },
  { id: 'hakedis', tr: ['Hakediş ve değişiklik', 'Her ay: hakedişi hatasız hazırlamak, ek işin parasını almak ve fiyat farkını doğru hesaplamak.'], en: ['Payments and variations', 'Every month: preparing payments without errors, getting paid for variations and calculating escalation correctly.'],
    posts: ['hakedis-hazirlarken-yapilan-7-hata', 'ek-is-ve-yeni-birim-fiyat', 'fiyat-farki-nasil-hesaplanir'], tools: ['fiyat-farki'], terms: ['atasman', 'kumulatif', 'fiyat-farki', 'kesinti', 'ek-is'] },
  { id: 'saha', tr: ['Saha, kalite ve doküman', 'Her gün sahada: günlük rapor, beton dökümü kontrolleri, doğru paftayla imalat ve RFI.'], en: ['Site, quality and documents', 'Every day on site: daily reports, pre-pour checks, building from the right drawing and RFIs.'],
    posts: ['gunluk-santiye-raporu-nasil-yazilir', 'beton-dokumu-oncesi-kontrol-listesi', 'dokuman-kontrolu-ve-revizyon-yonetimi'], terms: ['gunluk-rapor', 'paspayi', 'kur', 'revizyon', 'rfi', 'cde'] },
  { id: 'kapanis', tr: ['Kapanış', 'İş bitince: eksik–kusur, kesin hesap, kabul ve teminatın serbest kalması.'], en: ['Close-out', 'When the job ends: snags, final account, acceptance and release of the bond.'],
    posts: ['kesin-hesap-ve-kabul-sureci'], terms: ['eksik-kusur', 'kesin-hesap', 'gecici-kabul'] },
  { id: 'depo', tr: ['Depo ve ASRS projeleri', 'Raf sistemlerinden otomatik depoya: türler, standartlar ve maliyet.'], en: ['Warehouse and ASRS projects', 'From racking systems to automated warehouses: types, standards and cost.'],
    posts: ['depo-raf-sistemleri-cesitleri', 'asrs-nedir', 'asrs-standartlari-fem-en-rehberi', 'asrs-depo-maliyetini-ne-belirler'], tools: ['asrs-anahtar-teslim'], terms: ['asrs', 'stacker-crane', 'raf-tasiyicili', 'en-15512'] },
];
