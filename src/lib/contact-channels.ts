import { site } from '../data/site';

export interface ContactChannel {
  label: string;
  value: string;
  href: string;
}

/**
 * The ways to reach Ayana, in the order every contact section shows them: phone first, email only
 * once the mailbox is confirmed (site.emailConfirmed), then LinkedIn.
 */
export function contactChannels(labels: { phone: string; email: string }): ContactChannel[] {
  return [
    { label: labels.phone, value: site.phone, href: site.phoneHref },
    ...(site.emailConfirmed ? [{ label: labels.email, value: site.email, href: site.emailHref }] : []),
    { label: site.linkedin.label, value: site.name, href: site.linkedin.href },
  ];
}
