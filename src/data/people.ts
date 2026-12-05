// The Our people page (/people/): the whole Ayana team, in sections.
//
// TO ADD A PERSON: add an entry to the right section's `members` below (photo optional).
// TO ADD A SECTION (for example "Advisers" or "Staff"): add an object to `peopleSections` with an
// `id` (used in the page address, e.g. /people/#advisers), a `title`, an optional `intro` and its
// `members`. The page, the jump links at the top and the order all follow this list.
//
// Board source: Ayana's "Board of Trustees List" document, December 2026. Bios are Ayana's own
// words. The only edits: titles in the site's style ("Dr", "Ms", "Mr", no full stop), spacing and
// stray dashes after names, and Andy Eyo's opening fragment made into a sentence. These are listed
// for Ayana's approval in the work log. Trustees are in the document's order (no board roles such
// as Chair were given). Which photo belongs to which trustee still needs Ayana's confirmation for
// Ifesi, Eyo and Ndulue (their photos came after their bios in the document; the others before).
import type { ImageMetadata } from 'astro';
import olawaleSalami from '../assets/board/olawale-salami.jpg';
import terrenceEpieBeteck from '../assets/board/terrence-epie-beteck.png';
import chiomaNwuba from '../assets/board/chioma-nwuba.png';
import ugochukwuIfesi from '../assets/board/ugochukwu-ifesi.jpg';
import andyEyo from '../assets/board/andy-eyo.png';
import nwokediAustinNdulue from '../assets/board/nwokedi-austin-ndulue.png';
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
  title: 'Our people | Ayana Urban Health Initiative',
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

// The consultants come from the homepage data (home.ts), so both places always match.
// Portraits for people who appear in more than one section (same person, same photo).
// Dr Ndulue is both Founding Partner and a trustee (confirmed by the owner, 5 Dec 2026).
const sharedPhotos: Record<string, Person['photo']> = {
  'Dr Nwokedi Austin Ndulue': { src: nwokediAustinNdulue, focus: '50% 25%' },
};

