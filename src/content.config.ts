import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { icons, type IconName } from './components/ui/icons';
import { slugify } from './lib/slug';

/** The kinds of story, in the order of the news page's filter buttons. */
const storyTypes = ['Milestone', 'Partnership', 'Engagement', 'Perspective', 'Article'] as const;

/**
 * News stories: one file per story, content/news/<url-name>.md: the details below at the top, then
 * the story text. Its photos are in media/news/<url-name>/. The file name becomes the page address,
 * e.g. /news/ecews-25-years/, and must never change once live. Photo 1 is the story's main photo.
 */
const news = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/news' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        /** The short words Pages CMS made the file name (the page address) from when the story was
         *  created. Not used by the site: the file name is the address, and it never changes. */
        web_address: z.string().optional(),
        /** Use YYYY-MM when only the month is known, or YYYY-MM-DD for an exact date. */
        date: z.preprocess(
          (value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value),
          z.union([z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/), z.iso.date()]).optional(),
        ),
        /** Optional: breaks ties between stories with the same date (1 = first). Hidden in Pages CMS. */
        order: z.number().int().positive().optional(),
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
        opening_without_photos: z.boolean().optional(),
        /** Optional: place the first inline photo after this 1-based rendered story block. */
        first_body_photo_after_block: z.number().int().positive().optional(),
        /** Optional: 'portrait' or 'landscape' puts only the tall or only the wide photos between
         *  paragraphs. Use none to keep the story body photo-free. */
        body_photos: z.enum(['all', 'portrait', 'landscape', 'none']).optional(),
        /** Fit the entire cover inside news cards when its full composition matters. */
        uncropped_cover: z.boolean().optional(),
        /** Photo 1 is the main photo. Required, except for articles: without one, an article shows a
         *  navy text cover with its pulled quote (owner request, 7 Dec 2026). */
        photos: z
          .array(
            z.object({
              file: image(),
              /** What the photo shows, for people using screen readers. */
              alt_text: z.string().min(1, 'Every photo needs alt text: describe what it shows.'),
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

/** A photo with its alt text (for people using screen readers) and optional caption and credit. */
const photo = (image: () => z.ZodType<ImageMetadata>) =>
  z.object({
    file: image(),
    alt_text: z.string().min(1, 'Every photo needs alt text: describe what it shows.'),
    caption: z.string().optional(),
    credit: z.string().optional(),
    credit_link: z.string().optional(),
    licence: z.string().optional(),
    licence_link: z.string().optional(),
    /** Adds "Cropped from the original." to the caption. */
    cropped: z.boolean().optional(),
    /** Which part of the photo to keep when the frame crops it. */
    position: z.enum(['center', 'top', 'bottom', 'right', 'left']).optional(),
    /** Show the photo with no caption under it. */
    hide_caption: z.boolean().optional(),
  });

/**
 * A photo slot that may stay empty. Pages CMS saves an empty slot as `photo: {}` (or with empty
 * boxes), which would otherwise fail the photo rules and stop the build: a photo without a file
 * counts as no photo.
 */
const optionalPhoto = (image: () => z.ZodType<ImageMetadata>) =>
  z.preprocess((value) => {
    if (value && typeof value === 'object' && !('file' in value && (value as { file?: unknown }).file))
      return undefined;
    return value;
  }, photo(image).optional());

/** A section's small label and its heading. */
const labelAndTitle = { label: z.string(), title: z.string() };
const iconName = z.enum(Object.keys(icons) as [IconName, ...IconName[]]);

/** One person on the Our people page. */
const person = (image: () => z.ZodType<ImageMetadata>) =>
  z.object({
    name: z.string(),
    credentials: z.string().optional(),
    position: z.string(),
    /** A blank line starts a new paragraph. */
    bio: z.string(),
    note: z.string().optional(),
    photo: image().optional(),
    /** CSS object-position, e.g. "50% 15%" keeps the top of a tall photo. */
    photo_position: z.string().optional(),
  });

const homePage = defineCollection({
  loader: pageFile('home'),
  schema: ({ image }) =>
    z.object({
      seo,
      hero: z.object({
        title_start: z.string(),
        title_highlight: z.string(),
        title_end: z.string().optional(),
        text: z.string(),
        button_text: z.string(),
        button_link: z.string(),
        second_button_text: z.string(),
        second_button_link: z.string(),
        photo: optionalPhoto(image),
      }),
      figures: z.object({
        caption: z.string(),
        items: z.array(z.object({ number: z.string(), label: z.string() })),
      }),
      about: z.object({ ...labelAndTitle, button_text: z.string() }),
      what_we_do: z.object({ label: z.string(), button_text: z.string() }),
      our_work: z.object({ label: z.string(), button_text: z.string() }),
      partners: z.object({
        title: z.string(),
        items: z.array(
          z.object({ name: z.string(), logo: image().optional(), dark_background: z.boolean().optional() }),
        ),
      }),
      our_people: z.object({ ...labelAndTitle, button_text: z.string(), portraits: z.array(z.string()) }),
      latest_news: z.object({ ...labelAndTitle, button_text: z.string() }),
    }),
});

const aboutPage = defineCollection({
  loader: pageFile('about'),
  schema: ({ image }) =>
    z.object({
      seo,
      hero: z.object({ heading: z.string(), text: z.string(), photo: optionalPhoto(image) }),
      who_we_are: z.object({ title: z.string(), paragraphs: z.array(z.string()) }),
      mission_and_vision: z.object({
        title: z.string(),
        statements: z.array(z.object({ title: z.string(), text: z.string(), icon: iconName })),
      }),
      values: z.object({
        title: z.string(),
        items: z.array(z.object({ title: z.string(), icon: iconName, text: z.string() })),
      }),
      how_we_work: z.object({ title: z.string(), paragraphs: z.array(z.string()) }),
      why_partner_with_us: z.object({ title: z.string(), paragraphs: z.array(z.string()) }),
      governance: z.object({
        title: z.string(),
        core_team_title: z.string(),
        core_team_link_text: z.string(),
        trustees_title: z.string(),
        trustees_link_text: z.string(),
      }),
      partners: z.object({ title: z.string(), text: z.string() }),
    }),
});

const whatWeDoPage = defineCollection({
  loader: pageFile('what-we-do'),
  schema: ({ image }) =>
    z.object({
      seo,
      hero: z.object({
        heading: z.string(),
        text: z.string(),
        photo: optionalPhoto(image),
        photo_brief: z.string(),
      }),
      fields_of_practice: z.object({
        title: z.string(),
        items: z.array(z.object({ title: z.string(), summary: z.string() })),
      }),
      services: z.object({
        title: z.string(),
        example_lead_in: z.string().optional(),
        items: z.array(
          z
            .object({
              /** Web address name (/what-we-do/#id). Without one, it is made from the title. */
              id: z
                .string()
                .regex(/^[a-z0-9-]+$/, 'Use small letters, numbers and hyphens only.')
                .optional(),
              title: z.string(),
              summary: z.string(),
              /** A news story picked in Pages CMS (its file path). Wins over example_text/example_link. */
              example_story: z.string().optional(),
              example_text: z.string().optional(),
              example_link: z.string().optional(),
            })
            .transform((service) => ({ ...service, id: service.id ?? slugify(service.title) })),
        ),
      }),
      how_we_work: z.object({ title: z.string(), text: z.string() }),
    }),
});

const ourWorkPage = defineCollection({
  loader: pageFile('our-work'),
  schema: ({ image }) =>
    z.object({
      seo,
      hero: z.object({
        heading: z.string(),
        text: z.string().optional(),
        photo: optionalPhoto(image),
        mirror_photo: z.boolean().optional(),
        photo_brief: z.string(),
      }),
      jump_label: z.string(),
      featured: z.object({
        label: z.string(),
        id: z.string().regex(/^[a-z0-9-]+$/, 'Use small letters, numbers and hyphens only.'),
        organisation: z.string(),
        service: z.string(),
        summary: z.string(),
        facts: z.array(z.object({ label: z.string(), value: z.string() })),
        photo: optionalPhoto(image),
        photo_brief: z.string(),
      }),
      other_engagements: z.object({
        title: z.string(),
        story_lead_in: z.string().optional(),
        items: z.array(
          z
            .object({
              /** Web address name (/our-work/#id). Without one, it is made from the organisation. */
              id: z
                .string()
                .regex(/^[a-z0-9-]+$/, 'Use small letters, numbers and hyphens only.')
                .optional(),
              organisation: z.string(),
              place: z.string(),
              service: z.string(),
              description: z.string(),
              /** A news story picked in Pages CMS (its file path). Wins over story_text/story_link. */
              story: z.string().optional(),
              story_text: z.string().optional(),
              story_link: z.string().optional(),
            })
            .transform((entry) => ({ ...entry, id: entry.id ?? slugify(entry.organisation) })),
        ),
      }),
    }),
});

const peoplePage = defineCollection({
  loader: pageFile('people'),
  schema: ({ image }) =>
    z.object({
      seo,
      hero: z.object({ heading: z.string(), text: z.string(), portraits: z.array(z.string()) }),
      jump_label: z.string(),
      team: z.object({ title: z.string(), members: z.array(person(image)) }),
      board: z.object({ title: z.string(), intro: z.string(), members: z.array(person(image)) }),
    }),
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
        topic_hint: z.string(),
        topics: z.array(z.object({ code: z.string(), text: z.string() })).min(1),
        message_label: z.string(),
        message_hint: z.string(),
        optional_text: z.string(),
        spam_trap_label: z.string(),
        closing_text: z.string(),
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

export const collections = {
  news,
  settings,
  homePage,
  aboutPage,
  whatWeDoPage,
  ourWorkPage,
  peoplePage,
  newsPage,
  contactPage,
  notFoundPage,
};
