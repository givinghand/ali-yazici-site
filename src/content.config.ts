import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog yazıları: src/content/yazilar/*.md
const yazilar = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/yazilar' }),
  schema: z.object({
    title: z.string(),
    seo: z.string().optional(),
    description: z.string(),
    answer: z.string().optional(), // "Kısa cevap": yazının başında 2–3 cümlelik doğrudan cevap (arama sonuçlarındaki alıntılar için)
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    category: z.enum(['Saha notları', 'Maliyet', 'Planlama', 'Kalite', 'İSG', 'Dijital inşaat', 'Kariyer', 'Duyuru']).default('Saha notları'),
    draft: z.boolean().default(false),
  }),
});

// Akademik / teknik yayınlar: src/content/yayinlar/*.md
const yayinlar = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/yayinlar' }),
  schema: z.object({
    title: z.string(),
    type: z.enum(['Makale', 'Dergi yazısı', 'Bildiri', 'Tez', 'Teknik rapor']),
    venue: z.string(),            // dergi / konferans / kurum
    date: z.coerce.date(),
    authors: z.array(z.string()).default(['Ali K. Yazıcı']),
    abstract: z.string(),
    description: z.string().optional(),           // arama sonuçlarındaki açıklama; yoksa özetten alınır
    doi: z.string().optional(),
    url: z.string().url().optional(),
    pdf: z.string().optional(),   // public/yayinlar/dosya.pdf -> "/yayinlar/dosya.pdf"
    tags: z.array(z.string()).default([]),
    lang: z.enum(['tr', 'en', 'de', 'fr', 'es', 'ar', 'ru']).default('tr'),
    en: z.string().optional(),
    keywords: z.array(z.string()).default([]),   // makale başındaki "Anahtar kelimeler"
    wip: z.boolean().default(false),              // true: "Çalışma metni" durum satırı ve uyarı kutusu
    version: z.string().optional(),               // çalışma metni sürümü, ör. "0.3"
    updated: z.coerce.date().optional(),
    finding: z.string().optional(),               // listede ve sayfada tek cümlelik bulgu
    scope: z.string().optional(),                 // kapsam ve hariçler
    next: z.string().optional(),                  // sonraki sürümü tetikleyen koşul
    changelog: z.array(z.string()).default([]),   // sürüm notları, en yeni üstte
    series: z.string().optional(),                // rapor numarası, ör. "AKY-TR-2026-01"
    draft: z.boolean().default(false),
  }),
});

export const collections = { yazilar, yayinlar };
