// The shape of all site content. When the content moves to a CMS, its queries should
// return these same types so components don't change.

export interface Link {
  href: string;
  label: string;
}

/** A sentence with one highlighted phrase, e.g. the hero headline. */
export interface EmphasizedText {
  before: string;
  emphasis: string;
  after: string;
}

/** Numbered section heading: "§2 What we do" in the margin, the title in the main column. */
export interface SectionIntro {
  number: number;
  label: string;
  title: string;
}

/** A margin note that backs up a claim, like a footnote in a report. */
export interface Sidenote {
  title: string;
  text: string;
}

export interface Figure {
  value: string;
  label: string;
}

export interface TitledSummary {
  title: string;
  summary: string;
}

export interface Engagement {
  organisation: string;
  place: string;
  service: string;
  summary: string;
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
  /** The single most relevant fact, set as a margin note. */
  note: string;
}

export interface SelectOption {
  value: string;
  label: string;
}
