// public/contact.php repeats some words and rules from the site (PHP can't read the content
// files). These checks compare it with the built Contact page, and fail if the two drift apart:
// change content/pages/contact.yml (form topics and messages) and public/contact.php together.
// The phone number and email address are not repeated: the build writes them from
// content/settings.yml to contact-settings.php, which contact.php reads. Run `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MESSAGE_MIN_LENGTH } from '../../src/lib/enquiry.ts';

const php = readFileSync(new URL('../../public/contact.php', import.meta.url), 'utf8');
const contactHtml = readFileSync(new URL('../../dist/contact/index.html', import.meta.url), 'utf8');
const homeHtml = readFileSync(new URL('../../dist/index.html', import.meta.url), 'utf8');
const settingsPhp = readFileSync(new URL('../../dist/contact-settings.php', import.meta.url), 'utf8');

const decode = (text) =>
  text
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&');
const messages = JSON.parse(decode(contactHtml.match(/data-messages="([^"]*)"/)[1]));
// The organisation's details search engines read, built from content/settings.yml.
const organisation = JSON.parse(homeHtml.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);

test('contact.php offers the same topics as the form', () => {
  const options = [...contactHtml.matchAll(/<option value="(\w*)">([^<]+)<\/option>/g)].filter(([, v]) => v);
  assert.ok(options.length > 0);
  for (const [, value, label] of options)
    assert.ok(php.includes(`'${value}' => '${decode(label)}'`), `${value}: ${decode(label)}`);
});

test('contact.php uses the same sent and failed messages, phone and email rule', () => {
  assert.ok(php.includes(`'sent' => '${messages.sent}'`), messages.sent);
  assert.equal(
    messages.failed,
    `Your enquiry could not be sent. Please try again, or call ${organisation.telephone}.`,
  );
  assert.ok(php.includes("'Your enquiry could not be sent. Please try again, or call ' . PHONE . '.'"));
  assert.ok(
    php.includes("define('PHONE', $contactSettings['phone']);"),
    'contact.php reads the phone number',
  );
  assert.ok(settingsPhp.includes(`'phone' => '${organisation.telephone}',`), 'built phone number differs');
  assert.ok(php.includes(`const MESSAGE_MIN_LENGTH = ${MESSAGE_MIN_LENGTH};`));
  for (const key of ['name_missing', 'email_missing', 'email_wrong', 'message_missing'])
    assert.ok(php.includes(messages[key]), messages[key]);
  assert.equal(
    messages.message_too_short,
    `Add a little more detail (at least ${MESSAGE_MIN_LENGTH} characters).`,
  );
  assert.ok(php.includes("'Add a little more detail (at least ' . MESSAGE_MIN_LENGTH . ' characters).'"));
});

test('contact.php sends to the address shown on the site', () => {
  assert.ok(php.includes("$contactSettings = require __DIR__ . '/contact-settings.php';"));
  assert.ok(php.includes("define('TO_ADDRESS', $contactSettings['email']);"));
  assert.ok(settingsPhp.startsWith('<?php'), 'contact-settings.php is PHP');
  assert.ok(settingsPhp.includes(`'email' => '${organisation.email}',`), 'built email address differs');
});
