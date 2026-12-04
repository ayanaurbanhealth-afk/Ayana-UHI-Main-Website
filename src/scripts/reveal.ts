// Reveals page blocks as they scroll into view (see "Section reveals" in styles/global.css).
// The inline script in Layout.astro adds `reveal-ready` to <html> only when motion is allowed;
// this marks it `reveal-live` so that script's safety timer doesn't undo the effect.

const SELECTOR = '[data-reveal], [data-reveal-group] > *';
const STAGGER_MS = 140;

export function initReveal(): void {
  const root = document.documentElement;
  if (!root.classList.contains('reveal-ready')) return;
  root.classList.add('reveal-live');

  const observer = new IntersectionObserver(
    (entries) => {
      // Blocks that enter together rise one after another, top to bottom.
      entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        .forEach((entry, index) => {
          const element = entry.target as HTMLElement;
          element.style.setProperty('--reveal-delay', `${index * STAGGER_MS}ms`);
          element.classList.add('is-revealed');
          observer.unobserve(element);
        });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0 },
  );

  document.querySelectorAll(SELECTOR).forEach((element) => observer.observe(element));
}
