// Opens and closes the mobile nav from the hamburger button. It also closes after a link is chosen,
// on Escape, and when the window widens to the desktop layout (where the menu is hidden by CSS).

/** Tailwind's `lg` breakpoint (1024px), where the desktop nav takes over. */
const DESKTOP_LAYOUT = '(min-width: 64rem)';

export function initMobileMenu(): void {
  const toggle = document.querySelector<HTMLElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  if (!toggle || !menu) return;

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('hidden', !open);
  };

  toggle.addEventListener('click', () => setOpen(!isOpen()));
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  window.matchMedia(DESKTOP_LAYOUT).addEventListener('change', (query) => {
    if (query.matches) setOpen(false);
  });
}
