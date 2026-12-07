// SVG icons used by Icon.astro, drawn on a 24×24 grid in one thin-line style. Mostly functional
// (arrows, menu); the only others mark Mission and Vision and the four values on the About
// page (owner requests, 7 Dec 2026). To add one, paste the inner SVG markup as `body`.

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
  /** Equity: a balance scale. */
  scale: {
    attributes: stroke,
    body: '<path d="M12 4v16M8 20h8M4 7h16M6 7l-3 6M6 7l3 6M18 7l-3 6M18 7l3 6"></path><path d="M3 13a3 3 0 0 0 6 0ZM15 13a3 3 0 0 0 6 0Z"></path>',
  },
  /** Partnership: two linked circles. */
  link: {
    attributes: stroke,
    body: '<circle cx="9" cy="12" r="6"></circle><circle cx="15" cy="12" r="6"></circle>',
  },
  /** Innovation: a light bulb. */
  bulb: {
    attributes: stroke,
    body: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3Z"></path>',
  },
  /** Excellence: a star. */
  star: {
    attributes: stroke,
    body: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"></path>',
  },
} as const;

export type IconName = keyof typeof icons;
