// The shape of all site content. When the content moves to a CMS (Sanity is planned),
// the CMS queries should return these same types so components don't change.

export interface Link {
  href: string;
  label: string;
}

/** A sentence with one styled phrase in the middle, e.g. a headline with an underlined word. */
export interface EmphasizedText {
  before: string;
  emphasis: string;
  after: string;
}

export interface SectionIntro {
  eyebrow: string;
  title: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface TitledSummary {
  title: string;
  summary: string;
}

export interface ExperienceItem extends TitledSummary {
  tag: string;
  place: string;
  /** Renders the card in the dark brand style. */
  highlight?: boolean;
}

export interface Partner {
  name: string;
  /** Path inside public/. Partners without a logo are shown by name. */
  logo?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  credentials: string;
  bio: string;
}
