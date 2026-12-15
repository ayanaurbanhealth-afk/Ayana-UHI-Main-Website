// public/contact.php repeats some words and rules from the site's TypeScript (PHP can't import
// them). These checks fail if the two drift apart.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MESSAGE_MIN_LENGTH } from '../../src/lib/enquiry.ts';

const php = readFileSync(new URL('../../public/contact.php', import.meta.url), 'utf8');
const contactTs = readFileSync(new URL('../../src/data/contact.ts', import.meta.url), 'utf8');
const enquiryTs = readFileSync(new URL('../../src/lib/enquiry.ts', import.meta.url), 'utf8');
const siteTs = readFileSync(new URL('../../src/data/site.ts', import.meta.url), 'utf8');

test('contact.php offers the same topics as the form', () => {
  const options = [...contactTs.matchAll(/\{ value: '(\w*)', label: '([^']+)' \}/g)].filter(([, v]) => v);
  assert.ok(options.length > 0);
  for (const [, value, label] of options) assert.ok(php.includes(`'${value}' => '${label}'`), value);
});

test('contact.php uses the same sent and failed messages, phone and email rule', () => {
  const sent = contactTs.match(/sent: '([^']+)'/)[1];
  assert.ok(php.includes(`'sent' => '${sent}'`));
  assert.ok(contactTs.includes('Your enquiry could not be sent. Please try again, or call ${site.phone}.'));
  assert.ok(php.includes("'Your enquiry could not be sent. Please try again, or call ' . PHONE . '.'"));
  const phone = siteTs.match(/const phone = '([^']+)'/)[1];
  assert.ok(php.includes(`const PHONE = '${phone}';`));
  assert.ok(php.includes(`const MESSAGE_MIN_LENGTH = ${MESSAGE_MIN_LENGTH};`));
  for (const message of enquiryTs.matchAll(/errors\.\w+ = '([^']+)'/g))
    assert.ok(php.includes(message[1]), message[1]);
});

test('contact.php sends to the address shown on the site', () => {
  const email = siteTs.match(/const email = '([^']+)'/)[1];
  assert.ok(php.includes(`const TO_ADDRESS = '${email}';`));
});
