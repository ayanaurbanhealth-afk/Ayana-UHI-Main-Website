import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * News stories: one folder per story in src/content/news/<url-name>/, holding index.md (the text,
 * with the details below at the top) and its photos. The folder name becomes the page address,
 * e.g. /news/ecews-25-years/. Photo 1 is the story's main photo.
 */
const news = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/news' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Publication date. Optional until Ayana confirms dates; dated stories sort newest first. */
      date: z.coerce.date().optional(),
      /** Fallback order while there are no dates: 1 = most recent. */
      order: z.number().int().positive(),
      /** Show this story in the featured panel at the top of the news page. Without one, the newest story is featured. */
      featured: z.boolean().optional(),
      /** What kind of story: shown in the details line and used by the news page filters. */
      type: z.enum(['Milestone', 'Partnership', 'Engagement', 'Perspective']),
      /** Main partner organisation named in the story, if there is one. */
      partner: z.string().optional(),
      /** Where it happened, only as the story states it. */
      place: z.string().optional(),
      /** Pulled quote: copied word for word from the story (a test checks this). */
      quote: z.string().optional(),
      /** Optional headline figures shown under the title, e.g. { value: '2 days', label: 'interactive learning' }. */
      figures: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
      /** Optional short summary for lists and link previews. Without it, the first paragraph is used. */
      summary: z.string().optional(),
      photos: z
        .array(
          z.object({
            src: image(),
            /** What the photo shows, for people using screen readers. */
            alt: z.string(),
            caption: z.string().optional(),
          }),
        )
        .min(1),
    }),
});

export const collections = { news };
