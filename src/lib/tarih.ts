// Yapısal veri tarihleri: Google saat ve saat dilimi olmayan değeri geçersiz sayar. Türkiye saatiyle yazılır.
// Yazıda yalnız gün varsa 00:00, saat de verilmişse (date: 2026-12-30T17:50:00+03:00) o saat kullanılır.
export const semaTarih = (d: Date | string) => {
  const t = new Date(d), gunluk = t.getTime() % 86400000 === 0;
  return gunluk ? `${t.toISOString().slice(0, 10)}T00:00:00+03:00` : `${new Date(t.getTime() + 3 * 3600000).toISOString().slice(0, 19)}+03:00`;
};
