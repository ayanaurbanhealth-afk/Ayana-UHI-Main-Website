// All copy for the home page, in page order. Edit text here, not in the components.
// Rule: every claim must be something Ayana can back up. No adjectives doing a fact's job.
import ayanaAerial from '../assets/photos/ayana-aerial-rooftops.jpg';
import ayanaTeamOffice from '../assets/photos/ayana-team-office.jpg';
import communityHivTesting from '../assets/photos/community-hiv-testing.jpg';
import dinoNsima from '../assets/team/dino-nsima.jpg';
import favourAdams from '../assets/team/favour-onyeche-adams.jpg';
import farukSuleiman from '../assets/team/faruk-suleiman.jpg';
import kenechukwuDibor from '../assets/team/kenechukwu-michael-dibor.jpg';
import { mockup } from './photo-mockups';
import { ourWorkLink, site } from './site';
import type {
  EmphasizedText,
  Engagement,
  Figure,
  Link,
  Partner,
  PhotoSlot,
  SectionIntro,
  TeamMember,
  TitledSummary,
} from './types';

const teamSize = { coreStaff: '5', seniorConsultants: '10+', networkExperts: '25+' };

/** The featured engagement on Our work, also linked from its service on What we do. */
const locateHiv = { id: 'ecews-locate-hiv', organisation: 'ECEWS LOCATE HIV Project' };

export const hero = {
  // Owner direction, 4 December 2026: one plain headline, one short sentence, one solid action and
  // one secondary link, so a first-time visitor sees what Ayana does and where to go next.
  headline: {
    before: 'We help',
    emphasis: 'design, implement and evaluate',
    after: 'public health programmes across Africa.',
  } satisfies EmphasizedText,
  intro: `${site.short} is a Nigeria-based public health nonprofit partnering with governments, donors and local organisations to advance healthier communities.`,
  primaryAction: { href: '/contact/', label: 'Partner with us' } satisfies Link,
  secondaryAction: { href: '#work', label: 'Explore our work' } satisfies Link,
  // Photo slots: add `photo: { src, alt, caption, credit }` to show a real photo. See DESIGN.md.
  figure: {
    brief: 'An aerial view of a neighbourhood.',
    ratio: 'landscape',
    photo: mockup.hero,
  } satisfies PhotoSlot,
};

export const figures = {
  caption: 'The team in figures',
  items: [
    { value: '20+', label: 'years leading donor-funded health programmes' },
    { value: teamSize.coreStaff, label: 'core staff' },
    { value: teamSize.seniorConsultants, label: 'senior consultants' },
    { value: teamSize.networkExperts, label: 'specialists in our wider network' },
  ] satisfies Figure[],
};

export const about = {
  intro: {
    label: 'About us',
    title: 'Public health specialists, based in Nigeria and working across Africa.',
  } satisfies SectionIntro,
  paragraphs: [
    // Ayana's own introduction, word for word (Stories of Change document, 4 Dec 2026).
    'At Ayana, we are building healthy communities and tackling health inequities in rural and urban settings in Africa. Through a dedicated team of global health experts, Ayana works to develop an adaptive mindset that fosters innovative solutions to global health issues and environmental challenges.',
    `${site.name} (${site.short}) is a non-profit consulting organisation. We partner with governments, donors and civil-society organisations to design, deliver and measure health programmes that create lasting impact in urban and rural communities.`,
    'Our core team is lean and agile. For each engagement, we bring together senior consultants and a trusted network of researchers, programme managers and development practitioners.',
  ],
  // Mission and vision are kept word for word from the organisational profile.
  mission: {
    title: 'Mission',
    text: 'To advance public health through collaborative partnerships, interdisciplinary research, innovation and technical assistance that strengthen health systems and improve community wellbeing.',
  },
  vision: {
    title: 'Vision',
    text: 'A future where inclusive, resilient and sustainable health systems enable communities across Africa to thrive.',
  },
  figure: {
    brief: 'The photo Ayana chose to go with its introduction: a town seen from above.',
    ratio: 'landscape',
    // Supplied by Ayana with its introduction text (4 Dec 2026). Shown without a caption at the
    // owner's request. Ask Ayana for the place, date and photographer to fill in the caption.
    photo: {
      src: ayanaAerial,
      alt: 'A densely built town seen from above: rusted tin roofs, mud-brick walls and red earth between the houses.',
      caption: 'Supplied by Ayana Urban Health Initiative.',
      credit: 'Ayana Urban Health Initiative',
      hideCaption: true,
    },
  } satisfies PhotoSlot,
  textOnly: false,
  /** The homepage About is a summary; the full story is on the About page. */
  moreLink: { href: '/about/', label: 'More about us' } satisfies Link,
};

