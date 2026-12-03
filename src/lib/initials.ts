const HONORIFIC = /^(Dr|Mr|Mrs|Ms)\s+/;

/**
 * Avatar initials: first letters of the first two name parts, honorific removed.
 * Note: this takes the first two parts, not first + last ("Dr Nwokedi Austin Ndulue" → "NA").
 * Kept as-is during the refactor; see REFACTOR_AUDIT.md, bug B3.
 */
export function initials(fullName: string): string {
  const nameParts = fullName.replace(HONORIFIC, '').split(' ').filter(Boolean);
  return nameParts
    .slice(0, 2)
    .map((part) => part[0])
    .join('');
}
