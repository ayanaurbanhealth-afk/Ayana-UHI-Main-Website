const HONORIFIC = /^(Dr|Mr|Mrs|Ms)\s+/;

/** Avatar initials: first letters of the first and last name, honorific removed ("Dr Nwokedi Austin Ndulue" → "NN"). */
export function initials(fullName: string): string {
  const nameParts = fullName.replace(HONORIFIC, '').split(' ').filter(Boolean);
  const first = nameParts[0] ?? '';
  const last = nameParts.length > 1 ? nameParts[nameParts.length - 1] : '';
  return `${first.charAt(0)}${last.charAt(0)}`;
}
