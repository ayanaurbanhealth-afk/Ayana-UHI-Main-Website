import { config } from '../config';
import type { CollectionEntry } from 'astro:content';
import { toTelHref } from './phone';

export interface ContactChannel {
  label: string;
  value: string;
  href: string;
}

/**
 * The ways to reach Ayana, in the order every contact section shows them: phone first, email only
 * once the mailbox is confirmed (config.emailConfirmed), then LinkedIn. Pass content/settings.yml
 * and the section's own "Phone" and "Email" labels.
 */
export function contactChannels(
  settings: CollectionEntry<'settings'>['data'],
  labels: { phone: string; email: string },
): ContactChannel[] {
  const { contact } = settings;
  return [
    { label: labels.phone, value: contact.phone, href: toTelHref(contact.phone) },
    ...(config.emailConfirmed
      ? [{ label: labels.email, value: contact.email, href: `mailto:${contact.email}` }]
      : []),
    { label: contact.linkedin_text, value: settings.site_name, href: contact.linkedin_link },
  ];
}
