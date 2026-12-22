// Basit geri ödeme süresi. Alternatif deponun bedeli girilirse yalnız ek yatırım,
// girilmezse toplam yatırım yıllık net tasarrufa bölünür. İskonto, vergi ve enflasyon yoktur.
const sayi = (v) => typeof v === 'number' && Number.isFinite(v);

export function geriOdeme({ yatirim, alternatif = null, tasarruf, gider = 0 }) {
  const net = sayi(tasarruf) ? tasarruf - (gider || 0) : null;
  const karsilastirma = sayi(alternatif) && alternatif > 0;
  const esas = sayi(yatirim) && yatirim > 0 ? (karsilastirma ? yatirim - alternatif : yatirim) : null;
  const s = { net, karsilastirma, esas, yil: null };
  if (esas === null) return { ...s, durum: 'bedel-yok' };
  if (karsilastirma && esas <= 0) return { ...s, durum: 'ek-yatirim-yok' };
  if (net === null) return { ...s, durum: 'tasarruf-yok' };
  if (net <= 0) return { ...s, durum: 'geri-donus-yok' };
  return { ...s, durum: 'tamam', yil: esas / net };
}
