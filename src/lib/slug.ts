/**
 * Makes a web address name from words: lower case, letters and numbers joined by hyphens, e.g.
 * "Health financing" → "health-financing". Used for services and engagements added in Pages CMS
 * without an id of their own.
 */
export const slugify = (words: string) =>
  words
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
