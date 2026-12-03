/** Turns a display number such as "+234 803 325 5081" into a dialable "tel:+2348033255081" link. */
export function toTelHref(displayNumber: string): string {
  return `tel:${displayNumber.replace(/[^\d+]/g, '')}`;
}
