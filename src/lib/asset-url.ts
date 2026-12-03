/** Public URL for a file in `public/`, e.g. assetUrl('images/logo.png'). Respects Astro's `base` setting. */
export function assetUrl(pathInPublic: string): string {
  return `${import.meta.env.BASE_URL}${pathInPublic}`;
}
