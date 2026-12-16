// The shapes of the content components receive, taken from the rules in src/content.config.ts.
import type { CollectionEntry } from 'astro:content';

/** A photo from a content file: file, alt text, caption, credit… */
export type Photo = NonNullable<CollectionEntry<'homePage'>['data']['hero']['photo']>;

/** One person from content/pages/people.yml. */
export type Person = CollectionEntry<'peoplePage'>['data']['team']['members'][number];
