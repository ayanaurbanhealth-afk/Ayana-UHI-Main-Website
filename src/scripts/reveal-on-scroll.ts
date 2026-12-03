// Fades in every `.reveal` element the first time it scrolls into view.
// The hidden starting state lives in global.css under `.js .reveal`.

const REVEAL_BEFORE_FULLY_IN_VIEW = '0px 0px -8% 0px';

export function initRevealOnScroll(): void {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
    },
    { rootMargin: REVEAL_BEFORE_FULLY_IN_VIEW },
  );
  document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
}
