// All copy for the About page (/about/), in page order. Edit text here, not in the page.
// Rule: no new copy for Ayana. Each block names its source. Where the homepage already holds the
// same text, it is taken from home.ts so both places always match.
import { site } from './site';
import type { IconName } from '../components/ui/icons';
import { about, figures, team } from './home';
import { pageTitle } from '../lib/page-title';

export const aboutPage = {
  title: pageTitle('About', site.name),
  // Organisational profile, p.1 ("About us"), first sentence.
  description:
    'Ayana Urban Health Initiative (Ayana UHI) is a Nigerian non-profit consulting organisation headquartered in Abuja, Nigeria.',
  label: 'About us',
  heading: 'About Ayana',
  // Ayana's own introduction, already on the homepage.
  intro: about.paragraphs[0],
  figure: about.figure,
};

/** Each section: a plain name in the left margin, its content on the right. */
export const aboutSections = {
  whoWeAre: {
    id: 'who-we-are',
    title: 'Who we are',
    // Organisational profile, p.1 ("About us"), word for word.
    paragraphs: [
      'Ayana Urban Health Initiative (Ayana UHI) is a Nigerian non-profit consulting organisation headquartered in Abuja, Nigeria. Ayana UHI works to improve health outcomes and address health inequities through technical assistance, health systems strengthening, programme management, advancing research and learning, and building strategic partnerships across Africa.',
      'Ayana UHI is dedicated to building healthy communities and strengthening healthcare systems in both urban and rural settings. The organisation brings together experienced public health professionals, researchers, programme managers and development practitioners to design and implement innovative, evidence-based solutions to complex health challenges.',
    ],
  },
  missionVision: {
    id: 'mission-and-vision',
    title: 'Mission and vision',
    // Word for word from the profile (kept in home.ts). Each has an icon (owner request, 7 Dec 2026).
    statements: [
      { ...about.mission, icon: 'target' },
      { ...about.vision, icon: 'eye' },
    ] satisfies { title: string; text: string; icon: IconName }[],
  },
  values: {
    id: 'values',
    title: 'Our values',
    // Ayana's "Value Proposition" document ("Our Values"), 7 Dec 2026, word for word.
    items: [
      {
        title: 'Equity',
        icon: 'scale',
        text: 'We put people and communities at the heart of our work, advancing fair access to better health and wellbeing.',
      },
      {
        title: 'Partnership',
        icon: 'link',
        text: 'We work with, not for, organisations and communities, building trusted relationships that strengthen local leadership and sustainable change.',
      },
      {
        title: 'Innovation',
        icon: 'bulb',
        text: 'We turn evidence, learning and local insight into practical solutions for complex public health challenges.',
      },
      {
        title: 'Excellence',
        icon: 'star',
        text: 'We bring technical rigour, integrity and accountability to our work, with a commitment to results that make a lasting difference.',
      },
    ] satisfies { title: string; icon: IconName; text: string }[],
  },
  howWeWork: {
    id: 'how-we-work',
    title: 'How we work',
    // Organisational profile, p.2 ("Experience and Capability"), word for word.
    paragraphs: [
      'Ayana UHI supports governments, donors, civil society organisations and communities with programme design, implementation support, evaluations, health systems assessments, operational research, policy engagement, capacity strengthening and knowledge management. The organisation combines contextual understanding with technical depth, practical delivery experience and strong stakeholder relationships.',
    ],
    // Team size (profile p.2), as shown on the homepage. The homepage's first figure (20+ years)
    // describes individual experience, so it is left out here.
    figures: figures.items.slice(1),
  },
  whyAyana: {
    id: 'why-ayana',
    title: 'Why partner with us',
    // Ayana's "Value Proposition" document, 7 Dec 2026, word for word. (Replaces the older profile
    // p.4 wording, which also named the Gates Foundation.)
    paragraphs: [
      'Ayana UHI offers a strong African-led platform for designing, strengthening and scaling practical public health solutions. Ayana combines deep contextual knowledge, technical excellence, trusted stakeholder relationships and a commitment to evidence-informed decision-making.',
      'Ayana UHI is well positioned to support high-impact initiatives funded by leading global health donors, particularly in primary health care, health equity, community systems, implementation support, learning and health systems strengthening.',
    ],
  },
  governance: {
    id: 'governance',
    title: 'Governance',
    // Already on the homepage and the people page (from profile p.4).
    text: team.governance.text,
    trusteesTitle: 'Board of Trustees',
    // Heading from the organisational profile, p.4 ("Our Core Team"). Added 7 Dec 2026 at the
    // owner's request; the people come from the people page data.
    coreTeamTitle: 'Our core team',
  },
  partners: {
    id: 'partners',
    title: 'Partners',
    // Organisational profile, p.2 ("Partnerships and Networks"), word for word.
    text: 'Ayana UHI collaborates with a diverse network of national and international partners, including ECEWS, ChildPlus Africa, NM House, Entre-Nous Connect, Community Life Advancement Project (CLAP), and other public health and development organizations.',
  },
};
