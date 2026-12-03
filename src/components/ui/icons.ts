// SVG icon definitions used by Icon.astro. All icons are drawn on a 24×24 grid.
// To add one, paste the inner SVG markup as `body` (use explicit closing tags).

type SvgAttributes = Record<string, string>;

const roundOutline = (strokeWidth: string): SvgAttributes => ({
  fill: 'none',
  stroke: 'currentColor',
  'stroke-width': strokeWidth,
  'stroke-linecap': 'round',
  'stroke-linejoin': 'round',
});

const roundCapOutline = (strokeWidth: string): SvgAttributes => ({
  fill: 'none',
  stroke: 'currentColor',
  'stroke-width': strokeWidth,
  'stroke-linecap': 'round',
});

export const icons = {
  menu: { attributes: roundCapOutline('2'), body: '<path d="M4 7h16M4 12h16M4 17h16"></path>' },
  arrowRight: { attributes: roundOutline('2.2'), body: '<path d="M5 12h14M13 6l6 6-6 6"></path>' },
  heart: {
    attributes: roundOutline('2'),
    body: '<path d="M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 11c0 5.65-7 10-7 10z"></path>',
  },
  plus: { attributes: roundCapOutline('2.2'), body: '<path d="M12 5v14M5 12h14"></path>' },
  network: {
    attributes: roundOutline('2'),
    body: '<circle cx="5" cy="17" r="2"></circle><circle cx="12" cy="7" r="2"></circle><circle cx="19" cy="17" r="2"></circle><path d="M6.2 15.4 10.8 8.6M13.2 8.6l4.6 6.8"></path>',
  },
  phone: {
    attributes: roundOutline('2'),
    body: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"></path>',
  },
  linkedin: {
    attributes: { fill: 'currentColor' },
    body: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.64-1.6-2.64-1.62 0-1.86 1.26-1.86 2.56v4.91h-4z"></path>',
  },
  mapPin: {
    attributes: roundOutline('2'),
    body: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"></path><circle cx="12" cy="10" r="3"></circle>',
  },
} satisfies Record<string, { attributes: SvgAttributes; body: string }>;

export type IconName = keyof typeof icons;
