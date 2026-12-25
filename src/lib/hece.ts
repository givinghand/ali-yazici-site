// Dar ekranda bölünebilsin diye uzun kelimelere görünmez tire (U+00AD) ekler.
// Tire yalnız satır sonunda görünür. Tarayıcının heceleme sözlüğü olmadığı yerde de çalışır.
const S = '\u00ad';
const EK: Record<string, string> = {
  de: 'Leistungs|tabelle Bau|aufträge Baumeister|arbeiten Geschäfts|entwicklung Schnittstellen|koordination Schnittstellen|arbeiten Schnittstellen|details Finanzierungs|bedingungen Leitungs|durchführungen Mengen|überschreitungen Materialfreigabe|anträge Entscheidungs|vorlagen Automatisierungs|teams Bauherren|anweisungen Bestell|anforderungen Bürgschafts|unterlagen Genehmigungs|verfahren Kolonnen|anweisungen Leistungsstand|messung Lieferanten|angeboten Material|beschaffung Material|bestellung Monats|abrechnungen Montage|toleranzen Planungs|änderungen Positions|beschreibungen Projekt|spezifikation Qualifikations|listen Qualitäts|kontrolle Stillstands|zeiten Vergabe|unterlagen Vertrags|kalkulation Vor|vereinbarungen Einkaufs|verfolgung Einheitspreis|analyse Düsenstrahl|säulen Decken|aussparungen Bieter|bedingungen Baustellen|führung Baustellen|logistik Asphalt|produktion Architektur|planung Abweichungs|berichte Abrechnungs|prüfung Kollisions|prüfung Projekt|leitung Bau|stellen|management Nach|unternehmer Tragwerks|planung Mengen|ermittlung Kosten|ermittlung Aus|schreibungen',
  fr: 'approvision|nements réordonnan|cement interna|tionales multina|tionales concession|naires correspon|dantes Développe|ment',
  es: 'Responsabili|dades multinacio|nales especifica|ciones especializa|ción resecuen|ciación Homogenei|zación automatiza|ción subcontra|tistas certifica|ciones',
  ru: 'Автоматизиро|ванный Непредска|зуемо автоматизиро|ванного Освидетель|ствование последова|тельности последова|тельность многонацио|нальными многонацио|нальных Вертикаль|ность строитель|ства',
  en: 'reconcilia|tion subcon|tractors qualifica|tions specifica|tions',
  tr: 'değişiklik|lerinde tekrarlan|masının uygunsuz|lukları karşılaştır|ma Muvafakat|name',
};
const cift = Object.fromEntries(Object.entries(EK).map(([l, s]) => [l, s.split(' ').map((w) => [w.replaceAll('|', ''), w.replaceAll('|', S)] as const)]));
export const hece = (s: string, lang: string) => (cift[lang] || []).reduce((a, [w, b]) => a.replaceAll(w, b), String(s ?? ''));
