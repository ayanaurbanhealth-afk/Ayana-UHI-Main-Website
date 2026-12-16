import { getCollection, type CollectionEntry } from 'astro:content';

export type NewsStory = CollectionEntry<'news'>;
export type NewsPhoto = NewsStory['data']['photos'][number];

/** A photo taller than it is wide, such as a phone photo held upright. */
export const isPortrait = (photo: NewsPhoto) => photo.file.height > photo.file.width;

/**
 * Dated stories first, newest to oldest. The optional `order` breaks ties (stories without one
 * come first), then the title.
 */
export async function getNews(): Promise<NewsStory[]> {
  const stories = await getCollection('news');
  return stories.sort(
    (a, b) =>
      (b.data.date ?? '').localeCompare(a.data.date ?? '') ||
      (a.data.order ?? 0) - (b.data.order ?? 0) ||
      a.data.title.localeCompare(b.data.title),
  );
}

/**
 * A "related story" link: a news story picked in Pages CMS (stored as its file path, e.g.
 * content/news/ecews-25-years.md), shown with its title; otherwise a typed text and address. A
 * picked story that no longer exists is left out with a build warning, so it can't stop the site.
 */
export async function relatedLink(
  story: string | undefined,
  text: string | undefined,
  href: string | undefined,
): Promise<{ text: string; href: string } | undefined> {
  if (story) {
    const id = story.split('/').pop()!.replace(/\.md$/, '');
    const found = (await getCollection('news')).find((entry) => entry.id === id);
    if (found) return { text: found.data.title, href: newsHref(found) };
    console.warn(`Related story left out: "${story}" is not in content/news/.`);
  }
  return text && href ? { text, href } : undefined;
}

/** The story in the news page's featured panel: the one marked `featured: true`, else the newest. */
export const featuredStory = (stories: NewsStory[]) =>
  stories.find((story) => story.data.featured) ?? stories[0];

/** Page address of a story. */
export const newsHref = (story: NewsStory) => `/news/${story.id}/`;

/**
 * Short summary for lists and link previews: the story's own `summary`, otherwise its first
 * paragraph, cut at a word boundary. Never written for Ayana, only taken from their text.
 */
export function newsSummary(story: NewsStory, maxLength = 180): string {
  if (story.data.summary) return story.data.summary;
  // The first real paragraph: skip headings (#) and list items (-, *, 1.).
  const first =
    (story.body ?? '')
      .trim()
      .split(/\n\s*\n/)
      .find((chunk) => !/^\s*(#|[-*] |\d+\. )/.test(chunk))
      ?.replace(/\s+/g, ' ')
      .trim() ?? '';
  if (first.length <= maxLength) return first;
  return first.slice(0, first.lastIndexOf(' ', maxLength)).replace(/[,;:—–-]$/, '') + '…';
}

/** Display the date at the precision Ayana supplied. */
export function newsDate(story: NewsStory): string | undefined {
  const { date } = story.data;
  if (!date) return undefined;
  return new Date(date).toLocaleDateString('en-GB', {
    day: date.length === 10 ? 'numeric' : undefined,
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Story types in filter order. Their button names are in content/pages/news.yml (filter_names). */
export const newsTypes = ['Milestone', 'Partnership', 'Engagement', 'Perspective', 'Article'] as const;

/** The details line: type, partner, place and date (when known). */
export function newsDetails(story: NewsStory): string[] {
  const { type, partner, place } = story.data;
  return [type, partner, place, newsDate(story)].filter((part): part is string => Boolean(part));
}

/**
 * The pulled quote as displayed: a quote that starts mid-sentence gets a leading ellipsis. It must be
 * copied word for word from the story, so the site never puts words in Ayana's mouth. A quote that
 * isn't in the story text is left out with a build warning, so a typo can't stop the site going live.
 */
export function newsQuote(story: NewsStory): string | undefined {
  const quote = story.data.quote;
  if (!quote) return undefined;
  if (!(story.body ?? '').includes(quote)) {
    console.warn(
      `Pulled quote left out: the quote in content/news/${story.id}.md is not in the story text word for word.`,
    );
    return undefined;
  }
  return /^[a-z]/.test(quote) ? `…${quote}` : quote;
}

/**
 * The story text split into its top-level blocks (paragraphs, lists, headings), so photos can be
 * placed between them. Uses the HTML Astro already rendered from the Markdown.
 */
export function storyBlocks(story: NewsStory): string[] {
  const html = story.rendered?.html ?? '';
  return html
    .split(/\n(?=<(?:p|ul|ol|h[1-6]|blockquote|figure|hr|table)\b)/)
    .map((block) => block.trim())
    .filter(Boolean);
}

/**
 * The extra photos (after the cover) allowed in the story text, as indexes into that list: all of
 * them, only the tall or only the wide ones, or none, when the story sets `body_photos`.
 */
export function bodyPhotoIndexes(story: NewsStory): number[] {
  const [, ...extra] = story.data.photos;
  const choice = story.data.body_photos;
  if (choice === 'none') return [];
  return extra
    .map((photo, index) => ({ photo, index }))
    .filter(({ photo }) =>
      choice === 'portrait' ? isPortrait(photo) : choice === 'landscape' ? !isPortrait(photo) : true,
    )
    .map(({ index }) => index);
}

/**
 * Where the extra photos go in the text: at most one after each paragraph or list, spread evenly,
 * never before the first paragraph and never after the last block (the story opens and closes with
 * words). `photos` lists the indexes of the photos allowed in the text, in order; with
 * `afterFirstHeading`, no photo goes before the first heading, so the opening text stays together.
 * Photos beyond the number of places stay out of the text; the photo strip at the end of the story
 * shows every photo. Returns, for each block index, the photo indexes to show after it.
 */
export function photoPlacement(
  blocks: string[],
  photos: number[],
  afterFirstHeading = false,
  firstPhotoAfterBlock?: number,
): Map<number, number[]> {
  const placement = new Map<number, number[]>();
  const firstHeading = blocks.findIndex((block) => /^<h[1-6]\b/.test(block));
  const openingStart = afterFirstHeading && firstHeading > 0 ? firstHeading - 1 : 0;
  const firstPhotoIndex = (firstPhotoAfterBlock ?? 0) - 1;
  const slots = blocks
    .map((block, index) => ({ block, index }))
    .filter(
      ({ block, index }) =>
        /^<(p|ul|ol)\b/.test(block) &&
        index >= openingStart &&
        index >= firstPhotoIndex &&
        index < blocks.length - 1,
    )
    .map(({ index }) => index);
  const firstSlot = firstPhotoAfterBlock !== undefined && photos.length ? slots.shift() : undefined;
  const inlinePhotos = firstSlot === undefined ? photos : photos.slice(1);
  if (firstSlot !== undefined) placement.set(firstSlot, [photos[0]]);
  const inline = Math.min(inlinePhotos.length, slots.length);
  for (let photo = 0; photo < inline; photo++) {
    placement.set(slots[Math.floor(((photo + 1) * slots.length) / (inline + 1))], [inlinePhotos[photo]]);
  }
  return placement;
}
