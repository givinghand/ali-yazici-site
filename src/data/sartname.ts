// Örnek şartnameler (metin sartname.json'da) ve adresleri. Word dosyaları: python3 scripts/sartname-docx.py
import VERI from './sartname.json';
import type { Lang } from '../i18n';
export const SARTNAMELER = VERI.map((s) => ({ ...s, slug: s.id === 'kaba' ? ['ornek-kaba-yapi-sartnamesi', 'sample-structural-works-specification'] : ['ornek-celik-yapi-sartnamesi', 'sample-steel-works-specification'] }));
export type Sartname = (typeof SARTNAMELER)[number];
export const sartnameYol = (s: Sartname) => `/mevzuat/${s.slug[0]}`;
export const sartnameDosya = (s: Sartname, lang: Lang) => `/sartnameler/${s.dosya[lang === 'tr' ? 0 : 1]}.docx`;
