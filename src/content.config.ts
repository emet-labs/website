import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Posts for /writing: research explainers, engineering notes and the like. One .mdx (or .md) file each. */
const writing = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
	schema: z.object({
		title: z.string(),
		/** One or two sentences: the index entry and the meta description. */
		description: z.string(),
		date: z.coerce.date(),
		/** Short label above the title, e.g. "Engineering" or "Research". */
		category: z.string().default('Engineering'),
		draft: z.boolean().default(false),
	}),
});

export const collections = { writing };
