// Yazılan sayıyı dile göre okur: TR 1.000.000,50 · EN 1,000,000.50. Belirsiz ya da hatalı yazımda NaN döner.
// Boş girdi null döner.
export function sayiOku(s, en) {
  const t = String(s ?? '').trim().replace(/[\s\u00a0]/g, '').replace(/(TL|TRY|₺|€|EUR)$/i, '').replace(/^\+/, '').replace(/^[−–]/, '-');
  if (!t) return null;
  const [bin, ond] = en ? [',', '.'] : ['.', ','];
  const kac = (c) => c.replace('.', '\\.');
  // Binlik ayraçlı (her grup üç hane), ondalık isteğe bağlı
  if (new RegExp(`^-?[1-9]\\d{0,2}(${kac(bin)}\\d{3})+(${kac(ond)}\\d*)?$`).test(t)) return Number(t.split(bin).join('').replace(ond, '.'));
  // Ayraçsız, ondalık isteğe bağlı
  if (new RegExp(`^-?\\d*(${kac(ond)}\\d*)?$`).test(t) && /\d/.test(t)) return Number(t.replace(ond, '.'));
  // Öbür dilin tam yazımı (1,000,000.50 ya da 1.000.000,50): iki ayraç da varsa anlamı tektir
  if (new RegExp(`^-?[1-9]\\d{0,2}(${kac(ond)}\\d{3})+${kac(bin)}\\d*$`).test(t) || new RegExp(`^-?\\d{1,3}(${kac(ond)}\\d{3}){2,}$`).test(t)) return Number(t.split(ond).join('').replace(bin, '.'));
  // Tek öbür ayraç: üç hane değilse ondalıktır (0.42 → 0,42). Üç hane yukarıda binlik sayıldı.
  if (new RegExp(`^-?\\d+${kac(bin)}\\d*$`).test(t)) return Number(t.replace(bin, '.'));
  return NaN;
}
