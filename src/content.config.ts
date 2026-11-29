import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Any string starting with "TODO:" is a visible placeholder on the page.
const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    headline: z.string(),
    stats: z.array(z.object({ value: z.string(), label: z.string() })),
    facts: z.array(z.object({ key: z.string(), value: z.string() })),
    context: z.array(z.string()),
    problem: z.array(z.string()),
    found: z.array(z.string()),
    decisions: z.array(z.object({ decision: z.string(), tradeoff: z.string() })),
    built: z.array(z.string()),
    results: z.object({
      rows: z.array(z.object({ value: z.string(), label: z.string() })),
      note: z.string(),
    }),
    learned: z.array(z.string()),
    next: z.array(z.string()),
    gallery: z.array(z.string()),
    nextCase: z.object({ title: z.string(), note: z.string() }),
  }),
});

export const collections = { 'case-studies': caseStudies };
