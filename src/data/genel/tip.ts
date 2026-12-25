// Genel inşaat terimleri. Türkçe kayıt; öbür diller <dil>/ klasöründe Ceviri olarak durur. Sıra: adres, ad, tanım, açıklama, uygulama adımları, püf noktası, sık hata, sorular, benzer terimler, ekler
export type Genel = { id: string; g: string; ad: string; tan: string; u: string; n: string[]; p: string; h: string; f: [string, string][]; b: string[]; o?: string; soru?: string; tab?: { ad: string; bas: string[]; sat: string[][] }; post?: string; tool?: string; s?: string };
type Ek = Partial<Pick<Genel, 'o' | 'soru' | 'tab' | 'post' | 'tool' | 's'>>;
export const kur = (g: string) => (id: string, ad: string, tan: string, u: string, n: string[], p: string, h: string, f: [string, string][], b: string, x: Ek = {}): Genel => ({ id, g, ad, tan, u, n, p, h, f, b: b.split(' '), ...x });
// Çeviri: ad, soru başlığı ('' ise dilin kalıbı), tanım, açıklama, adımlar, püf noktası, sık hata, sorular, örnek, tablo ('agirlik': demir tablosu hesaptan gelir)
export type Ceviri = [string, string, string, string, string[], string, string, [string, string][], string?, { ad: string; bas: string[]; sat: string[][] | 'agirlik' }?];