export const practice = {
  intro: {
    label: 'What we do',
    title: 'Four fields of practice, five ways we help.',
  } satisfies SectionIntro,
  // Owner's choice (10 Dec 2026): shown whole (3:2) and large, on the right half of the homepage
  // What we do section. Ask Ayana for the place and date.
  figure: {
    brief: 'The photo the owner chose for the homepage What we do section: the team at work in an office.',
    ratio: 'landscape',
    photo: {
      src: ayanaTeamOffice,
      alt: 'Team members working at laptops around shared desks covered in files and registers, in an office with charts on the wall.',
      caption: 'Supplied by Ayana Urban Health Initiative.',
      credit: 'Ayana Urban Health Initiative',
      hideCaption: true,
    },
  } satisfies PhotoSlot,
  fieldsTitle: 'Fields of practice',
  fields: [
    {
      title: 'Health systems strengthening',
      summary: 'Assessments, governance and system design that help health institutions deliver at scale.',
    },
    {
      title: 'Reproductive, maternal, newborn, child and adolescent health',
      summary: 'RMNCAH programmes that reach families where they are.',
    },
    {
      title: 'Community health systems',
      summary: 'Community structures, health workers and referral pathways that link people to care.',
    },
    {
      title: 'Primary health care',
      summary: 'The frontline of care, and the foundation of a fair, resilient health system.',
    },
  ] satisfies TitledSummary[],
  servicesTitle: 'How we help',
  previewSummary: 'We help organisations plan, deliver and improve health programmes.',
  servicesLinkLabel: 'Explore all services',
  /** Optional words shown before each service's example link. Use Ayana's exact words; leave undefined until supplied. */
  exampleLeadIn: 'Works' as string | undefined,
  howWeWorkTitle: 'How we work',
  servicesSummary: `Each engagement is staffed from ${teamSize.coreStaff} core staff, ${teamSize.seniorConsultants} senior consultants and a network of ${teamSize.networkExperts} specialists.`,
  services: [
    {
      id: 'strategy-and-programme-management',
      example: {
        label: locateHiv.organisation,
        href: `${ourWorkLink.href}#${locateHiv.id}`,
      },
      title: 'Proposals, strategy and programme management',
      summary: 'Funding proposals, strategic plans, workplans and hands-on management of complex programmes.',
    },
    {
      id: 'monitoring-evaluation-and-research',
      title: 'Monitoring, evaluation and research',
      summary:
        'Evaluations, operational research and the learning systems that turn findings into decisions.',
    },
    {
      id: 'organisational-development',
      example: {
        label: 'Strengthening Strategic Communications at ECEWS',
        href: '/news/ecews-strategic-communications/',
      },
      title: 'Capacity strengthening and organisational development',
      summary:
        'Leadership, governance and internal systems that make organisations effective and accountable.',
    },
    {
      id: 'stakeholder-engagement-and-partnerships',
      example: {
        label: 'A New Partnership for Children and Communities in Cameroon',
        href: '/news/nm-house-partnership-cameroon/',
      },
      title: 'Stakeholder engagement and partnerships',
      summary: 'Working relationships across government, donors, civil society and the private sector.',
    },
    {
      id: 'digital-solutions',
      title: 'Digital solutions',
      summary: 'Practical digital tools that improve data use, coordination and service delivery.',
    },
  ] as (TitledSummary & { id: string; example?: Link })[],
};

