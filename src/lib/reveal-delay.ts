/** Inline style that staggers the scroll-reveal animation of the item at `index` in a list. */
export function revealDelay(index: number, stepSeconds: number): string {
  return `transition-delay:${index * stepSeconds}s`;
}
