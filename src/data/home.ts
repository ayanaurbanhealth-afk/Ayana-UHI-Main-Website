// All copy for the home page, in page order. Edit text here, not in the components.
import { site } from './site';
import type {
  EmphasizedText,
  ExperienceItem,
  Link,
  Partner,
  SectionIntro,
  Stat,
  TeamMember,
  TitledSummary,
} from './types';

const teamSize = { coreStaff: '5', seniorConsultants: '10+', networkExperts: '25+' };

export const hero = {
  badge: 'African-led public health consulting',
  headline: {
    before: 'Simple, innovative solutions to Africa’s',
    emphasis: 'complex',
    after: 'health challenges.',
  } satisfies EmphasizedText,
  intro:
    'We help governments, donors and civil society strengthen health systems, design and deliver programmes, and turn evidence into results, in urban and rural communities across Africa.',
  primaryAction: { href: '#contact', label: 'Work with us' } satisfies Link,
  secondaryAction: { href: '#work', label: 'Our expertise' } satisfies Link,
  featured: {
    label: 'Featured engagement',
    text: {
      before: 'Technical leadership on the',
      emphasis: 'LOCATE HIV',
      after: 'proposal, funded for five years by CDC/PEPFAR.',
    } satisfies EmphasizedText,
  },
  locationBadge: { title: `Headquartered in ${site.address.city}`, subtitle: 'Working across Africa' },
};

export const stats: Stat[] = [
  { value: '20+', label: 'Years of leadership experience in donor-funded health programmes' },
  { value: teamSize.coreStaff, label: 'Core staff' },
  { value: teamSize.seniorConsultants, label: 'Senior consultants' },
  { value: teamSize.networkExperts, label: 'Experts in our network' },
];

export const about = {
  intro: {
    eyebrow: 'About us',
    title: 'Building healthy communities and stronger health systems.',
  } satisfies SectionIntro,
  paragraphs: [
    'Ayana Urban Health Initiative (Ayana UHI) is a Nigerian non-profit consulting organisation headquartered in Abuja. We work to improve health outcomes and address health inequities through technical assistance, health systems strengthening, programme management, research and learning, and strategic partnerships across Africa.',
    'We bring together experienced public health professionals, researchers, programme managers and development practitioners to design and implement innovative, evidence-based solutions in both urban and rural settings.',
  ],
  mission: {
    title: 'Our mission',
    text: 'To advance public health through collaborative partnerships, interdisciplinary research, innovation and technical assistance that strengthen health systems and improve community wellbeing.',
  },
  vision: {
    title: 'Our vision',
    text: 'A future where inclusive, resilient and sustainable health systems enable communities across Africa to thrive.',
  },
};

export const work = {
  intro: {
    eyebrow: 'What we do',
    title: 'Public health expertise, from strategy to the frontline.',
  } satisfies SectionIntro,
  focusAreas: [
    {
      title: 'Health Systems Strengthening',
      summary:
        'Assessments, governance and system design that help health institutions deliver reliably at scale.',
    },
    {
      title: 'RMNCAH',
      summary:
        'Reproductive, maternal, newborn, child and adolescent health programmes that reach families where they are.',
    },
    {
      title: 'Community Health Systems',
      summary:
        'Linking communities to care through strong community structures, workers and referral pathways.',
    },
    {
      title: 'Primary Health Care',
      summary:
        'Strengthening the frontline of care, the foundation of equitable and resilient health systems.',
    },
  ] satisfies TitledSummary[],
  servicesTitle: 'Technical services',
  servicesSummary: `A multidisciplinary team of ${teamSize.coreStaff} core staff, ${teamSize.seniorConsultants} senior consultants and a network of ${teamSize.networkExperts} experts.`,
  services: [
    {
      title: 'Capacity Strengthening & Organisational Development',
      summary:
        'Leadership, governance and internal systems that make organisations effective and accountable.',
    },
    {
      title: 'Strategic Planning & Programme Management',
      summary: 'From design to delivery: plans, workplans and management support for complex programmes.',
    },
    {
      title: 'Stakeholder Engagement & Partnerships',
      summary:
        'Building trusted relationships across government, donors, civil society and the private sector.',
    },
    {
      title: 'Digital Solutions',
      summary: 'Practical digital tools that improve data use, coordination and service delivery.',
    },
    {
      title: 'Monitoring, Evaluation & Research',
      summary: 'Evaluations, operational research and learning systems that turn evidence into decisions.',
    },
  ] satisfies TitledSummary[],
};

