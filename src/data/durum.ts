// Süren projelerin durumu tek yerden: cv.json'daki `status` alanı bu listedeki bir koda karşılık gelir ve yedi dilde aynı bilgiyi verir.
// Durum değişince (ör. tutanak imzalanınca) yalnız kod ile kontrol tarihi güncellenir. Metinlerin durumla çelişmediğini tests/durum.test.mjs denetler.
import type { Lang } from '../i18n';
export const DURUM: Record<string, Record<Lang, string>> = {
  'kabul-hazirligi': { tr: 'Kabul hazırlığı sürüyor', en: 'Preparing for handover', de: 'Abnahme in Vorbereitung', fr: 'Réception en préparation', es: 'Recepción en preparación', ar: 'التحضير للاستلام جارٍ', ru: 'Идёт подготовка к приёмке' },
  'kabul-tamam': { tr: 'Geçici kabul yapıldı', en: 'Provisionally accepted', de: 'Vorläufig abgenommen', fr: 'Réception provisoire prononcée', es: 'Recepción provisional realizada', ar: 'تم الاستلام الابتدائي', ru: 'Предварительная приёмка проведена' },
};
// Son kontrol: 2026-12-22 (site sahibi beyanı; imzalı kabul tutanağı yok)
export const durum = (e: { status?: string }, lang: Lang): string => (e.status ? DURUM[e.status][lang] : '');
