import { cevir, duz, sayiBicim, type Cumle } from '../lib/cumle';
export { E } from '../lib/cumle';
// İstemci tarafındaki kısa metinlerin yedi dildeki karşılığı: m('Kapat', 'Close'). {a} ve {b} yer tutucudur.
const X = ['de', 'fr', 'es', 'ar', 'ru'];
const S: Record<string, string[]> = {
  'Zoom out': ['Verkleinern', 'Réduire', 'Reducir', 'تصغير', 'Уменьшить'],
  'Zoom in': ['Vergrößern', 'Agrandir', 'Ampliar', 'تكبير', 'Увеличить'],
  Fit: ['Einpassen', 'Ajuster', 'Ajustar', 'ملاءمة', 'Вписать'],
  Rotate: ['Drehen', 'Pivoter', 'Girar', 'تدوير', 'Повернуть'],
  Close: ['Schließen', 'Fermer', 'Cerrar', 'إغلاق', 'Закрыть'],
  '{a}. Use the arrow keys to move around.': ['{a}. Mit den Pfeiltasten bewegen.', '{a}. Déplacez-vous avec les flèches.', '{a}. Muévase con las flechas.', '{a}. تنقّل بمفاتيح الأسهم.', '{a}. Перемещайтесь клавишами со стрелками.'],
  Clear: ['Löschen', 'Effacer', 'Borrar', 'مسح', 'Очистить'],
  '{a} of {b} checked': ['{a} von {b} abgehakt', '{a} sur {b} cochés', '{a} de {b} marcados', 'تم تحديد {a} من {b}', 'Отмечено {a} из {b}'],
  '{a} items': ['{a} Einträge', '{a} éléments', '{a} elementos', '{a} عنصرًا', 'Записей: {a}'],
  '{a} / {b} shown': ['{a} / {b} angezeigt', '{a} / {b} affichés', '{a} / {b} mostrados', 'المعروض {a} / {b}', 'Показано {a} / {b}'],
  Table: ['Tabelle', 'Tableau', 'Tabla', 'جدول', 'Таблица'],
  'Scroll sideways →': ['Seitlich scrollen →', 'Faites défiler →', 'Deslice →', '← مرّر جانبيًا', 'Листайте вбок →'],
  'Open table': ['Tabelle öffnen', 'Ouvrir le tableau', 'Abrir la tabla', 'فتح الجدول', 'Открыть таблицу'],
  'Current data could not be reached. Check the date of the last record.': ['Aktuelle Daten sind nicht erreichbar. Datum des letzten Eintrags prüfen.', 'Données actuelles inaccessibles. Vérifiez la date du dernier enregistrement.', 'No se pudieron obtener los datos actuales. Compruebe la fecha del último registro.', 'تعذر الوصول إلى البيانات الحالية. تحقق من تاريخ آخر سجل.', 'Текущие данные недоступны. Проверьте дату последней записи.'],
  'All {a}': ['Alle {a}', 'Total : {a}', 'Total: {a}', 'الكل: {a}', 'Всего: {a}'],
  ' (out of {a})': [' (von {a})', ' (sur {a})', ' (de {a})', ' (من {a})', ' (из {a})'],
  'Last opened': ['Zuletzt geöffnet', 'Dernier ouvert', 'Último abierto', 'آخر ما فتحته', 'Открывали последним'],
  'Last visited': ['Zuletzt besucht', 'Dernière visite', 'Última visita', 'آخر زيارة', 'Последнее посещение'],
  min: ['Min.', 'min', 'min', 'د', 'мин'],
  '{a} left': ['noch {a}', '{a} restantes', 'quedan {a}', 'متبقي {a}', 'осталось {a}'],
  'Copy link to this section': ['Link zu diesem Abschnitt kopieren', 'Copier le lien de cette section', 'Copiar el enlace de esta sección', 'نسخ رابط هذا القسم', 'Скопировать ссылку на раздел'],
  'Link copied': ['Link kopiert', 'Lien copié', 'Enlace copiado', 'تم نسخ الرابط', 'Ссылка скопирована'],
  'Added to the address bar': ['In die Adresszeile übernommen', 'Ajouté à la barre d’adresse', 'Añadido a la barra de direcciones', 'أضيف إلى شريط العنوان', 'Добавлено в адресную строку'],
  'CBRT rate: {a}': ['Kurs der Zentralbank: {a}', 'Cours de la banque centrale : {a}', 'Cambio del banco central: {a}', 'سعر البنك المركزي: {a}', 'Курс центрального банка: {a}'],
  'CPI: {a}': ['VPI: {a}', 'IPC : {a}', 'IPC: {a}', 'مؤشر أسعار المستهلك: {a}', 'ИПЦ: {a}'],
  'D-PPI sub-indices: {a}': ['Yİ-ÜFE-Teilindizes: {a}', 'Sous-indices Yİ-ÜFE : {a}', 'Subíndices Yİ-ÜFE: {a}', 'مؤشرات Yİ-ÜFE الفرعية: {a}', 'Субиндексы Yİ-ÜFE: {a}'],
  'Completed': ['Geschafft', 'Terminé', 'Completado', 'اكتمل', 'Прочитано'],
  '{a} of {b} opened': ['{a} von {b} geöffnet', '{a} sur {b} ouvertes', '{a} de {b} abiertas', 'تم فتح {a} من {b}', 'Открыто {a} из {b}'],
  '{a} of {b} questions opened': ['{a} von {b} Fragen geöffnet', '{a} questions ouvertes sur {b}', '{a} de {b} preguntas abiertas', 'تم فتح {a} من {b} من الأسئلة', 'Открыто вопросов: {a} из {b}'],
  'Open all': ['Alle öffnen', 'Tout ouvrir', 'Abrir todo', 'فتح الكل', 'Открыть все'],
  'Close all': ['Alle schließen', 'Tout fermer', 'Cerrar todo', 'إغلاق الكل', 'Закрыть все'],
  'Posts you have completed on this device: {a}': ['Auf diesem Gerät zu Ende gelesene Beiträge: {a}', 'Articles terminés sur cet appareil : {a}', 'Artículos terminados en este dispositivo: {a}', 'المقالات التي أكملتها على هذا الجهاز: {a}', 'Статей дочитано на этом устройстве: {a}'],
  'Templates you have viewed on this device': ['Auf diesem Gerät angesehene Vorlagen', 'Modèles consultés sur cet appareil', 'Plantillas vistas en este dispositivo', 'القوالب التي اطلعت عليها على هذا الجهاز', 'Шаблонов просмотрено на этом устройстве'],
  'Terms you have completed on this device': ['Auf diesem Gerät zu Ende gelesene Begriffe', 'Termes terminés sur cet appareil', 'Términos terminados en este dispositivo', 'المصطلحات التي أكملتها على هذا الجهاز', 'Терминов дочитано на этом устройстве'],
  'Posts you have completed on this device': ['Auf diesem Gerät zu Ende gelesene Beiträge', 'Articles terminés sur cet appareil', 'Artículos terminados en este dispositivo', 'المقالات التي أكملتها على هذا الجهاز', 'Статей дочитано на этом устройстве'],
  '{a} to go until {b}': ['Noch {a} bis {b}', 'Encore {a} avant le palier {b}', 'Faltan {a} para llegar a {b}', 'يتبقى {a} للوصول إلى {b}', 'До отметки {b} осталось: {a}'],
  'Milestone {a} reached. Next: {b}': ['Marke {a} erreicht. Nächste: {b}', 'Palier {a} atteint. Suivant : {b}', 'Meta de {a} alcanzada. Siguiente: {b}', 'بلغت {a}. التالي: {b}', 'Отметка {a} достигнута. Следующая: {b}'],
  Done: ['Fertig', 'Terminé', 'Terminado', 'انتهى', 'Готово'],
  'Where you left off: ': ['Zuletzt gelesen: ', 'Vous en étiez à : ', 'Se quedó en: ', 'توقفت عند: ', 'Вы остановились здесь: '],
};
export const dil = () => document.documentElement.lang.slice(0, 2) || 'tr';
export const m = (tr: string, en: string, a: string | number = '', b: string | number = '') => {
  const d = dil(), t = d === 'tr' ? tr : S[en]?.[X.indexOf(d)] ?? en;
  return t.replace('{a}', String(a)).replace('{b}', String(b));
};
// Ondalık ve tarih biçimi için yerel ad
export const yerel = () => ({ tr: 'tr-TR', de: 'de-DE', fr: 'fr-FR', es: 'es-ES', ar: 'ar-u-nu-latn', ru: 'ru-RU' })[dil()] || 'en-GB';
export const virgul = () => !['en', 'ar'].includes(dil());

// Araç sayfalarının metinleri: sayfadaki #sozcuk verisinden okunur (Sozcuk.astro)
let sozcuk: Record<string, string> | null = null;
export const Tr = (tr: string, en: string | Cumle): string => {
  const d = dil();
  if (d === 'tr') return tr;
  if (d === 'en') return duz(en);
  sozcuk ||= JSON.parse(document.getElementById('sozcuk')?.textContent || '{}') as Record<string, string>;
  return cevir(en, (k) => sozcuk![k], sayiBicim(yerel()), (k) => (window as any).__eksik?.add(k));
};
