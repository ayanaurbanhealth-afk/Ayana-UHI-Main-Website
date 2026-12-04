// TEMPORARY stand-in photos for design review (reviewer brief "Photo options for
// feature/photo-slots", 4 December 2026). These are NOT Ayana's own photos. They show how the
// photo slots look until the client sends real photos. To remove them: set `photoMockup` to
// 'none' (the slots fall back to "photo to come" frames), or delete this file, the
// src/assets/photos/mockup/ folder, and the two imports in home.ts.
import neighbourhood from '../assets/photos/mockup/neighbourhood-kelly.jpg';
import abujaAerial from '../assets/photos/mockup/abuja-aerial-osazemen.jpg';
import abujaStreet from '../assets/photos/mockup/abuja-street-mukhtar.jpg';
import gombe from '../assets/photos/mockup/gombe-health-workers-galadima.jpg';
import type { Photo } from './types';

/**
 * Which layout to show:
 * - 'neighbourhood': Kelly’s aerial in the hero and the Gombe community scene in About.
 * - 'community': Gombe health workers in the hero, the Abuja aerial beside About (preferred).
 * - 'street': the Abuja street in the hero, and About stays text-only.
 * - 'none': no stand-in photos.
 */
export type PhotoMockupLayout = 'neighbourhood' | 'community' | 'street' | 'none';
export const photoMockup = 'neighbourhood' as PhotoMockupLayout;

// Stand-ins show with no text under them (owner request, 4 December 2026). The Pexels licence needs
// no credit; the CC BY-SA photo is credited in the footer instead (see `mockupCredits`).
const pexelsLicence = { name: 'Pexels licence', url: 'https://www.pexels.com/license/' };

const photos = {
  neighbourhood: {
    src: neighbourhood,
    alt: 'An overhead view of tree-lined roads winding between houses and gardens.',
    caption: 'Neighbourhood streets from above.',
    credit: 'Kelly',
    hideCaption: true,
    sourceUrl: 'https://www.pexels.com/photo/3030272/',
  },
  gombe: {
    src: gombe,
    alt: 'Health workers in white coats talk with women and a child sitting and standing against a mud-brick wall; one crouches holding a phone.',
    caption: 'Health workers meet community members in Gombe, Nigeria, April 2026.',
    credit: 'Adamu Galadima',
    sourceUrl:
      'https://www.pexels.com/photo/healthcare-workers-visiting-a-rural-community-in-nigeria-37285163/',
    licence: pexelsLicence,
    hideCaption: true,
  },
  abujaAerial: {
    src: abujaAerial,
    alt: 'Hazy view of Abuja from an aeroplane window: low buildings, open land and a highway.',
    caption: 'Abuja, Nigeria, February 2022.',
    credit: 'Osazemen',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Aerial_view_of_Abuja,_Nigeria.jpg',
    licence: { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' },
    cropped: true,
    hideCaption: true,
  },
  abujaStreet: {
    src: abujaStreet,
    alt: 'Overhead view of a busy Abuja street lined with parked cars, buildings and trees.',
    caption: 'Abuja, Nigeria, April 2026.',
    credit: 'Mukhtar Shuaib Mukhtar',
    sourceUrl: 'https://www.pexels.com/photo/aerial-view-of-busy-street-in-abuja-nigeria-37352207/',
    licence: pexelsLicence,
    hideCaption: true,
  },
} satisfies Record<string, Photo>;

const layouts: Record<PhotoMockupLayout, { hero?: Photo; about?: Photo; aboutTextOnly: boolean }> = {
  neighbourhood: {
    hero: photos.neighbourhood,
    about: photos.gombe,
    aboutTextOnly: false,
  },
  community: { hero: photos.gombe, about: photos.abujaAerial, aboutTextOnly: false },
  street: { hero: photos.abujaStreet, aboutTextOnly: true },
  none: { aboutTextOnly: false },
};

export const mockup = layouts[photoMockup];

/** Stand-ins on the page whose licence requires a credit (anything not under the Pexels licence). */
export const mockupCredits = [mockup.hero, mockup.about].filter(
  (photo): photo is Photo => !!photo?.licence && photo.licence !== pexelsLicence,
);
