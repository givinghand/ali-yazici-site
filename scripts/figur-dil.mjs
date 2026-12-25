// Yazı şekillerinin DE, FR, ES, AR, RU metinleri. saha-figs.mjs ve taseron-figs.mjs kullanır.
export const DILLER = ['de', 'fr', 'es', 'ar', 'ru'];

// İngilizce metin → [de, fr, es, ar, ru]
const S = {
  Infeed: ['Einlager-', 'Convoyeur', 'Transporte', 'ناقل', 'Входной'], conveyor: ['förderer', 'd’entrée', 'de entrada', 'الدخول', 'конвейер'],
  Size: ['Konturen-', 'Contrôle', 'Control', 'فحص', 'Контроль'], check: ['kontrolle', 'de gabarit', 'de gálibo', 'الأبعاد', 'габарита'],
  Stacker: ['Regalbedien-', 'Trans-', 'Trans-', 'رافعة', 'Кран-'], crane: ['gerät', 'stockeur', 'elevador', 'التخزين', 'штабелёр'],
  Outfeed: ['Auslager-', 'Convoyeur', 'Transporte', 'ناقل', 'Выходной'], '|conveyor': ['förderer', 'de sortie', 'de salida', 'الخروج', 'конвейер'],
  'Rule B boundary: whole warehouse': ['Grenze Regel B: ganzes Lager', 'Limite règle B : tout l’entrepôt', 'Límite regla B: todo el almacén', 'حد القاعدة B: المستودع كله', 'Граница правила B: весь склад'],
  'Rule A boundary': ['Grenze Regel A', 'Limite règle A', 'Límite regla A', 'حد القاعدة A', 'Граница правила A'],
  'D2: no pallet, 10 min': ['D2: keine Palette, 10 min', 'D2 : pas de palette, 10 min', 'D2: sin palé, 10 min', 'D2: لا منصة، 10 دقائق', 'D2: нет паллеты, 10 мин'],
  'D1: fork error, 5 min': ['D1: Gabelfehler, 5 min', 'D1 : défaut fourche, 5 min', 'D1: fallo horquilla, 5 min', 'D1: خطأ الشوكة، 5 دقائق', 'D1: ошибка вил, 5 мин'],
  'A: 45 ÷ 50 = 90%, D2 taken out of the time': ['A: 45 ÷ 50 = 90 %, D2 wird aus der Zeit genommen', 'A : 45 ÷ 50 = 90 %, D2 est retiré du temps', 'A: 45 ÷ 50 = 90 %, D2 se resta del tiempo', 'A: \u206645 ÷ 50 = 90%\u2069، يُستبعد D2 من الزمن', 'A: 45 ÷ 50 = 90 %, D2 исключают из времени'],
  'B: 45 ÷ 60 = 75%, D1 and D2 count as downtime': ['B: 45 ÷ 60 = 75 %, D1 und D2 zählen als Stillstand', 'B : 45 ÷ 60 = 75 %, D1 et D2 comptent comme arrêts', 'B: 45 ÷ 60 = 75 %, D1 y D2 cuentan como paradas', 'B: \u206645 ÷ 60 = 75%\u2069، يُحسب D1 وD2 توقفًا', 'B: 45 ÷ 60 = 75 %, D1 и D2 считают простоем'],
  'Measurement boundary in an AS/RS test': ['Messgrenze im AS/RS-Test', 'Limite de mesure dans un essai AS/RS', 'Límite de medida en una prueba AS/RS', 'حد القياس في اختبار AS/RS', 'Граница измерения в испытании AS/RS'],
  Order: ['Auftrag', 'Commande', 'Pedido', 'الطلب', 'Заказ'], Task: ['Aufgabe', 'Tâche', 'Tarea', 'المهمة', 'Задание'],
  'Pick, drop': ['Holen, geben', 'Prise, dépose', 'Coger, dejar', 'أخذ ووضع', 'Взять, отдать'], 'Pallet at K2': ['Palette auf K2', 'Palette en K2', 'Palé en K2', 'المنصة عند K2', 'Паллета: K2'],
  'Sensor B12': ['Sensor B12', 'Capteur B12', 'Sensor B12', 'الحساس B12', 'Датчик B12'], Handover: ['Übergabe', 'Remise', 'Entrega', 'تأكيد', 'Передача'], confirmed: ['bestätigt', 'confirmée', 'confirmada', 'التسليم', 'принята'],
  Stock: ['Bestand', 'Stock', 'Existencias', 'المخزون', 'Остаток'],
  'First missing record: start here': ['Erster fehlender Eintrag: hier beginnen', 'Premier relevé manquant : partir d’ici', 'Primer registro que falta: empezar aquí', 'أول سجل ناقص: ابدأ من هنا', 'Первая пропавшая запись: искать отсюда'],
  'Path of a pallet record between WMS, WCS and PLC': ['Weg eines Palettendatensatzes zwischen WMS, WCS und SPS', 'Trajet d’un relevé de palette entre WMS, WCS et PLC', 'Camino de un registro de palé entre WMS, WCS y PLC', 'مسار سجل المنصة بين WMS وWCS وPLC', 'Путь записи о паллете между WMS, WCS и PLC'],
  'Wall face': ['Wandfläche', 'Face du voile', 'Cara del muro', 'وجه الجدار', 'Грань стены'], Elevation: ['Ansicht', 'Élévation', 'Alzado', 'الواجهة', 'Вид спереди'], 'Section at door': ['Schnitt an der Tür', 'Coupe à la porte', 'Sección en la puerta', 'مقطع عند الباب', 'Разрез по двери'],
  'Reveals (orange)': ['Laibung (orange)', 'Tableaux :', 'Jambas (naranja)', 'جوانب الفتحة', 'Откосы (оранж.)'],
  'Wall with a door opening: elevation and section': ['Wand mit Türöffnung: Ansicht und Schnitt', 'Voile avec ouverture de porte : élévation et coupe', 'Muro con hueco de puerta: alzado y sección', 'جدار بفتحة باب: واجهة ومقطع', 'Стена с дверным проёмом: вид и разрез'],
  'Total to': ['Gesamt-', 'Total', 'Total', 'الإجمالي', 'Нужно'], 'be made': ['menge', 'à faire', 'por hacer', 'المطلوب', 'всего'], Received: ['Auf Baustelle', 'Reçu sur', 'Recibido', 'الواصل', 'Пришло на'], 'on site': ['angekommen', 'le chantier', 'en obra', 'إلى الموقع', 'площадку'],
  'Issued to': ['An Nachuntern.', 'Remis au', 'Entregado al', 'المسلّم إلى', 'Выдано'], subcontractor: ['ausgegeben', 'sous-traitant', 'subcontratista', 'مقاول الباطن', 'субподрядчику'], Steel: ['Stahl', 'Acier', 'Acero', 'الفولاذ', 'Сталь'], erected: ['montiert', 'posé', 'montado', 'المركّب', 'смонтирована'],
  'Delivery note': ['Lieferschein', 'Bon de livr.', 'Albarán', 'بون التسليم', 'Накладная'], 'and count': ['und Zählung', 'et comptage', 'y recuento', 'والعد', 'и пересчёт'], 'At factory': ['Im Werk oder', 'À l’usine', 'En fábrica', 'في المصنع', 'На заводе'], 'or in transit': ['unterwegs', 'ou en route', 'o en camino', 'أو الطريق', 'или в пути'],
  'Request and': ['Anforderung,', 'Demande et', 'Pedido y', 'الطلب', 'Заявка,'], 'issue slip': ['Ausgabeschein', 'bon de sortie', 'vale de salida', 'وسند الصرف', 'расх. накладная'], 'In the main': ['Im eigenen', 'Au magasin', 'En el', 'في مخزن', 'На складе'], store: ['Lager', 'du chantier', 'almacén', 'الموقع', 'площадки'],
  Weekly: ['Gemeinsame', 'Comptage de', 'Recuento', 'جرد', 'Пересчёт'], 'joint count': ['Wochenzählung', 'la semaine', 'semanal', 'أسبوعي', 'за неделю'], 'With the': ['Beim Nach-', 'Chez le', 'Con el', 'لدى', 'У'], '|subcontractor': ['unternehmer', 'sous-traitant', 'subcontratista', 'مقاول الباطن', 'субподрядчика'],
  'Pallet beam KR-27, pieces': ['Palettenträger KR-27, Stück', 'Lisse à palettes KR-27, pièces', 'Larguero de palé KR-27, piezas', 'عارضة المنصة KR-27، قطعة', 'Паллетная балка KR-27, шт.'],
  'Four inventory quantities and the checks between them': ['Vier Bestandsmengen und die Prüfungen dazwischen', 'Quatre quantités du stock et les contrôles entre elles', 'Cuatro cantidades del inventario y los controles entre ellas', 'أربع كميات للمخزون ونقاط الفحص بينها', 'Четыре количества учёта и проверки между ними'],
};
const YEREL = { de: 'de-DE', fr: 'fr-FR', es: 'de-DE', ar: 'en-US', ru: 'ru-RU' };
// Arapça metin sağdan sola yalıtılır; SVG'deki hizalama değişmez.
export const yalit = (l, s) => (l === 'ar' && /[\u0600-\u06ff]/.test(s) ? `\u2067${s}\u2069` : s);

