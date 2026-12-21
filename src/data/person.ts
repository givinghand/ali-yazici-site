// Kişinin adı ve ad biçimleri: aramada "Ali Kasım Yazıcı", "Ali K. Yazıcı", "Ali Yazıcı" biçimlerinin hepsi bu siteyle eşleşsin.
// Sitede görünen kısa ad NAME, tam ad FULL_NAME; diğerleri yapısal veride alternateName olarak verilir.
export const NAME = 'Ali K. Yazıcı';
export const FULL_NAME = 'Ali Kasım Yazıcı';
export const NAME_VARIANTS = [
  'Ali K. Yazıcı', 'Ali K Yazıcı', 'Ali Yazıcı', 'A. K. Yazıcı',
  'Ali Kasim Yazici', 'Ali K. Yazici', 'Ali K Yazici', 'Ali Yazici',
];
export const NAME_PARTS = { givenName: 'Ali', additionalName: 'Kasım', familyName: 'Yazıcı' };
