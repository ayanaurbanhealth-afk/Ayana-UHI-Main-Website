/**
 * Fills the {placeholders} in a sentence from a content file, e.g.
 * fillIn('View photo {number} of {total}', { number: 2, total: 9 }) → 'View photo 2 of 9'.
 */
export function fillIn(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (placeholder, name: string) =>
    name in values ? String(values[name]) : placeholder,
  );
}
