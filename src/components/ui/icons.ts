// SVG icons used by Icon.astro, drawn on a 24×24 grid. Icons are functional only (arrows, menu):
// the design does not use decorative icons. To add one, paste the inner SVG markup as `body`.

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
} as const;

export type IconName = keyof typeof icons;