/** saha-figs.mjs için T(tr, en, en metni iki yerde ayrı çevriliyorsa '|' önekli anahtar) */
export const sahaT = (l) => (tr, en, anahtar) => {
  if (l === 'tr') return tr;
  if (l === 'en') return en;
  if (en === 'en-US') return YEREL[l];
  const c = S[anahtar || en]?.[DILLER.indexOf(l)];
  if (c) return yalit(l, c);
  if (/^[\d.]*\.?[\d]*$/.test(en)) return l === 'ar' ? en : tr;
  throw new Error(`${l}: çeviri yok: ${en}`);
};

export const TASERON = {
  de: {
    f1: { title: 'Wie sich die Sicherheit ändert, wenn die Restarbeit schrumpft', y: 'Vorhandene Vertragssicherheit (relativ)', x: 'Fortschritt der Arbeit (%)', marks: [['Vertrag', 'unterschrieben'], ['Halb-', 'zeit'], ['10 Tage', 'Rest']],
      a1: ['Bürgschaft und Einbehalt', 'decken die Restarbeit'], a2: ['Geringste Sicherheit', 'für die Restarbeit'], l1: 'Bürgschaft, Einbehalt und Unterlagenliste stehen im Vertrag', l2: 'Nur mündliche Absprache' },
    f2: { title: 'Fälle von der Baustelle, Ursachen und passende Kontrollen', h: ['PROBLEM', 'URSACHE', 'KONTROLLE'], rows: [
      [['Arbeiter der zweiten Stufe', '4 Monate ohne Lohn,', 'gefährlicher Protest'], ['Lohnzahlung nie geprüft;', 'nicht genehmigte Kette', 'von Subunternehmern'], ['Monatliche Prüfung', 'Klausel zur Direktzahlung', 'Zustimmung zur Weitergabe']],
      [['Kolonne 10 Tage vor Ende', 'abgezogen, mehr Geld', 'verlangt'], ['Keine Bürgschaft, kein', 'Einbehalt, kein Ersatz;', 'Preisklage spät notiert'], ['Bürgschaft + Einbehalt', 'Klausel zum Streitverfahren', 'Kreis der Ersatzfirmen']],
      [['Kernbohrer lässt eigenes', 'Wasser stehen und', 'arbeitet langsamer'], ['Umfang nicht klar im', 'Vertrag; keine Ersatz-', 'vornahme, keine Strafe'], ['Leistungsmatrix', 'Ersatzvornahme (TBK 473/2)', 'Tägliche Bereichsübergabe']]] },
    f3: { title: 'Wo Lohn- und Sozialversicherungsnachweise geprüft werden', steps: [['Aufmaß und', 'Leistungsstand'], ['Prüfung', 'Qualität / NCR'], ['Unterlagen', 'Lohnliste, Bank,', 'SV, Stunden'], ['Abzüge', 'Sicherheit, Strafe', 'Ersatzvornahme'], ['Freigabe', 'Bauleiter +', 'Projektleiter'], ['Zahlung']],
      b1: ['Unterlagen fehlen oder Lohn ist offen:', 'Posten und Betrag notieren; das zuständige', 'Team entscheidet nach Vertrag und Gesetz.'], b2: ['Reihenfolge: zuerst die Löhne', '(direkt oder per Bankbeleg belegt),', 'dann der Nachunternehmer.'] },
    f4: { title: 'Mitteilungsstufen: jede Stufe beruht auf einem schriftlichen Protokoll', steps: [['Mündlich', '+ Protokoll'], ['Schriftlich', '/ NCR'], ['Förmlich'], ['Vertrags-', 'folge'], ['Ersatz-', 'vornahme'], ['Kündigung']],
      sub: [['Fotos am selben Tag', '+ Bautagebuch'], ['E-Mail + Formular', 'mit Frist'], ['Notar / Einschreiben', 'per E-Mail, Warnung'], ['Strafe oder Abzug', 'nach Vertrag'], ['Arbeit an Dritte,', 'Kosten + Zuschlag'], ['Bürgschaft gezogen,', 'Mehrkosten gefordert']], rule: 'Die Reihenfolge erhält der Nachunternehmer schriftlich im Startgespräch. Grund für jede übersprungene Stufe notieren.' },
  },
  fr: {
    f1: { title: 'Comment la sûreté évolue quand le travail restant diminue', y: 'Sûreté détenue (relative)', x: 'Avancement des travaux (%)', marks: [['Contrat', 'signé'], ['Mi-', 'parcours'], ['10 jours', 'avant la fin']],
      a1: ['Garantie et retenue', 'couvrent le travail restant'], a2: ['Sûreté la plus faible', 'pour le travail restant'], l1: 'Garantie, retenue et liste des pièces écrites au contrat', l2: 'Accord oral seulement' },
    f2: { title: 'Cas de chantier, causes et contrôles correspondants', h: ['PROBLÈME', 'CAUSE', 'CONTRÔLE'], rows: [
      [['Ouvriers du second rang', 'impayés pendant 4 mois,', 'protestation dangereuse'], ['Salaires jamais contrôlés ;', 'sous-traitance en chaîne', 'non agréée'], ['Contrôle mensuel des pièces', 'Clause de paiement direct', 'Agrément du second rang']],
      [['Équipe retirée 10 jours', 'avant la fin,', 'demande d’argent'], ['Ni garantie ni retenue,', 'pas de réserve ; plainte', 'sur le prix notée tard'], ['Garantie + retenue', 'Clause de litige', 'Sous-traitants de réserve']],
      [['Le carotteur laisse', 'son eau et ralentit', 'le travail'], ['Mission mal écrite ;', 'ni exécution d’office', 'ni pénalité'], ['Matrice de mission', 'Exécution d’office (TBK 473/2)', 'Remise de zone chaque jour']]] },
    f3: { title: 'Où l’on contrôle salaires et cotisations', steps: [['Métré et', 'constat'], ['Contrôle', 'qualité / NCR'], ['Pièces', 'Paie, virements,', 'cotis., pointage'], ['Retenues', 'Garantie, pénalité', 'Frais d’office'], ['Accord', 'Conducteur +', 'dir. de projet'], ['Paiement']],
      b1: ['Pièce manquante ou salaire impayé :', 'noter poste et montant ; l’équipe compétente', 'décide selon le contrat et la loi.'], b2: ['Ordre : d’abord les salaires', '(directs ou prouvés par virement),', 'puis la part du sous-traitant.'] },
    f4: { title: 'Échelons de notification : chaque étape repose sur un relevé écrit', steps: [['Oral', '+ relevé'], ['Écrit', '/ NCR'], ['Notification'], ['Mesure du', 'contrat'], ['Exécution', 'd’office'], ['Résiliation']],
      sub: [['Photos du jour', '+ journal'], ['E-mail + formulaire', 'signé, avec délai'], ['Notaire / recommandé', 'avec avertissement'], ['Pénalité ou retenue', 'prévue au contrat'], ['Travail à un tiers,', 'coût + frais'], ['Garantie appelée,', 'surcoût réclamé']], rule: 'La suite est remise par écrit au sous-traitant au lancement. Notez la raison de tout échelon sauté.' },
  },
  es: {
    f1: { title: 'Cómo cambia la seguridad al reducirse el trabajo restante', y: 'Seguridad del contrato (relativa)', x: 'Avance de la obra (%)', marks: [['Contrato', 'firmado'], ['Mitad', 'de obra'], ['Faltan', '10 días']],
      a1: ['Aval y retención cubren', 'el trabajo restante'], a2: ['Menor seguridad para', 'el trabajo restante'], l1: 'Aval, retención y lista de documentos escritos en el contrato', l2: 'Solo acuerdo verbal' },
    f2: { title: 'Casos de obra, causas y controles que les corresponden', h: ['PROBLEMA', 'CAUSA', 'CONTROL'], rows: [
      [['Trabajadores del segundo', 'nivel 4 meses sin cobrar,', 'protesta peligrosa'], ['Salarios nunca revisados;', 'cadena de subcontratas', 'no aprobada'], ['Control mensual', 'Cláusula de pago directo', 'Aprobación del segundo nivel']],
      [['Cuadrilla retirada', '10 días antes del final,', 'pide más dinero'], ['Sin aval ni retención,', 'sin reserva; queja de', 'precio anotada tarde'], ['Aval + retención', 'Cláusula de disputas', 'Subcontratistas de reserva']],
      [['El perforador deja', 'su propia agua', 'y va más lento'], ['Alcance poco claro;', 'sin ejecución sustitutoria', 'ni penalización'], ['Matriz de alcance', 'Sustitución (TBK 473/2)', 'Entrega diaria de zona']]] },
    f3: { title: 'Dónde se revisan salarios y seguridad social', steps: [['Medición y', 'comprobación'], ['Control', 'calidad / NCR'], ['Documentos', 'Nómina, banco,', 'SS, horas'], ['Descuentos', 'Aval, penaliz.,', 'sustitución'], ['Aprobación', 'Jefe de obra +', 'dir. de proyecto'], ['Pago']],
      b1: ['Falta un documento o hay impagos:', 'anotar partida e importe; el equipo', 'competente decide según contrato y ley.'], b2: ['Orden: primero los salarios', '(directos o con transferencia),', 'luego el subcontratista.'] },
    f4: { title: 'Escalones de aviso: cada paso se apoya en un registro escrito', steps: [['Verbal', '+ registro'], ['Escrito', '/ NCR'], ['Notificación'], ['Medida del', 'contrato'], ['Ejecución', 'sustitutoria'], ['Resolución']],
      sub: [['Fotos del mismo día', '+ libro de obra'], ['Correo + formulario', 'firmado, con plazo'], ['Notario / certificado', 'con advertencia'], ['Penalización o', 'descuento pactado'], ['Trabajo a terceros,', 'coste + gastos'], ['Aval ejecutado,', 'sobrecoste reclamado']], rule: 'La secuencia se entrega por escrito en la reunión de inicio. Anote el motivo de cada escalón omitido.' },
  },
  ar: {
    f1: { title: 'كيف يتغير ضمان العقد مع تناقص العمل المتبقي', y: 'ضمان العقد المتوافر (نسبي)', x: 'تقدم العمل (%)', marks: [['توقيع', 'العقد'], ['منتصف', 'العمل'], ['قبل النهاية', 'بـ10 أيام']],
      a1: ['الضمان والمبلغ المحتجز', 'يغطيان العمل المتبقي'], a2: ['أقل ضمان', 'للعمل المتبقي'], l1: 'الضمان والمحتجز وقائمة الوثائق مكتوبة في العقد', l2: 'اتفاق شفهي فقط' },
    f2: { title: 'حالات من الموقع وأسبابها الجذرية والضوابط المقابلة', h: ['المشكلة', 'السبب الجذري', 'الضابط'], rows: [
      [['عمال الدرجة الثانية', 'دون أجر 4 أشهر،', 'احتجاج خطر'], ['لم تُفحص الأجور قط؛', 'سلسلة إسناد', 'غير معتمدة'], ['فحص شهري للوثائق', 'بند الدفع المباشر', 'اعتماد الدرجة الثانية']],
      [['سحب الطاقم قبل', 'النهاية بـ10 أيام', 'وطلب مال إضافي'], ['لا ضمان ولا محتجز', 'ولا بديل؛ وشكوى السعر', 'سُجلت متأخرة'], ['ضمان + مبلغ محتجز', 'بند إجراء النزاع', 'مقاولون احتياطيون']],
      [['حافر اللباب يترك', 'ماء عمله', 'ويبطئ العمل'], ['النطاق غير واضح؛', 'لا تنفيذ بديل', 'ولا غرامة'], ['مصفوفة النطاق', 'بند التنفيذ البديل (TBK 473/2)', 'تسليم يومي للمنطقة']]] },
    f3: { title: 'أين تُفحص سجلات الأجور والتأمينات', steps: [['القياس', 'ومعاينة العمل'], ['فحص الجودة', '/ NCR'], ['فحص الوثائق', 'الكشوف والتحويلات', 'والتأمينات والدوام'], ['الخصومات', 'ضمان · غرامة', 'تنفيذ بديل'], ['الاعتماد', 'مدير الموقع +', 'مدير المشروع'], ['الدفع']],
      b1: ['وثيقة ناقصة أو أجر غير مدفوع:', 'سجل البند والمبلغ؛ ويقرر الفريق', 'المختص وفق العقد والقانون.'], b2: ['الترتيب: أجور العمال أولًا', '(مباشرة أو مثبتة بتحويل)،', 'ثم حصة مقاول الباطن.'] },
    f4: { title: 'خطوات الإشعار: كل خطوة تستند إلى سجل مكتوب', steps: [['تنبيه شفهي', '+ سجل'], ['تنبيه مكتوب', '/ NCR'], ['إشعار رسمي'], ['جزاء العقد'], ['تنفيذ بديل'], ['الفسخ']],
      sub: [['صور في اليوم نفسه', '+ دفتر الموقع'], ['بريد + نموذج موقّع', 'مع المهلة'], ['كاتب عدل / بريد', 'مسجل مع تحذير'], ['غرامة أو خصم', 'منصوص عليه'], ['العمل لطرف ثالث،', 'كلفة + مصاريف'], ['تسييل الضمان', 'والرجوع بالفرق']], rule: 'يُسلَّم التسلسل مكتوبًا إلى مقاول الباطن في اجتماع البدء. سجل سبب كل خطوة تُتخطى.' },
  },
  ru: {
    f1: { title: 'Как меняется обеспечение, пока убывает оставшаяся работа', y: 'Имеющееся обеспечение (относительно)', x: 'Ход работ (%)', marks: [['Договор', 'подписан'], ['Середина', 'работ'], ['10 дней', 'до конца']],
      a1: ['Гарантия и удержание', 'покрывают остаток работ'], a2: ['Меньше всего', 'обеспечения остатка'], l1: 'Гарантия, удержание и список документов записаны в договоре', l2: 'Только устная договорённость' },
    f2: { title: 'Случаи с площадки, их причины и соответствующие меры', h: ['ПРОБЛЕМА', 'ПРИЧИНА', 'МЕРА'], rows: [
      [['Рабочие второго уровня', '4 месяца без зарплаты,', 'опасный протест'], ['Зарплаты не проверяли;', 'неодобренная цепочка', 'субподряда'], ['Ежемесячная проверка', 'Пункт о прямой выплате', 'Одобрение второго уровня']],
      [['Бригаду увели', 'за 10 дней до конца,', 'требуют денег'], ['Нет гарантии, удержания', 'и запасной бригады; жалобу', 'на цену записали поздно'], ['Гарантия + удержание', 'Пункт о порядке споров', 'Запасные субподрядчики']],
      [['Бурильщик не убирает', 'свою воду', 'и замедляет работу'], ['Объём описан неясно;', 'нет замещения', 'и неустойки'], ['Матрица объёма', 'Замещение (TBK 473/2)', 'Сдача участка каждый день']]] },
    f3: { title: 'Где проверяют документы о зарплате и взносах', steps: [['Замер и', 'проверка работ'], ['Проверка', 'качества / NCR'], ['Документы', 'Ведомость, банк,', 'взносы, табель'], ['Вычеты', 'Гарантия, штраф,', 'замещение'], ['Утверждение', 'Нач. участка +', 'рук. проекта'], ['Оплата']],
      b1: ['Нет документа или зарплата не выплачена:', 'запишите позицию и сумму; решает уполномо-', 'ченная группа по договору и закону.'], b2: ['Очерёдность: сначала зарплаты', '(прямо или с выпиской),', 'потом доля субподрядчика.'] },
    f4: { title: 'Шаги уведомлений: каждый шаг опирается на письменную запись', steps: [['Устно', '+ запись'], ['Письменно', '/ NCR'], ['Официально'], ['Мера по', 'договору'], ['Замещение'], ['Расторжение']],
      sub: [['Фото в тот же день', '+ журнал работ'], ['Почта + бланк', 'с подписью и сроком'], ['Нотариус / заказная', 'почта, предупр.'], ['Неустойка или', 'вычет по договору'], ['Работу — другим,', 'затраты + накл.'], ['Гарантия, лишние', 'затраты взысканы']], rule: 'Порядок субподрядчик получает письменно на стартовом совещании. Причину пропуска шага запишите.' },
  },
};
const sar = (l, v) => (typeof v === 'string' ? yalit(l, v) : Array.isArray(v) ? v.map((x) => sar(l, x)) : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, sar(l, x)])));
TASERON.ar = sar('ar', TASERON.ar);
