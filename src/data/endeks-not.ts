// Aylık maliyet sayfalarında tablonun nasıl okunacağını anlatan kısa notlar (o ayın kendi verisine göre).
// Yüzdeler elle yazılmaz: d(kod, ay sayısı) seriden okunur. Notu olmayan ayda paragraf çıkmaz.
import { E, type Cumle } from '../lib/cumle';
type D = (kod: string, ay?: number) => string;
export const ENDEKS_NOT: Record<string, { tr: (d: D) => string; en: (d: D) => Cumle }> = {
  '2025-12': {
    tr: (d) => `Bakırdaki ${d('24.44')} değişimin karşısında akaryakıt ${d('19.2')} hareket etti. İkisi de karkas hesabında kullanılmıyor. Karkas tutarını hazır beton, demir-çelik, ağaç ürünleri ve TÜFE belirliyor.`,
    en: (d) => E`Copper moved ${d('24.44')} while fuel moved ${d('19.2')}. Neither is used in the frame calculation, which follows ready-mix concrete, iron and steel, wood products and CPI.` },
  '2026-01': {
    tr: (d) => `Bakır ${d('24.44')} değişti. Yıl değişiminde iki karşılaştırmayı karıştırmayın: aylık değişim Aralık 2025’i, yıllık değişim Ocak 2025’i baz alır.`,
    en: (d) => E`Copper moved ${d('24.44')}. At the turn of the year keep the two comparisons apart: the monthly change is against December 2025, the annual change against January 2025.` },
  '2026-02': {
    tr: (d) => `Akaryakıt ${d('19.2')}, çimento ${d('23.51')} değişti. Bir projede ikisinin payı aynı değildir. Bütçeye etkisini bulmak için her değişimi kendi kaleminin tutarıyla çarpın.`,
    en: (d) => E`Fuel moved ${d('19.2')} and cement ${d('23.51')}. They do not carry the same weight in a project. Multiply each change by the amount of its own item to see the effect on the budget.` },
  '2026-03': {
    tr: (d) => `Akaryakıt satırındaki ${d('19.2')}, 19.2 kodlu rafine petrol ürünleri üretici fiyat serisidir. Pompa fiyatındaki değişim değildir. Fiyat farkında motorin için sözleşmedeki kaynağı kullanın.`,
    en: (d) => E`The ${d('19.2')} in the fuel row is the producer price series for refined petroleum products (code 19.2). It is not the change in the pump price. For diesel in a price adjustment, use the source named in the contract.` },
  '2026-04': {
    tr: (d) => `Akaryakıt bu ay ${d('19.2')} değişti. Mart ve nisan yüzdelerini toplamayın: endeks düzeylerinden hesaplanan iki aylık değişim ${d('19.2', 2)}.`,
    en: (d) => E`Fuel moved ${d('19.2')} this month. Do not add the March and April percentages: the two-month change calculated from the index levels is ${d('19.2', 2)}.` },
  '2026-05': {
    tr: (d) => `Bakır ${d('24.44')}, akaryakıt ${d('19.2')} değişti. İki seri ters yönde gitti ve hiçbiri karkas hesabına girmiyor. Bu ayki karkas artışını onlarla açıklamayın.`,
    en: (d) => E`Copper moved ${d('24.44')} and fuel ${d('19.2')}. The two series went in opposite directions and neither enters the frame calculation, so they do not explain this month’s change in the frame cost.` },
  '2026-06': {
    tr: (d) => `Çimento ${d('23.51')} değişti. Hazır beton fiyatı bu satırla değil, 23.63 kodlu hazır beton serisiyle güncelleniyor (${d('23.63')}).`,
    en: (d) => E`Cement moved ${d('23.51')}. The ready-mix concrete price is not updated with this row but with the ready-mix series, code 23.63 (${d('23.63')}).` },
  '2026-07': {
    tr: (d) => `Demir-çelik ${d('24.1')} değişti. Tonaj aynı kalsa da bütçe değişir: geçen ayki fiyatla 1.000.000 TL olan donatı malzemesi bu ay yaklaşık ${d('tl:24.1')} TL olur.`,
    en: (d) => E`Iron and steel moved ${d('24.1')}. The budget changes even if the tonnage does not: rebar worth TRY 1,000,000 at last month’s price comes to about TRY ${d('tl:24.1')} this month.` },
  '2026-08': {
    tr: (d) => `Çelik boru ve profil ile kereste bu ay neredeyse yerinde kaldı, bu yüzden tabloda ${d('24.2')} görünüyor. Hareketin büyüğü akaryakıtta (${d('19.2')}).`,
    en: (d) => E`Steel pipes and sections and sawn timber barely moved this month, so the table shows ${d('24.2')}. The larger movement was in fuel (${d('19.2')}).` },
  '2026-09': {
    tr: (d) => `Akaryakıt ${d('19.2')}, kereste ${d('16.1')} değişti. Sıralama yalnız bu tabloda izlenen seriler arasındadır, bütün inşaat malzemelerini kapsamaz.`,
    en: (d) => E`Fuel moved ${d('19.2')} and sawn timber ${d('16.1')}. The ranking covers only the series followed in this table, not every construction material.` },
  '2026-10': {
    tr: (d) => `Çimento ${d('23.51')}, alüminyum ${d('24.42')} değişti. Üstteki cümle aylık değişimi anlatır. Tablo ise yıllık değişime göre sıralıdır.`,
    en: (d) => E`Cement moved ${d('23.51')} and aluminium ${d('24.42')}. The sentence above describes the monthly change, while the table is sorted by annual change.` },
  '2026-11': {
    tr: (d) => `Çelik boru ve profil ${d('24.2')} değişti. Donatının bağlı olduğu seri bu satır değil, 24.1 kodlu demir-çeliktir (${d('24.1')}).`,
    en: (d) => E`Steel pipes and sections moved ${d('24.2')}. Rebar does not follow this row but iron and steel, code 24.1 (${d('24.1')}).` },
};
