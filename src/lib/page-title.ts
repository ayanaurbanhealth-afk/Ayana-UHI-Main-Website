import { site } from '../data/site';

/** The browser-tab title for an inner page, e.g. "About | Ayana Urban Health Initiative". */
export function pageTitle(page: string): string {
  return `${page} | ${site.name}`;
}
