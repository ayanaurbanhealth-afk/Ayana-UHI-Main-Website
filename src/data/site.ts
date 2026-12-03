// Organisation-wide facts and navigation, used by every page.
import { toTelHref } from '../lib/phone';
import type { Link } from './types';

const phone = '+234 803 325 5081';
const address = { city: 'Abuja', country: 'Nigeria', countryCode: 'NG' };

export const site = {
  name: 'Ayana Urban Health Initiative',
  short: 'Ayana UHI',
  /** Second line under the short name in the header logo lock-up. */
  logoSubtitle: 'Urban Health Initiative',
  defaultTitle: 'Ayana Urban Health Initiative | Public health solutions for Africa',
  description:
    'Ayana Urban Health Initiative is a Nigerian non-profit consulting organisation in Abuja improving health outcomes through technical assistance, health systems strengthening, programme management, research and partnerships across Africa.',
  logo: 'images/ayana-logo.png',
  /** Browser UI colour (navy). Keep in sync with --color-primary in styles/global.css. */
  themeColor: '#1d2d5c',
  phone,
  phoneHref: toTelHref(phone),
  // TODO before launch: replace with Ayana's LinkedIn page (this is a search URL). See REFACTOR_AUDIT.md B8.
  linkedin: 'https://www.linkedin.com/search/results/all/?keywords=Ayana%20Urban%20Health%20Initiative',
  address,
  location: `${address.city}, ${address.country}`,
};

/** Header navigation. In-page anchors for now; use "/#about"-style links once there are other pages. */
export const mainNav: Link[] = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'What we do' },
  { href: '#experience', label: 'Experience' },
  { href: '#team', label: 'Team' },
];

export const primaryCta: Link = { href: '#contact', label: 'Partner with us' };
