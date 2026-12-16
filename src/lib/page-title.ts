/** The browser-tab title for an inner page, e.g. "About | Ayana Urban Health Initiative". */
export function pageTitle(page: string, siteName: string): string {
  return `${page} | ${siteName}`;
}
