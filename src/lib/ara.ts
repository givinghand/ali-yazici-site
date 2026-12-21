// Arama için sadeleştirme: hakedis, hakediş ve HAKEDİŞ aynı sonucu verir.
export const sade = (s: string) =>
  s.replace(/[İIı]/g, 'i').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss');
