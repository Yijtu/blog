import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 兼容 Pages CMS 等可视化编辑器在可选字段留空时写入 "" 或 null
const optStr = z.preprocess((v) => (v === '' || v === null ? undefined : v), z.string().optional());
const optUrl = z.preprocess((v) => (v === '' || v === null ? undefined : v), z.string().url().optional());

const ideas = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/ideas' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['seed', 'growing', 'shipped', 'dropped']),
    date: z.coerce.date(),
    updated: z.preprocess((v) => (v === '' || v === null ? undefined : v), z.coerce.date().optional()),
    tags: z.array(z.string()).default([]),
    relatedWork: optStr,
    draft: z.boolean().default(false),
  }),
});

const works = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/works' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    role: z.string(),
    period: z.coerce.string(),
    year: z.coerce.number(),
    category: z.enum(['opensource', 'product', 'experiment', 'work']).default('product'),
    stack: z.array(z.string()).default([]),
    cover: optStr,
    links: z
      .object({
        demo: optUrl,
        repo: optUrl,
      })
      .default({}),
    featured: z.boolean().default(false),
    highlight: optStr,
    fromIdea: optStr,
    en: z
      .object({
        title: optStr,
        summary: optStr,
        role: optStr,
        highlight: optStr,
      })
      .optional(),
  }),
});

const log = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/log' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: optStr,
    cover: optStr,
    kind: z.enum(['weekly', 'monthly', 'note', 'life']).default('note'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    updated: z.coerce.date(),
    headline: z.string(),
    location: z.string().default('广州'),
  }),
});

export const collections = { ideas, works, log, pages };
