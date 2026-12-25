// Yazının "Sık sorulan sorular" / "Frequently asked questions" bölümünden soru–cevap çiftleri (FAQPage yapısal verisi).
// Biçim: **Soru?** satırı, hemen altında (boş satır olmadan) cevap. Bağlantı ve vurgular düz metne çevrilir.
const plain = (s: string) => s.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`]+/g, '').replace(/\s+/g, ' ').trim();
export function faqOf(body: string): [string, string][] {
  const m = body.match(/^## (?:Sık sorulan sorular|Frequently asked questions|Häufige Fragen|Questions fréquentes|Preguntas frecuentes|أسئلة شائعة|Частые вопросы)[ \t]*\n([\s\S]*?)(?=\n## |$(?![\s\S]))/im);
  if (!m) return [];
  return m[1].split(/\n\s*\n/).map((b) => b.trim().match(/^\*\*(.+?)\*\*\s*\n([\s\S]+)$/)).filter(Boolean)
    .map((q) => [plain(q![1]), plain(q![2])] as [string, string]).filter(([q, a]) => q && a);
}
