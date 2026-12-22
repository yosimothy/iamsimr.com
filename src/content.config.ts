import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { TAGS } from './site.config';

// One Markdown file in src/content/posts/ is one entry in the log. The file name
// becomes its address: posts/hello-world.md is /log/hello-world/.
// A missing date or an unknown tag fails the build instead of shipping a broken page.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: ({ image }) => z.object({
    title: z.string().optional(), // leave out for a short note
    subtitle: z.string().optional(),
    date: z.coerce.date(),
    logNumber: z.number().int().positive(),
    tag: z.enum(TAGS),
    excerpt: z.string().optional(), // shown in the log; the first paragraph if left out
    figure: z.string().optional(), // label for the "[ FIG. 003 — ... ]" strip in the log
    hero: z.object({ src: image(), alt: z.string(), caption: z.string().optional() }).optional(), // the picture under the title
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
