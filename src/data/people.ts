// The Our people page (/people/): the whole Ayana team, in sections.
//
// TO ADD A PERSON: add an entry to the right section's `members` below (photo optional).
// TO ADD A SECTION (for example "Advisers" or "Staff"): add an object to `peopleSections` with an
// `id` (used in the page address, e.g. /people/#advisers), a `title`, an optional `intro` and its
// `members`. The page, the jump links at the top and the order all follow this list.
//
// Board source: Ayana's "Board of Trustees List" document, December 2026. Owner request, 7 Dec
// 2026: each trustee follows the team's format, a one-line bio and a short note, condensed from
// their full bio (only facts it states). The full bios are kept in AyanaUrban/content/source/
// board-bios-full-v1-7dec.txt, outside the site. Trustees are in the document's order (no board roles such
// as Chair were given). Which photo belongs to which trustee still needs Ayana's confirmation for
// Ifesi, Eyo and Ndulue (their photos came after their bios in the document; the others before).
import { site } from './site';
import type { ImageMetadata } from 'astro';
import olawaleSalami from '../assets/board/olawale-salami.jpg';
import terrenceEpieBeteck from '../assets/board/terrence-epie-beteck.png';
import chiomaNwuba from '../assets/board/chioma-nwuba.png';
import ugochukwuIfesi from '../assets/board/ugochukwu-ifesi.jpg';
import andyEyo from '../assets/board/andy-eyo.png';
import nwokediAustinNdulue from '../assets/board/nwokedi-austin-ndulue.png';
import { pageTitle } from '../lib/page-title';
import { about, team } from './home';

export interface Person {
  name: string;
  /** Degrees, when known. */
  credentials?: string;
  /** Role at Ayana or current position elsewhere, in a few words. */
  position: string;
  /** Each string is one paragraph. */
  bio: string[];
  /** The single most relevant fact, shown as a short note under the bio. */
  note?: string;
  /** Without a photo, the page shows the person's initials in a navy square. */
  photo?: { src: ImageMetadata; focus?: string };
}

export interface PeopleSection {
  /** Used for the page address (/people/#id) and the jump links. */
  id: string;
  title: string;
  intro?: string;
  members: Person[];
}

export const peoplePage = {
  title: pageTitle('Our people', site.name),
  description:
    'The team and Board of Trustees of Ayana Urban Health Initiative: public health, research and development specialists working across Africa.',
  label: 'Our people',
  heading: 'The people behind Ayana',
  // Already on the homepage (About); kept in one place.
  intro: about.paragraphs[2],
  jumpLabel: 'On this page',
};

/** Links to this page from the homepage "Our people" section and the footer. */
export const peopleLink = { href: '/people/', label: 'Meet the whole team' };
export const boardLink = { href: '/people/#board', label: 'Board of Trustees' };

/** Include the section so people who serve on both groups have distinct profile links. */
export function personAnchor(section: string, name: string): string {
  const slug = name
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '');
  return `${section}-${slug}`;
}

// The consultants come from the homepage data (home.ts), so both places always match.
// Portraits for people who appear in more than one section (same person, same photo).
// Dr. Ndulue is both Founding Partner and a trustee (confirmed by the owner, 5 Dec 2026).
const sharedPhotos: Record<string, Person['photo']> = {
  'Dr. Nwokedi Austin Ndulue': { src: nwokediAustinNdulue, focus: '50% 25%' },
};

// Square crops of tall portraits: "top" keeps the head and shoulders in frame.
const focusPosition = {
  top: '50% 15%',
  center: '50% 50%',
  bottom: '50% 85%',
  right: '100% 50%',
  left: '0% 50%',
};

const consultants: Person[] = team.members.map((member) => ({
  name: member.name,
  credentials: member.credentials,
  position: member.role,
  bio: [member.bio],
  note: member.note,
  photo: member.portrait.photo
    ? { src: member.portrait.photo.src, focus: focusPosition[member.portrait.photo.focus ?? 'center'] }
    : sharedPhotos[member.name],
}));

