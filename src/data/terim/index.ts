import { A } from './a';
import { B } from './b';
import { C } from './c';
import type { Detay } from './tip';
export type { Detay } from './tip';
export const DETAY: Record<string, Detay> = { ...A, ...B, ...C };
