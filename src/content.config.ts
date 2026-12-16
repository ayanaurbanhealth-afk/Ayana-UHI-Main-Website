import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * News stories: one folder per story in src/content/news/<url-name>/, holding index.md (the text,
 * with the details below at the top) and its photos. The folder name becomes the page address,
 * e.g. /news/ecews-25-years/. Photo 1 is the story's main photo.
 */
/** The kinds of story, in the order of the news page's filter buttons. */
const storyTypes = ['Milestone', 'Partnership', 'Engagement', 'Perspective', 'Article'] as const;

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
        type: z.enum(storyTypes),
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

// ---------------------------------------------------------------------------------------------
// Site settings and pages: one YAML file each, in content/ and content/pages/. The rules below say
// what each file must contain; a file that breaks them stops the build with a message naming the
// field, so a bad edit never goes live.

/** A link with its visible text. Page addresses start with a slash, e.g. /contact/. */
const link = z.object({ text: z.string(), link: z.string() });

const settings = defineCollection({
  loader: glob({ pattern: 'settings.yml', base: './content' }),
  schema: z.object({
    site_name: z.string(),
    short_name: z.string(),
    other_names: z.array(z.string()),
    site_description: z.string(),
    contact: z.object({
      phone: z.string(),
      email: z.string(),
      city: z.string(),
      country: z.string(),
      country_code: z.string().length(2),
      linkedin_text: z.string(),
      linkedin_link: z.string(),
    }),
    menu: z.array(link),
    menu_button: link,
    header: z.object({
      skip_link_text: z.string(),
      logo_link_label: z.string(),
      menu_label: z.string(),
      open_menu_label: z.string(),
      close_menu_label: z.string(),
    }),
    footer: z.object({
      contact_heading: z.string(),
      links_heading: z.string(),
      links_label: z.string(),
      statement: z.string(),
    }),
    photo_labels: z.object({
      photo_by: z.string(),
      cropped: z.string(),
      licence: z.string(),
      photo_to_come: z.string(),
    }),
  }),
});

/** A page file: content/pages/<name>.yml. */
const pageFile = (name: string) => glob({ pattern: `${name}.yml`, base: './content/pages' });

/** Search-engine title and description for a page. */
const seo = z.object({ title: z.string(), description: z.string().optional() });

const homePage = defineCollection({
  loader: pageFile('home'),
  schema: z.object({ seo }),
});

const notFoundPage = defineCollection({
  loader: pageFile('not-found'),
  schema: z.object({ seo, heading: z.string(), home_link_text: z.string() }),
});

const newsPage = defineCollection({
  loader: pageFile('news'),
  schema: z.object({
    seo,
    label: z.string(),
    heading: z.string(),
    intro: z.string(),
    featured_label: z.string(),
    list_heading: z.string(),
    filters_label: z.string(),
    filter_all: z.string(),
    filter_names: z.record(z.enum(storyTypes), z.string()),
    filter_status_all: z.string(),
    filter_status_some: z.string(),
    story: z.object({
      back_link_text: z.string(),
      at_a_glance: z.string(),
      glance_type: z.string(),
      glance_partner: z.string(),
      glance_place: z.string(),
      glance_date: z.string(),
      photos_heading: z.string(),
      view_photo_label: z.string(),
      previous_photos_label: z.string(),
      next_photos_label: z.string(),
      photo_viewer_label: z.string(),
      previous_photo_label: z.string(),
      next_photo_label: z.string(),
      close_viewer_label: z.string(),
      share_heading: z.string(),
      share_linkedin: z.string(),
      share_whatsapp: z.string(),
      copy_link: z.string(),
      link_copied: z.string(),
      new_tab_note: z.string(),
      more_stories_heading: z.string(),
      all_news_button: z.string(),
    }),
    latest_news: z.object({ label: z.string(), title: z.string(), button_text: z.string() }),
  }),
});

const contactPage = defineCollection({
  loader: pageFile('contact'),
  schema: ({ image }) =>
    z.object({
      seo,
      hero: z.object({ heading: z.string(), text: z.string(), side_image: image() }),
      section_label: z.string(),
      form_button_text: z.string(),
      phone_label: z.string(),
      email_label: z.string(),
      form: z.object({
        name_label: z.string(),
        organisation_label: z.string(),
        email_label: z.string(),
        email_hint: z.string(),
        phone_label: z.string(),
        topic_label: z.string(),
        topics: z.array(z.object({ code: z.string(), text: z.string() })).min(1),
        message_label: z.string(),
        message_hint: z.string(),
        optional_text: z.string(),
        spam_trap_label: z.string(),
        send_button: z.string(),
        sending_button: z.string(),
        messages: z.object({
          one_problem: z.string(),
          several_problems: z.string().includes('{count}'),
          sent: z.string(),
          failed: z.string(),
          name_missing: z.string(),
          email_missing: z.string(),
          email_wrong: z.string(),
          message_missing: z.string(),
          message_too_short: z.string(),
        }),
      }),
      prefer_to_call: z.string(),
    }),
});

export const collections = { news, settings, homePage, newsPage, notFoundPage, contactPage };
