// Reads the content files in content/. Each content file is one Astro content collection (rules in
// src/content.config.ts), so this is all it takes to read a content file in a component:
//   const settings = await getSettings();          → content/settings.yml
//   const home = await getPage('homePage');        → content/pages/home.yml
import { getCollection, type CollectionEntry, type CollectionKey } from 'astro:content';

type PageCollection = Exclude<CollectionKey, 'news' | 'settings'>;

/** content/settings.yml */
export async function getSettings(): Promise<CollectionEntry<'settings'>['data']> {
  const [file] = await getCollection('settings');
  if (!file) throw new Error('content/settings.yml is missing.');
  return file.data;
}

/** content/pages/<name>.yml, e.g. getPage('homePage') for home.yml. */
export async function getPage<C extends PageCollection>(collection: C): Promise<CollectionEntry<C>['data']> {
  const [file] = await getCollection(collection);
  if (!file) throw new Error(`The content file for ${collection} is missing from content/pages/.`);
  return file.data as CollectionEntry<C>['data'];
}
