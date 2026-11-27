import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    preview: z.string().optional(),
    hero: z.boolean().default(false),
    readingTime: z.string().optional(),
    draft: z.boolean().default(false),
    toc: z.boolean().default(true),
    codeId: z.string().optional(),
    lang: z.enum(['bg', 'en']).default('bg'),
    translationKey: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    stack: z.array(z.string()).default([]),
    status: z.enum(['active', 'archived', 'open-source']).default('open-source'),
    preview: z.string().optional(),
    github: z.string().url().optional(),
    huggingface: z.string().url().optional(),
    demo: z.string().url().optional(),
    codeId: z.string().optional(),
    lang: z.enum(['bg', 'en']).default('bg'),
    translationKey: z.string().optional(),
  }),
});

export const collections = { posts, projects };