// Square crops of tall portraits: "top" keeps the head and shoulders in frame.
const focusPosition = { top: '50% 15%', center: '50% 50%', bottom: '50% 85%' };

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
    name: 'Dr Olawale Salami',
    position: 'Head of Clinical Trials, University of Global Health Equity, Kigali, Rwanda',
    bio: [
      'Dr Olawale Salami is a physician, clinical researcher, and drug development specialist serving as Head of Clinical Trials at the University of Global Health Equity in Kigali, Rwanda. He has over 15 years of experience leading Phase I–IV clinical trials across infectious diseases, oncology, and respiratory medicine. He has held previous leadership roles as senior clinical trial and medical roles at SGS (Health Sciences/Pharma), ExeVir Bio, FIND Diagnostics, and DNDi.',
    ],
    photo: { src: olawaleSalami, focus: '50% 30%' },
  },
  {
    name: 'Dr Terrence Epie Beteck',
    credentials: 'MD, MSc, MBA',
    position: 'Co-Founder and CEO, Ensuram',
    bio: [
      'Dr Terrence Epie Beteck (MD, MSc, MBA) is a medical doctor, global health strategist, and the Co-Founder and CEO of Ensuram, a digital healthcare payment and marketplace platform operating across Nigeria and Africa. He is a medical doctor holding an MSc and an MBA, and is a graduate of the University of Oxford. He brings over a decade of experience in global health, value-based care, and universal health insurance. As CEO, he leads the strategic design and global operations of Ensuram, which focuses on expanding access to affordable healthcare across African countries including Nigeria, Cameroon, and Ghana.',
    ],
    photo: { src: terrenceEpieBeteck, focus: '50% 20%' },
  },
  {
    name: 'Ms Philomena Orji',
    position: 'Program Director, Transforming Lives Through Nutrition, Helen Keller Intl',
    bio: [
      "Ms Philomena Orji is a public health leader at Helen Keller Intl, currently serving as Program Director for Transforming Lives Through Nutrition after previously leading the organization's Nigeria operations as Country Director. As Program Director, Transforming Lives Through Nutrition (2024–Present) she leads nutrition programming across multiple countries in Africa and global initiatives, such as scaling up micronutrient supplements. Philomena previously served as Helen Keller's country director in Nigeria, supporting 14 million children and family members annually.",
    ],
  },
  {
    name: 'Ms Chioma Nwuba',
    position: 'Global health and supply chain management consultant',
    bio: [
      "Ms Chioma Nwuba is a global health and supply chain management consultant based in Nigeria. She works on health systems strengthening, procurement, and program coordination across Sub-Saharan Africa and Southeast Asia. She provides technical assistance, project management, and procurement and supply chain expertise across donor-funded health initiatives (including programs linked to USAID, The Global Fund, the Gates Foundation, the World Bank, and FCDO). She has served on GAVI's Independent Review Committee, evaluating funding applications for GAVI-eligible countries.",
    ],
    photo: { src: chiomaNwuba, focus: '50% 20%' },
  },
  {
    name: 'Mr Ugochukwu Ifesi',
    position: 'Director of Licensing, Insurance Council of British Columbia',
    bio: [
      'Mr Ugochukwu Ifesi is a regulatory leader in Vancouver, British Columbia, Canada, serving as Director of Licensing at the Insurance Council of British Columbia. He was the previous Director, Policy and Practice (Privacy Officer) Alberta College of Medical Diagnostic and Therapeutic Technologists. A highly motivated and result oriented leader with superior communication (verbal and written), and presentation skills. Several years of working experience in areas of Program Management, Project Management, Relationship Management, Policy Framework and Implementation, Planning and Operational Development, Risk Management, and Complaints Management.',
    ],
    photo: { src: ugochukwuIfesi, focus: '50% 30%' },
  },
  {
    name: 'Mr Andy Eyo',
    position: 'Chief Executive Officer, ECEWS',
    bio: [
      'Mr Andy Eyo is the Chief Executive Officer of ECEWS, with over 20 years of experience in leadership and management of various high impact projects covering Health, education and Economic empowerment. He is a graduate of Chemistry from the University of Calabar- South-South Nigeria and holds an MBA in leadership from the University of Liverpool-UK. He holds two Postgraduate Diplomas in Environmental management and Education from the University of Uyo. He received an honorary doctorate degree of Doctor of Business Administration from LBBS-UK in partnership with Northeastern University Boston, MA. He is an experienced human resource Manager and grants management specialist with Certificate in Grant Management from North Pole institute, USA and Lagos Business School.',
    ],
    photo: { src: andyEyo, focus: '50% 38%' },
  },
  {
    name: 'Dr Nwokedi Austin Ndulue',
    credentials: 'MBBS, DipRH, MSc Public Health',
    position: 'Founding Partner, Ayana Urban Health Initiative',
    bio: [
      'Dr Nwokedi Austin Ndulue (MBBS, DipRH, MSc Public Health) is a senior international development and public health leader with over 20 years of experience managing complex donor-funded programmes across Africa. His expertise spans health systems strengthening, RMNCH, HIV/AIDS, climate change, monitoring, evaluation and learning, governance, strategic partnerships and organizational performance. He has led multi-million-dollar initiatives funded by PEPFAR-USAID, CDC, European Union and other international partners, working closely with governments, donors, civil society and private sector stakeholders. Dr Ndulue is recognized for driving programme excellence, strengthening systems, leading organizational change and delivering sustainable results in complex and resource-constrained environments.',
    ],
    photo: sharedPhotos['Dr Nwokedi Austin Ndulue'],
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

/** "PO" for Ms Philomena Orji: the initials shown when there's no photo (titles skipped). */
export function initials(name: string): string {
  const parts = name.split(' ').filter((part) => !/^(Dr|Mr|Ms|Mrs|Prof)$/.test(part));
  return [parts[0], parts.at(-1)]
    .filter(Boolean)
    .map((part) => part![0])
    .join('');
}
