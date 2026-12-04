import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { parsePostFilename } from './lib/blog-filename.mjs';

const blog = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/blog',
    generateId: ({ entry }) => parsePostFilename(entry).slug,
  }),
  schema: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    draft: z.boolean().default(false),
    /** URL of the same post on LinkedIn, shown as "Also posted on LinkedIn" after the footnotes. */
    linkedin: z.string().url().optional(),
  }),
});
export const collections = { blog };
