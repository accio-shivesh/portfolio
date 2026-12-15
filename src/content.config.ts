import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Case studies: one MDX file each. Body follows the fixed template
// (Context, Constraints, Role, Architecture, Decisions, Failure modes, Outcomes, Lessons).
const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(), // short name, used in lists and meta
    claim: z.string(), // page headline; may contain <em>…</em> for the accent phrase
    summary: z.string(), // one or two sentences for the work list
    lede: z.string(),
    sheet: z.string(), // drawing-sheet code: A = Airtel Digital, B = before Airtel
    order: z.number(),
    period: z.string(),
    product: z.string(),
    theme: z.string(), // e.g. "Latency and resilience"
    tags: z.array(z.string()),
    stat: z.object({ value: z.string(), label: z.string() }),
    results: z.array(z.object({ value: z.string(), label: z.string(), scope: z.string().optional() })).max(4),
    decisions: z.array(reference('decisions')).default([]),
    // Template sections this case study uses (ids from case-sections.ts). Default: all of them.
    sections: z.array(z.string()).optional(),
    draft: z.boolean().default(false),
  }),
});

const decisions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/decisions' }),
  schema: z.object({
    number: z.number(),
    title: z.string(),
    status: z.enum(['accepted', 'proposed', 'superseded']).default('accepted'),
    caseStudy: reference('caseStudies').optional(),
    area: z.string(),
    context: z.string(),
    decision: z.string(),
    options: z.array(z.string()).optional(),
    why: z.string().optional(),
    consequences: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// Writing/notes collection: add when the first post is ready (see content/TODO.md).

export const collections = { caseStudies, decisions };