export const experience = {
  intro: {
    eyebrow: 'Select experience',
    title: 'Trusted by partners across the continent.',
  } satisfies SectionIntro,
  summary:
    'Proposal development, strategic communications, organisational capacity strengthening and governance systems.',
  items: [
    {
      tag: 'Proposal Development',
      title: 'LOCATE HIV Project',
      place: 'Nigeria',
      summary:
        'Technical leadership for the LOCATE HIV project proposal, funded by CDC/PEPFAR for a five-year implementation period.',
      highlight: true,
    },
    {
      tag: 'Strategic Communications',
      title: 'ECEWS',
      place: 'Nigeria',
      summary:
        'Strategic communications services that strengthened brand visibility, institutional profile and positioning among partners.',
    },
    {
      tag: 'Capacity Strengthening',
      title: 'NM House',
      place: 'Yaoundé, Cameroon',
      summary:
        'Leadership and governance systems support that improved organisational effectiveness and internal capacity.',
    },
    {
      tag: 'Organisational Development',
      title: 'ChildPlus Africa',
      place: 'Nigeria',
      summary:
        'Governance improvement and strategic communications that enhanced visibility and partner-facing communications.',
    },
  ] satisfies ExperienceItem[],
};

export const partners = {
  title: 'Partners and networks',
  items: [
    { name: 'ECEWS', logo: 'images/partners/ecews.png' },
    { name: 'NM House', logo: 'images/partners/nm-house.png' },
    { name: 'ChildPlus Africa', logo: 'images/partners/childplus-africa.png' },
    { name: 'Entre-Nous Connect' },
    { name: 'Community Life Advancement Project (CLAP)' },
  ] satisfies Partner[],
};

export const team = {
  intro: {
    eyebrow: 'Our core team',
    title: 'Decades of experience leading donor-funded health programmes.',
  } satisfies SectionIntro,
  members: [
    {
      name: 'Dr Nwokedi Austin Ndulue',
      role: 'Principal Consultant',
      credentials: 'MBBS, MSc Public Health',
      bio: 'Senior international development and public health leader with over 20 years managing complex donor-funded programmes across Africa, including multi-million-dollar initiatives funded by USAID, CDC and PEPFAR.',
    },
    {
      name: 'Dr Kenechukwu Michael Dibor',
      role: 'Programme Consultant',
      credentials: 'MD, MSc Health Economics',
      bio: 'Medical doctor and health economist with over 20 years managing multi-million-dollar programmes and partnerships with government, donors, civil society and the private sector.',
    },
    {
      name: 'Mr Faruk Suleiman',
      role: 'Finance & Grants Management Consultant',
      credentials: 'MBA',
      bio: 'Finance, grants and procurement specialist with 21+ years of experience, including more than a decade as an Acquisition and Assistance Specialist with the USAID Nigeria Mission.',
    },
  ] satisfies TeamMember[],
  governance: {
    title: 'Governance',
    text: `${site.short} is governed by an experienced Board of Trustees of senior leaders from global health, research, development and healthcare institutions, providing strategic oversight, accountability and technical guidance.`,
  },
};

export const contact = {
  title: 'Let’s strengthen health systems together.',
  text: `Whether you are a government agency, donor, or implementing partner, we would be glad to explore how ${site.short} can support your programme.`,
  phoneLabel: 'Call us',
  linkedinLabel: 'Follow us',
  linkedinText: 'LinkedIn',
  locationLabel: 'Visit',
};
