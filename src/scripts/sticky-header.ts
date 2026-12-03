// Adds `data-scrolled` to the header once the page is scrolled, which switches on its background and shadow.

const SCROLLED_THRESHOLD_PX = 24;

export function initStickyHeader(): void {
  const header = document.querySelector('[data-header]');
  const updateHeader = () => header?.toggleAttribute('data-scrolled', window.scrollY > SCROLLED_THRESHOLD_PX);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}
