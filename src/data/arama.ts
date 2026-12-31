// Arama sorgularının diline göre seçilmiş terim başlıkları (sayfa başlığı ve H1). Listede olmayan terim kendi kalıbıyla yazılır.
import type { Lang } from '../i18n';
export const ARAMA_BASLIK: Record<string, Partial<Record<Lang, string>>> = {
  asrs: { en: 'AS/RS (ASRS): meaning, types and examples', tr: 'AS/RS (ASRS) nedir? Anlamı ve tipleri', de: 'AS/RS (ASRS): Bedeutung, Arten, Beispiele', fr: 'AS/RS (ASRS) : définition et types', es: 'AS/RS (ASRS): qué es y tipos', ru: 'AS/RS (ASRS): что это и какие бывают', ar: 'AS/RS (ASRS): المعنى والأنواع' },
  's-egrisi': { en: 'S-curve: definition, graph and example', tr: 'S-eğrisi nedir? Grafik ve örnek', de: 'S-Kurve: Definition, Grafik, Beispiel', fr: 'Courbe en S : définition, graphique, exemple', es: 'Curva S: definición, gráfico y ejemplo', ru: 'S-кривая: определение, график, пример', ar: 'منحنى S: التعريف والرسم والمثال' },
  kur: { en: 'Curing of concrete: meaning, methods, days', tr: 'Beton kürü nedir? Yöntemler ve süre', de: 'Betonnachbehandlung: Verfahren und Dauer', fr: 'Cure du béton : méthodes et durée', es: 'Curado del hormigón: métodos y plazo', ru: 'Уход за бетоном: способы и сроки', ar: 'معالجة الخرسانة: الطرق والمدة' },
  'eksik-kusur': { en: 'Snag list: meaning, format and example', tr: 'Eksik–kusur (snag) listesi: format ve örnek', de: 'Mängelliste am Bau: Aufbau und Beispiel', fr: 'Liste de réserves : format et exemple', es: 'Lista de repasos: formato y ejemplo', ru: 'Список недоделок: форма и пример', ar: 'قائمة النواقص: الشكل والمثال' },
  'imalat-projesi': { en: 'Shop drawings: meaning, contents, approval', tr: 'İmalat projesi (shop drawing) nedir?' },
  'raf-tasiyicili': { en: 'Rack-supported (rack-clad) warehouse', tr: 'Raf taşıyıcılı (rack-clad) depo nedir?' },
  'stacker-crane': { en: 'Stacker crane (SRM): what it is, how it works', tr: 'İstif makinesi (stacker crane) nedir?' },
  'fem-9851': { en: 'FEM 9.851: stacker crane cycle time', tr: 'FEM 9.851: istif makinesi çevrim süresi' },
  'as-built': { en: 'As-built drawings: meaning and checklist', tr: 'As-built proje nedir? Neler işlenir?' },
};
// Terim sayfasının yanında ayrıca listelenen ilgili yazılar (Türkçe yazı adı)
export const ARAMA_YAZI: Record<string, string[]> = {
  asrs: ['otomatik-depo-birlesim-ve-kabuk', 'otomatik-depo-elektrik-emniyet-parcalari', 'otomatik-depo-tasima-parcalari', 'otomatik-depo-raf-celigi', 'depo-otomasyonunda-yeni-teknolojiler', 'otomatik-depo-tasarimi', 'otomatik-depo-ihalesi', 'otomatik-depo-bakimi', 'otomatik-depo-santiye-montaji', 'otomatik-depo-imalati', 'otomatik-depo-kisaltmalari', 'otomatik-depo-proje-arsivi', 'otomatik-depo-proje-adimlari', 'otomatik-depo-onculeri', 'otomatik-depo-firmalari', 'turkiye-otomatik-depo-projeleri', 'otomatik-depo-tarihi', 'akilli-depo-sistemleri-tipleri', 'istif-makinesi-parcalari', 'robotlu-kutu-depolama', 'dikey-depolama-asansoru', 'asrs-palet-istif-makineli', 'asrs-mini-load', 'asrs-mekikli-depo', 'asrs-raf-tasiyicili-depo', 'asrs-tepsili-depo', 'asrs-yatirimi-geri-donus-suresi'],
  's-egrisi': ['kazanilmis-deger-analizi'], kur: ['sicak-ve-soguk-havada-beton'], 'eksik-kusur': ['daire-teslim-alirken-kontrol-listesi'], 'raf-tasiyicili': ['asrs-raf-tasiyicili-depo'],
};
// Excel şablonu sayfalarında yalnız arama başlığı (sayfa içi ad aynı kalır)
export const ARAMA_SABLON: Record<string, Partial<Record<Lang, string>>> = {
  'eksik-kusur-listesi': { en: 'Snag list format in Excel (free template)', tr: 'Eksik–kusur listesi Excel formatı (ücretsiz)' },
};
