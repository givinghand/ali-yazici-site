// Danışmanlık sayfası (/danismanlik, /en/consulting): destek verilen konular ve çalışma biçimi.
// yazi, arac, sablon: konunun sitedeki kaynakları (Türkçe kısa adlar). kapak: PostCover çiziminin adı.
export type Baslik = { id: string; kapak: string; tr: [string, string, string[]]; en: [string, string, string[]]; yazi: string[]; arac?: string[]; sablon?: string[] };
export const BASLIKLAR: Baslik[] = [
  { id: 'ihale', kapak: 'ihale-teklif',
    tr: ['İhale ve teklif', 'Teklif vermeden önce ihale dosyasını okuyup kapsamı, eksik bilgileri ve fiyatı etkileyen maddeleri çıkarırım.', ['Şartname ve sözleşme taslağının incelenmesi', 'Miktar cetvelinin (BOQ) fiyatlandırılması', 'Taşeron tekliflerinin aynı kapsamla karşılaştırılması']],
    en: ['Tenders and bids', 'Before you bid, I read the tender file and list the scope, the missing information and the clauses that affect the price.', ['Review of the specification and draft contract', 'Pricing of the bill of quantities (BOQ)', 'Comparison of subcontractor quotes on the same scope']],
    yazi: ['montaj-teklifi-karsilastirma'], sablon: ['birim-fiyat-analizi-sablonu'] },
  { id: 'maliyet', kapak: 'metraj-maliyet',
    tr: ['Metraj ve maliyet', 'Miktarları projeden kontrol eder, birim fiyatın hangi verime dayandığını gösterir ve bütçeyi gerçekleşen maliyetle karşılaştırırım.', ['Metraj kontrolü ve keşif özeti', 'Birim fiyat analizi', 'Bütçe takibi ve tasarruf önerileri']],
    en: ['Take-off and cost', 'I check the quantities against the drawings, show which output each unit rate rests on and compare the budget with actual cost.', ['Quantity check and estimate summary', 'Unit rate analysis', 'Budget tracking and savings proposals']],
    yazi: ['metraj-cikarirken-dogruluk'], arac: ['kaba-yapi-maliyet'], sablon: ['metraj-cetveli-sablonu'] },
  { id: 'hakedis', kapak: 'hakedis',
    tr: ['Hakediş, ek iş ve fiyat farkı', 'Hakediş dosyasını ataşman, kesinti ve önceki dönemlerle birlikte kontrol eder, itiraz çıkabilecek kalemleri önceden işaretlerim.', ['Hakediş ve ataşman kontrolü', 'Ek iş ve yeni birim fiyat dosyası', 'Fiyat farkı hesabı']],
    en: ['Payments, variations and escalation', 'I check the payment file against measurements, deductions and earlier periods, and flag the items likely to be disputed.', ['Payment and measurement check', 'Variation and new unit rate file', 'Price escalation calculation']],
    yazi: ['hakedis-hazirlarken-yapilan-7-hata'], arac: ['fiyat-farki'], sablon: ['hakedis-icmal-sablonu'] },
  { id: 'planlama', kapak: 'is-programi',
    tr: ['İş programı ve ilerleme', 'İş programını sahadaki ilerlemeyle karşılaştırır, bitiş tarihini öteleyen işleri ve nakit ihtiyacını birlikte gösteririm.', ['İş programının kurulması veya kontrolü', 'Aylık ilerleme ve gecikme değerlendirmesi', 'Nakit akışı ve kazanılmış değer takibi']],
    en: ['Schedule and progress', 'I compare the schedule with progress on site and show the activities delaying completion together with the cash they need.', ['Setting up or checking the schedule', 'Monthly review of progress and delay', 'Cash flow and earned value tracking']],
    yazi: ['is-programi-ve-kritik-yol'], sablon: ['nakit-akisi-s-egrisi-sablonu'] },
  { id: 'taseron', kapak: 'taseron',
    tr: ['Taşeron ve sözleşme yönetimi', 'Kimin neyi sağlayacağını, ölçü kuralını ve ödeme koşullarını imzadan önce netleştirir, uygulamayı kayıt altına alacak düzeni kurarım.', ['Taşeron sözleşmesinin imza öncesi kontrolü', 'Kapsam ve sorumluluk tablosu', 'Yazışma, tutanak ve doküman düzeni']],
    en: ['Subcontractors and contracts', 'Before signing, I clarify who provides what, the measurement rule and the payment terms, then set up the records to follow them.', ['Subcontract check before signing', 'Scope and responsibility table', 'Letters, site minutes and document control']],
    yazi: ['taseron-sozlesmesinde-teknik-ofis-kontrolu'], sablon: ['rfi-ve-dokuman-kayit-listesi'] },
  { id: 'depo', kapak: 'asrs-depo',
    tr: ['Otomatik depo (ASRS) projeleri', 'Depo tipini, yaklaşık bütçeyi ve montaj planını birlikte ele alır, tekliflerin aynı kapsamı içerip içermediğini kontrol ederim.', ['Depo tipi ve ön bütçe karşılaştırması', 'Raf ve ekipman tekliflerinin incelenmesi', 'Montaj planı ve kabul testleri hazırlığı']],
    en: ['Automated warehouse (ASRS) projects', 'I look at the warehouse type, the approximate budget and the installation plan together and check that the quotes cover the same scope.', ['Comparison of warehouse types and early budgets', 'Review of racking and equipment quotes', 'Installation plan and preparation for acceptance tests']],
    yazi: ['asrs-depo-maliyetini-ne-belirler'], arac: ['asrs-anahtar-teslim'] },
];
export const ADIMLAR: { tr: [string, string]; en: [string, string] }[] = [
  { tr: ['Konuyu yazarsınız', 'Projenin türünü, hangi aşamada olduğunu ve takıldığınız noktayı kısa bir e-postayla anlatırsınız.'], en: ['You write to me', 'A short email is enough: the type of project, the stage it has reached and where you are stuck.'] },
  { tr: ['Kapsamı belirleriz', 'Hangi belgelere bakılacağını, size ne teslim edileceğini ve süreyi baştan yazıya dökeriz.'], en: ['We agree the scope', 'We write down which documents will be reviewed, what you will receive and by when.'] },
  { tr: ['Belgeleri incelerim', 'Miktarları, fiyatları ve sözleşme maddelerini karşılaştırır, eksik kalan bilgileri size sorarım.'], en: ['I review the documents', 'I compare quantities, prices and contract clauses, and ask you about anything that is missing.'] },
  { tr: ['Sonucu birlikte gözden geçiririz', 'Hesap dosyasını ve önerileri birlikte okuruz; hangi rakamın nereden geldiğini görürsünüz.'], en: ['We go through the result', 'We read the calculation file and the recommendations together, so you can see where each figure comes from.'] },
];
export const ILK_EPOSTA: { tr: string[]; en: string[] } = {
  tr: ['Projenin yeri, türü ve yaklaşık büyüklüğü', 'Şu an hangi aşamada olduğu', 'Cevabını aradığınız soru', 'Elinizdeki belgelerin listesi', 'Varsa ihale, teslim veya ödeme tarihi'],
  en: ['Location, type and approximate size of the project', 'The stage it has reached', 'The question you need answered', 'A list of the documents you have', 'Any tender, handover or payment date'],
};