export const record = {
  intro: {
    label: 'Our work',
    title: 'Selected engagements.',
    /** Optional introduction under the page title. Use Ayana's exact words; leave undefined until supplied. */
    summary:
      'Selected assignments delivered for partner organisations, from proposal development to organisational strengthening.' as
        string | undefined,
  } satisfies SectionIntro & { summary?: string },
  featured: {
    label: 'Featured',
    id: locateHiv.id,
    organisation: locateHiv.organisation,
    service: 'Proposal development',
    summary: 'Ayana provided technical leadership on the LOCATE HIV proposal development.',
    facts: [
      { term: 'Service', detail: 'Proposal development' },
      { term: 'Country', detail: 'Nigeria' },
      { term: 'Funder', detail: 'CDC/PEPFAR' },
      { term: 'Award', detail: 'Five years' },
    ],
    // Only a photo from the LOCATE HIV work itself. Never show patients' faces.
    figure: {
      brief: 'A photo from the LOCATE HIV work itself: the team, a workshop or a site. No patients’ faces.',
      ratio: 'landscape',
    } satisfies PhotoSlot,
  },
  tableCaption: 'Other engagements',
  workLinkLabel: 'View all engagements',
  // Owner's choice (10 Dec 2026, replacing the ambulance photo): shown whole (3:2) and large on the
  // left half of the homepage Selected engagements section. Ask Ayana for the place, date and consent.
  bandFigure: {
    brief:
      'The photo the owner chose for the homepage Selected engagements band: a health worker carrying out a finger-prick HIV test in a clinic.',
    ratio: 'landscape',
    photo: {
      src: communityHivTesting,
      alt: 'A health worker in gloves takes a finger-prick blood sample from a woman at a clinic, beside an HIV testing poster.',
      caption: 'Supplied by Ayana Urban Health Initiative.',
      credit: 'Ayana Urban Health Initiative',
      hideCaption: true,
    },
  } satisfies PhotoSlot,
  jumpLabel: 'Jump to an engagement',
  /** Optional words shown before each story link. Use Ayana's exact words; leave undefined until supplied. */
  storyLeadIn: undefined as string | undefined,
  items: [
    {
      id: 'ecews',
      organisation: 'ECEWS',
      place: 'Uyo, Nigeria',
      story: {
        label: 'Strengthening Strategic Communications at ECEWS',
        href: '/news/ecews-strategic-communications/',
      },
      service: 'Strategic communications support',
      description:
        'Ayana UHI delivered strategic communications technical services that strengthened ECEWS’ brand visibility, institutional profile and external positioning among partners and stakeholders.',
    },
    {
      id: 'nm-house',
      organisation: 'NM House',
      place: 'Yaoundé, Cameroon',
      story: {
        label: 'A New Partnership for Children and Communities in Cameroon',
        href: '/news/nm-house-partnership-cameroon/',
      },
      service: 'Organisational capacity strengthening',
      description:
        'Ayana UHI provided organisational capacity strengthening support focused on leadership and governance systems. The engagement contributed to improved organisational effectiveness and strengthened internal capacity.',
    },
    {
      id: 'childplus-africa',
      organisation: 'ChildPlus Africa',
      place: 'Port Harcourt City, Nigeria',
      service: 'Organisational development and strategic communications',
      description:
        'Ayana UHI supported organisational capacity strengthening, leadership and governance improvement, and strategic communications services that enhanced ChildPlus Africa’s visibility, institutional profile and partner-facing communications.',
    },
    {
      // Added 13 Dec 2026, write-up and location word for word as sent by the client. Name spelled
      // "Entre-Nous Connect" as everywhere else on the site (owner's choice, 15 Dec 2026).
      id: 'entre-nous-connect',
      organisation: 'Entre-Nous Connect',
      place: 'Yaoundé, Cameroon',
      story: {
        label: 'Amplifying Local Voices: Ayana UHI Partners with Entre-Nous Connect in Cameroon.',
        href: '/news/amplifying-local-voices/',
      },
      service: 'Executive Mentorship and Strategic Communications',
      description:
        'Ayana UHI supported the Executive Director through leadership mentorship and tailored strategic communications services, enhancing Entre-Nous Connect’s visibility, institutional positioning and partner engagement.',
    },
    {
      // Added 13 Dec 2026, write-up and location word for word as sent by the client. Name as in
      // the CLAP logo and the partner strip ("Project"; the write-up said "Program"), owner's choice.
      id: 'clap',
      organisation: 'Community Life Advancement Project (CLAP)',
      place: 'Abuja, Nigeria',
      service: 'Proposal Development and Strategic Communications',
      description:
        'Ayana UHI provided technical support for a competitive multi-year USAID funded HIV project proposal and trained CLAP’s team in strategic communications, strengthening institutional capacity and partner-facing communications.',
    },
  ] satisfies (Engagement & { id: string; story?: Link })[],
};

export const partners = {
  title: 'Organisations we have worked with',
  items: [
    { name: 'ECEWS', logo: 'images/partners/ecews.png' },
    // Logo from the client, 13 Dec 2026: the EN Connect mark, cropped from the photo they sent.
    { name: 'Entre-Nous Connect', logo: 'images/partners/entre-nous-connect.png' },
    { name: 'NM House', logo: 'images/partners/nm-house.png' },
    // Logo from the client, 13 Dec 2026: the round CLAP emblem, cropped from the logo they sent.
    { name: 'Community Life Advancement Project (CLAP)', logo: 'images/partners/clap.png' },
    { name: 'ChildPlus Africa', logo: 'images/partners/childplus-africa.png' },
  ] satisfies Partner[],
};

