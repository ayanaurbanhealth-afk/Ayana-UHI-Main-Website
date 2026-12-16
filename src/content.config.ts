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
    z
      .object({
        title: z.string(),
        /** Use YYYY-MM when only the month is known, or YYYY-MM-DD for an exact date. */
        date: z.preprocess(
          (value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value),
          z.union([z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/), z.iso.date()]).optional(),
        ),
        /** Fallback order while there are no dates: 1 = most recent. */
        order: z.number().int().positive(),
        /** Show this story in the featured panel at the top of the news page. Without one, the newest story is featured. */
        featured: z.boolean().optional(),
        /** What kind of story: shown in the details line and used by the news page filters. */
        type: z.enum(['Milestone', 'Partnership', 'Engagement', 'Perspective', 'Article']),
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
        /** Optional: keep the opening text (everything before the first heading) free of photos. */
        openingWithoutPhotos: z.boolean().optional(),
        /** Optional: place the first inline photo after this 1-based rendered story block. */
        firstBodyPhotoAfterBlock: z.number().int().positive().optional(),
        /** Optional: 'portrait' or 'landscape' puts only the tall or only the wide photos between
         *  paragraphs. Use none to keep the story body photo-free. */
        bodyPhotos: z.enum(['all', 'portrait', 'landscape', 'none']).optional(),
        /** Fit the entire cover inside news cards when its full composition matters. */
        uncroppedCover: z.boolean().optional(),
        /** Photo 1 is the main photo. Required, except for articles: without one, an article shows a
         *  navy text cover with its pulled quote (owner request, 7 Dec 2026). */
        photos: z
          .array(
            z.object({
              src: image(),
              /** What the photo shows, for people using screen readers. */
              alt: z.string(),
              caption: z.string().optional(),
            }),
          )
          .default([]),
      })
      .refine((story) => story.type === 'Article' || story.photos.length > 0, {
        message: 'Every story except an article needs at least one photo.',
        path: ['photos'],
      }),
});

const contact = defineCollection({
  loader: glob({ pattern: 'contact.yml', base: './content/pages' }),
  schema: ({ image }) => z.object({ hero: z.object({ side_image: image() }) }),
});

export const collections = { news, contact };
