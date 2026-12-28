// Yapı malzemesi gruplarının metni, dile göre. Grup listesi sozluk-konu.ts → malzeme; adresler adresler.ts → GRUP_EN.
import { M as tr } from './tr';
import { M as en } from './en';
import { M as de } from './de';
import { M as fr } from './fr';
import { M as es } from './es';
import { M as ar } from './ar';
import { M as ru } from './ru';
import type { Lang } from '../../i18n';
const HEPSI = { tr, en, de, fr, es, ar, ru };
export const malzemeDil = (lang: Lang) => HEPSI[lang];