const trustees: Person[] = [
  {
    name: 'Dr. Olawale Salami',
    position: 'Head of Clinical Trials, University of Global Health Equity, Kigali, Rwanda',
    bio: [
      'Physician, clinical researcher and drug development specialist with over 15 years of experience leading Phase I–IV clinical trials.',
    ],
    note: 'Previously held senior clinical trial and medical roles at SGS, ExeVir Bio, FIND Diagnostics and DNDi.',
    photo: { src: olawaleSalami, focus: '50% 30%' },
  },
  {
    name: 'Dr. Terrence Epie Beteck',
    credentials: 'MD, MSc, MBA',
    position: 'Co-Founder and CEO, Ensuram',
    bio: [
      'Medical doctor and global health strategist with over a decade of experience in global health, value-based care and universal health insurance.',
    ],
    note: 'Leads Ensuram, a digital healthcare payment and marketplace platform expanding access to affordable healthcare in Nigeria, Cameroon and Ghana.',
    photo: { src: terrenceEpieBeteck, focus: '50% 20%' },
  },
  {
    name: 'Ms. Philomena Orji',
    position: 'Program Director, Transforming Lives Through Nutrition, Helen Keller Intl',
    bio: [
      'Public health leader at Helen Keller Intl, leading nutrition programming across multiple countries in Africa and global initiatives.',
    ],
    note: 'Previously Helen Keller Intl’s Country Director in Nigeria, supporting 14 million children and family members annually.',
  },
  {
    name: 'Ms. Chioma Nwuba',
    position: 'Global health and supply chain management consultant',
    bio: [
      'Global health and supply chain management consultant working on health systems strengthening, procurement and programme coordination across Sub-Saharan Africa and Southeast Asia.',
    ],
    note: 'Has served on GAVI’s Independent Review Committee, evaluating funding applications for GAVI-eligible countries.',
    photo: { src: chiomaNwuba, focus: '50% 20%' },
  },
  {
    name: 'Mr. Ugochukwu Ifesi',
    position: 'Director of Licensing, Insurance Council of British Columbia, Canada',
    bio: [
      'Regulatory leader in Vancouver, Canada, with several years of experience in programme, project, relationship, risk and complaints management.',
    ],
    note: 'Previously Director, Policy and Practice (Privacy Officer), Alberta College of Medical Diagnostic and Therapeutic Technologists.',
    photo: { src: ugochukwuIfesi, focus: '50% 30%' },
  },
  {
    name: 'Mr. Andy Eyo',
    position: 'Chief Executive Officer, ECEWS',
    bio: [
      'Over 20 years of experience leading and managing high-impact projects in health, education and economic empowerment.',
    ],
    note: 'Holds an MBA in leadership from the University of Liverpool and is an experienced grants management specialist.',
    // Cropped to a head-and-shoulders portrait (owner, 10 Dec 2026): the original had a lot of space above his head.
    photo: { src: andyEyo, focus: '50% 25%' },
  },
  {
    name: 'Dr. Nwokedi Austin Ndulue',
    credentials: 'MBBS, DipRH, MSc Public Health',
    position: 'Founding Partner, Ayana Urban Health Initiative',
    bio: [
      'Senior international development and public health leader with over 20 years of experience managing complex donor-funded programmes across Africa.',
    ],
    note: 'Has led multi-million-dollar initiatives funded by PEPFAR-USAID, CDC, the European Union and other international partners.',
    photo: sharedPhotos['Dr. Nwokedi Austin Ndulue'],
  },
];

/** The page's sections, in order. Add a section here and it appears on the page. */
export const peopleSections: PeopleSection[] = [
  {
    id: 'team',
    title: 'Our team',
    members: consultants,
  },
  {
    id: 'board',
    title: 'Board of Trustees',
    intro: team.governance.text,
    members: trustees,
  },
];

/** "PO" for Ms. Philomena Orji: the initials shown when there's no photo (titles skipped). */
export function initials(name: string): string {
  const parts = name.split(' ').filter((part) => !/^(Dr|Mr|Ms|Mrs|Prof)\.?$/.test(part));
  return [parts[0], parts.at(-1)]
    .filter(Boolean)
    .map((part) => part![0])
    .join('');
}