/** Every member gets the same portrait slot. Portraits show for everyone or no one (Team.astro). */
const portrait: PhotoSlot = {
  brief: 'Head-and-shoulders portrait, plain background, natural light. Same framing for everyone.',
  ratio: 'portrait',
};

export const team = {
  intro: {
    label: 'Our people',
    title: 'The people who lead the work.',
  } satisfies SectionIntro,
  members: [
    {
      name: 'Dr. Nwokedi Austin Ndulue',
      role: 'Founding Partner',
      credentials: 'MBBS, MSc Public Health',
      bio: 'International development and public health leader with more than 20 years managing complex donor-funded programmes across Africa.',
      note: 'Has led multi-million-dollar initiatives funded by USAID, CDC and PEPFAR.',
      portrait,
    },
    {
      // Added 5 Dec 2026. Part of the management team. Bio and note summarised from his own profile.
      name: 'Mr. Dino Nsima',
      role: 'Strategic Information and Business Insight Consultant',
      bio: 'Monitoring, evaluation, research and learning professional with over a decade of experience across public health, humanitarian response, education and governance.',
      note: 'Applies digital technology and AI-powered automation to data collection, analysis, reporting and visualisation.',
      portrait: {
        ...portrait,
        photo: {
          src: dinoNsima,
          alt: 'Portrait of Mr. Dino Nsima.',
          caption: 'Portrait supplied by Ayana Urban Health Initiative.',
          credit: 'Ayana Urban Health Initiative',
          hideCaption: true,
          focus: 'top',
        },
      },
    },
    {
      name: 'Dr. Kenechukwu Michael Dibor',
      role: 'Programme Consultant',
      credentials: 'MD, MSc Health Economics',
      bio: 'Medical doctor and health economist with more than 20 years managing programmes and partnerships with government, donors, civil society and the private sector.',
      note: 'Trained as both a medical doctor and a health economist.',
      portrait: {
        ...portrait,
        // Photo supplied by the owner, 7 Dec 2026.
        photo: {
          src: kenechukwuDibor,
          alt: 'Portrait of Dr. Kenechukwu Michael Dibor.',
          caption: 'Portrait supplied by Ayana Urban Health Initiative.',
          credit: 'Ayana Urban Health Initiative',
          hideCaption: true,
          focus: 'top',
        },
      },
    },
    {
      name: 'Mr. Faruk Suleiman',
      role: 'Finance and Grants Management Consultant',
      credentials: 'MBA',
      bio: 'Finance, grants and procurement specialist with more than 21 years of experience.',
      note: 'Spent over a decade as an Acquisition and Assistance Specialist with the USAID Nigeria Mission.',
      portrait: {
        ...portrait,
        photo: {
          src: farukSuleiman,
          alt: 'Portrait of Mr. Faruk Suleiman.',
          caption: 'Portrait supplied by Ayana Urban Health Initiative.',
          credit: 'Ayana Urban Health Initiative',
          hideCaption: true,
          focus: 'top',
        },
      },
    },
    {
      // Added 7 Dec 2026. Bio and note word for word as supplied by the owner (second version, same day).
      name: 'Ms. Favour Onyeche Adams',
      role: 'Gender Equality and Social Inclusion (GESI) Consultant',
      credentials: 'MBA, DPro',
      bio: 'Gender equality, GBV prevention and response, safeguarding, SRHR and health systems strengthening Specialist.',
      note: 'Brings over 15 years experience working with governments, donors and civil society to strengthen inclusive, evidence-informed health programmes.',
      portrait: {
        ...portrait,
        // Photo supplied by the owner, 10 Dec 2026.
        photo: {
          src: favourAdams,
          alt: 'Portrait of Ms. Favour Onyeche Adams.',
          caption: 'Portrait supplied by Ayana Urban Health Initiative.',
          credit: 'Ayana Urban Health Initiative',
          hideCaption: true,
          focus: 'top',
        },
      },
    },
  ] satisfies TeamMember[],
  governance: {
    title: 'Governance',
    text: `${site.short} is governed by a Board of Trustees of senior leaders from global health, research, development and healthcare institutions. The board provides strategic oversight, accountability and technical guidance.`,
  },
};

export const contact = {
  intro: {
    label: 'Contact',
    title: 'Tell us what you’re working on.',
  } satisfies SectionIntro,
  text: 'Have a health or development challenge you’re working to solve? Whether it’s strategy, proposal writing, evaluation, capacity strengthening, partnerships or digital health, tell us what you’re working on and we’ll bring the right expertise to help move it forward.',
  formAction: { href: '/contact/', label: 'Use the enquiry form' } satisfies Link,
  channels: { email: 'Email', phone: 'Phone' },
};
