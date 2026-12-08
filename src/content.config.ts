import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// A chart described in a project's frontmatter. `data` names a JSON file in src/data/.
const chart = z.object({
  data: z.string(),
  title: z.string(),
  subtitle: z.string().optional(),
  x: z.string(),
  y: z.string(),
  series: z.string().optional(),
  mark: z.enum(['line', 'bar']).default('line'),
  xType: z.enum(['year', 'date', 'category']).default('year'),
  yLabel: z.string().optional(),
  source: z.string().optional(),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    chart: chart.optional(),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, writing };
