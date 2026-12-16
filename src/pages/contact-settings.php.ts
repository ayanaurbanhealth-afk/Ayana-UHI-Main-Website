import type { APIRoute } from 'astro';
import { getSettings } from '../lib/content';

// Writes contact-settings.php next to public/contact.php (the enquiry form's mailer), so the mailer
// uses the phone number and email address from Site settings (content/settings.yml). Editors change
// them in Pages CMS; nothing in contact.php needs editing. The file only returns values: opened in a
// browser, it shows nothing.

/** A PHP single-quoted string. */
const phpString = (text: string) => `'${text.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`;

export const GET: APIRoute = async () => {
  const { contact } = await getSettings();
  const php = [
    '<?php',
    '// Made by the website build from content/settings.yml (Site settings in Pages CMS). Do not edit.',
    'return [',
    `    'email' => ${phpString(contact.email)},`,
    `    'phone' => ${phpString(contact.phone)},`,
    '];',
    '',
  ].join('\n');
  return new Response(php, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
