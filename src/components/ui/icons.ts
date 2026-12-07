// SVG icons used by Icon.astro, drawn on a 24×24 grid in one thin-line style. Mostly functional
// (arrows, menu); the only others mark Mission and Vision on the About page (owner request,
// 7 Dec 2026). To add one, paste the inner SVG markup as `body`.

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  'stroke-width': '1.75',
  'stroke-linecap': 'square',
  'stroke-linejoin': 'miter',
} as const;

export const icons = {
  menu: { attributes: stroke, body: '<path d="M3 7h18M3 12h18M3 17h18"></path>' },
  close: { attributes: stroke, body: '<path d="M5 5l14 14M19 5 5 19"></path>' },
  arrowRight: { attributes: stroke, body: '<path d="M4 12h15M13 6l6 6-6 6"></path>' },
  arrowDown: { attributes: stroke, body: '<path d="M12 4v15M6 13l6 6 6-6"></path>' },
  arrowLeft: { attributes: stroke, body: '<path d="M20 12H5M11 6l-6 6 6 6"></path>' },
  /** Mission: a target. */
  target: {
    attributes: stroke,
    body: '<circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="5"></circle><circle cx="12" cy="12" r="1"></circle>',
  },
  /** Vision: an eye. */
  eye: {
    attributes: stroke,
    body: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"></path><circle cx="12" cy="12" r="3"></circle>',
  },
} as const;

export type IconName = keyof typeof icons;
