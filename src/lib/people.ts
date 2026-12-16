import type { CollectionEntry } from 'astro:content';
import type { Person } from './types';

type PeopleFile = CollectionEntry<'peoplePage'>['data'];

/**
 * A person's link name on the Our people page, e.g. "board-ms-chioma-nwuba" for /people/#board-….
 * It includes the section, so someone in both the team and the board has two distinct links.
 */
export function personAnchor(section: string, name: string): string {
  const slug = name
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '');
  return `${section}-${slug}`;
}

/** "PO" for Ms. Philomena Orji: the initials shown when there's no photo (titles skipped). */
export function initials(name: string): string {
  const parts = name.split(' ').filter((part) => !/^(Dr|Mr|Ms|Mrs|Prof)\.?$/.test(part));
  return [parts[0], parts.at(-1)]
    .filter(Boolean)
    .map((part) => part![0])
    .join('');
}

/**
 * Finds people by name in content/pages/people.yml, the team first, then the board, for the
 * portrait lists on the home page and the Our people page. A name that matches no one is left out
 * with a warning in the build log, so a typo made in Pages CMS can't stop the site going live.
 */
export function findPeople(people: PeopleFile, names: string[]): (Person & { section: 'team' | 'board' })[] {
  return names.flatMap((name) => {
    const inTeam = people.team.members.find((person) => person.name === name);
    const inBoard = people.board.members.find((person) => person.name === name);
    const found = inTeam
      ? { ...inTeam, section: 'team' as const }
      : inBoard && { ...inBoard, section: 'board' as const };
    if (!found) {
      console.warn(`Portrait left out: "${name}" is not in content/pages/people.yml. Check the spelling.`);
      return [];
    }
    return [found];
  });
}

/** A bio's paragraphs: a blank line in the text starts a new one. */
export const bioParagraphs = (bio: string) =>
  bio
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
