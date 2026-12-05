import { getCollection, type CollectionEntry } from 'astro:content';

export type NewsStory = CollectionEntry<'news'>;

/** All stories, newest first: by date when both have one, otherwise by `order` (1 = newest). */
export async function getNews(): Promise<NewsStory[]> {
  const stories = await getCollection('news');
  return stories.sort((a, b) => {
    if (a.data.date && b.data.date) return b.data.date.getTime() - a.data.date.getTime();
    return a.data.order - b.data.order;
  });
}

/** Page address of a story. */
export const newsHref = (story: NewsStory) => `/news/${story.id}/`;

/**
 * Short summary for lists and link previews: the story's own `summary`, otherwise its first
 * paragraph, cut at a word boundary. Never written for Ayana, only taken from their text.
 */
export function newsSummary(story: NewsStory, maxLength = 180): string {
  if (story.data.summary) return story.data.summary;
  const first =
    (story.body ?? '')
      .trim()
      .split(/\n\s*\n/)[0]
      ?.replace(/\s+/g, ' ')
      .trim() ?? '';
  if (first.length <= maxLength) return first;
  return first.slice(0, first.lastIndexOf(' ', maxLength)).replace(/[,;:—–-]$/, '') + '…';
}

/** "4 December 2026", or nothing while the story has no date. */
export const newsDate = (story: NewsStory) =>
  story.data.date?.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/** Story types in filter order, with their plural labels for the news page tabs. */
export const newsTypes = [
  { type: 'Milestone', label: 'Milestones' },
  { type: 'Partnership', label: 'Partnerships' },
  { type: 'Perspective', label: 'Perspectives' },
] as const;

/** The details line: type, partner, place and date (when known). */
export function newsDetails(story: NewsStory): string[] {
  const { type, partner, place } = story.data;
  return [type, partner, place, newsDate(story)].filter((part): part is string => Boolean(part));
}

/** The pulled quote as displayed: a quote that starts mid-sentence gets a leading ellipsis. */
export function newsQuote(story: NewsStory): string | undefined {
  const quote = story.data.quote;
  if (!quote) return undefined;
  return /^[a-z]/.test(quote) ? `…${quote}` : quote;
}
