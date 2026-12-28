// En çok aranan terim sayfalarının ek bölümleri (Term.astro). Metin parçası: paragraf, madde listesi ya da tablo (ilk satır başlık).
export type Parca = string | string[] | { t: string[][] };
export type Derin = { b: [string, Parca[]][]; f: [string, string][] };
