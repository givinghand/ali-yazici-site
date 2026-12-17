// Araçlar kataloğu. Yeni bir motor eklemek için:
// 1) src/pages/araclar/<slug>.astro sayfasını oluşturun
// 2) Buraya bir kayıt ekleyin, status: 'live' yapın.
export type Tool = { slug: string; name: string; text: string; status: 'live' | 'beta' | 'planned'; tags: string[] };

export const tools: Tool[] = [
  { slug: 'asrs-anahtar-teslim', name: 'ASRS anahtar teslim hesap motoru', text: 'Otomatik depo projelerinde çelik yapı, stacker crane, konveyör, saha işleri ve yazılımı tek BOQ’da toplar; canlı TCMB kuru ve TÜFE / Yİ-ÜFE ile teklif bedelini hesaplar.', status: 'live', tags: ['Maliyet', 'ASRS', 'Canlı veri'] },
  { slug: 'kaba-yapi-maliyet', name: 'Kaba yapı maliyet motoru', text: 'Alan, kat ve yapı tipinden beton, donatı ve kalıp metrajını türetir; birim fiyatlarla kaba yapı maliyetini kalem kalem hesaplar.', status: 'beta', tags: ['Maliyet', 'Metraj'] },
  { slug: 'fiyat-farki', name: 'Yİ-ÜFE fiyat farkı hesaplayıcı', text: 'Kamu yapım işlerinde F = An × B × (Pn − 1): TÜFE ve Yİ-ÜFE canlı dolar, ağırlıklı formül veya genel endeks yöntemiyle hakediş fiyat farkını hesaplar.', status: 'live', tags: ['Hakediş', 'Fiyat farkı', 'Canlı veri'] },
  { slug: 'nakit-akisi', name: 'Nakit akışı ve S-eğrisi', text: 'İş programından aylık harcama dağılımı, kümülatif S-eğrisi ve finansman ihtiyacı.', status: 'planned', tags: ['Planlama', 'Finans'] },
  { slug: 'ihale-teklif', name: 'İhale teklif analizi', text: 'Taşeron tekliflerini kalem bazında karşılaştırma, risk payı ve kâr senaryoları.', status: 'planned', tags: ['İhale'] },
];
