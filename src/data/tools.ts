// Araçlar kataloğu. Yeni bir motor eklemek için:
// 1) src/pages/araclar/<slug>.astro sayfasını oluşturun
// 2) Buraya bir kayıt ekleyin, status: 'live' yapın.
export type Tool = { slug: string; name: string; text: string; status: 'live' | 'beta' | 'planned'; tags: string[] };

export const tools: Tool[] = [
  { slug: 'kaba-yapi-maliyet', name: 'Kaba yapı maliyet motoru', text: 'Alan, kat ve yapı tipinden beton, donatı ve kalıp metrajını türetir; birim fiyatlarla kaba yapı maliyetini kalem kalem hesaplar.', status: 'beta', tags: ['Maliyet', 'Metraj'] },
  { slug: 'hakedis-fiyat-farki', name: 'Hakediş ve fiyat farkı', text: 'Aylık imalat miktarlarından hakediş tutarı, kesintiler ve endeks bazlı fiyat farkı.', status: 'planned', tags: ['Hakediş'] },
  { slug: 'nakit-akisi', name: 'Nakit akışı ve S-eğrisi', text: 'İş programından aylık harcama dağılımı, kümülatif S-eğrisi ve finansman ihtiyacı.', status: 'planned', tags: ['Planlama', 'Finans'] },
  { slug: 'ihale-teklif', name: 'İhale teklif analizi', text: 'Taşeron tekliflerini kalem bazında karşılaştırma, risk payı ve kâr senaryoları.', status: 'planned', tags: ['İhale'] },
];
