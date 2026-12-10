// Organisation-wide facts and navigation, used by every page.
import { toTelHref } from '../lib/phone';
import type { Link } from './types';

const phone = '+234 807 709 9652';
const email = 'info@ayanaurbanhealth.com';
// Office address (footer and search-engine data). Describe where Ayana works as "Nigeria", not the
// city: international readers may not know Abuja, and projects run across the country.
const address = { city: 'Abuja', country: 'Nigeria', countryCode: 'NG' };

export const site = {
  name: 'Ayana Urban Health Initiative',
  short: 'Ayana UHI',
  defaultTitle: 'Ayana Urban Health Initiative | Public health consultancy, Nigeria',
  description:
    'Ayana Urban Health Initiative is a non-profit public health consultancy based in Nigeria. We help governments, donors and local organisations design, fund, run and evaluate health programmes across Africa.',
  /**
   * Logo files, all made from the official logo the client sent on 4 Dec 2026 (the source and the
   * separated parts are kept outside the repo in brand/ayana-official). Horizontal lockups are
   * 550 x 150 px.
   */
  logo: {
    /** Symbol and full-colour text, for light backgrounds. */
    onLight: 'images/brand/ayana-logo-horizontal.png',
    /** Symbol and white text, for the hero photo and the navy footer. */
    onDark: 'images/brand/ayana-logo-horizontal-reverse.png',
    /** Browser tab icons (symbol only). */
    icon: 'images/brand/ayana-icon-32.png',
    iconLarge: 'images/brand/ayana-icon-192.png',
    /** iPhone home-screen icon (symbol on white; iOS doesn't allow transparency). */
    appleTouchIcon: 'images/brand/ayana-apple-touch-icon.png',
    /** Link preview for WhatsApp, LinkedIn and X: 1200 x 630, full logo on white. */
    social: 'images/brand/ayana-logo-social.png',
  },
  /**
   * Browser bar colour. White to match the phone background (--color-paper below 1024px in
   * styles/global.css). Desktop browsers ignore it.
   */
  themeColor: '#ffffff',
  phone,
  phoneHref: toTelHref(phone),
  email,
  emailHref: `mailto:${email}`,
  linkedin: {
    label: 'LinkedIn',
    href: 'https://ng.linkedin.com/in/ayana-urban-health-initiative-47a0931a1',
  } satisfies Link,
  address,
  location: `${address.city}, ${address.country}`,
  /** Where the enquiry form posts. The PHP handler on the host is still to be written. */
  formEndpoint: '/contact.php',
  /**
   * Photo slots without a photo show a dashed 'photo to come' frame while this is true, so you can
   * see where photos would go. Set it to false to hide every empty slot (filled slots still show).
   */
  showPhotoPlaceholders: true,
  /** Show the email address on the site only once the mailbox is confirmed to receive mail. */
  emailConfirmed: true,
  /** Show the enquiry form only once contact.php is on the host and delivery has been tested. */
  formEnabled: false,
};

export const whatWeDoLink: Link = { href: '/what-we-do/', label: 'What we do' };

export const ourWorkLink: Link = { href: '/our-work/', label: 'Our work' };

/** Header navigation. Home-page anchors are written as "/#id" so they work from every page. */
export const mainNav: Link[] = [
  { href: '/about/', label: 'About us' },
  whatWeDoLink,
  ourWorkLink,
  { href: '/people/', label: 'Our people' },
  { href: '/news/', label: 'News and articles' },
];

export const primaryCta: Link = { href: '/contact/', label: 'Partner with us' };
