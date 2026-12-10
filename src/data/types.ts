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
  description: string;
}

export interface Partner {
  name: string;
  /** Path inside public/. Partners without a logo are shown by name. */
  logo?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  /** Degrees, when known. */
  credentials?: string;
  bio: string;
  /** The single most relevant fact, set as a margin note. Optional: left out when none is supplied. */
  note?: string;
  /** Use the shared slot in home.ts; to add a photo, write `portrait: { ...portrait, photo: {…} }` for this person. */
  portrait: PhotoSlot;
}

export interface SelectOption {
  value: string;
  label: string;
}

/** A real photograph. Put the file in src/assets/photos/ and import it, so Astro can compress it. */
export interface Photo {
  src: ImageMetadata;
  /** What the photo shows, for screen readers. Different from the caption. */
  alt: string;
  /** Where and when, e.g. "Community meeting in Abuja, Nigeria, April 2026." */
  caption: string;
  /** Photographer's name. Only publish photos with written consent from anyone identifiable. */
  credit: string;
  /** Link to the original, for outside photos. The photographer's name links to it. */
  sourceUrl?: string;
  /** Licence for outside photos, linked after the credit. */
  licence?: { name: string; url: string };
  /** Adds "Cropped from the original." when the shown framing cuts the original. */
  cropped?: boolean;
  /** Which part of the photo to keep when the frame crops it (CSS object-position). */
  focus?: 'center' | 'top' | 'bottom' | 'right' | 'left';
  /**
   * Shows the photo with no text under it. For stand-in photos only: the caption and credit are
   * still kept here, and any credit the licence requires goes in the footer (Footer.astro).
   */
  hideCaption?: boolean;
}

/**
 * A place on the page where a photo can go. Without `photo` it renders nothing, or a dashed
 * "photo to come" frame while `site.showPhotoPlaceholders` is true.
 */
export interface PhotoSlot {
  /** What the photo there should show: guidance for whoever sources it. */
  brief: string;
  ratio: 'landscape' | 'portrait';
  photo?: Photo;
}
