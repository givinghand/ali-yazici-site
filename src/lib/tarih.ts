// Yapısal veri tarihleri: Google saat ve saat dilimi olmayan değeri geçersiz sayar. Gün, Türkiye saatiyle yazılır.
export const semaTarih = (d: Date | string) => `${new Date(d).toISOString().slice(0, 10)}T00:00:00+03:00`;
