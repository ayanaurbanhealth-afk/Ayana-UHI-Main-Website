// Unit tests for src/lib. Node runs the .ts files directly (built-in type stripping).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toTelHref } from '../../src/lib/phone.ts';
import { validateEnquiry } from '../../src/lib/enquiry.ts';

test('toTelHref keeps only digits and the leading plus', () => {
  assert.equal(toTelHref('+234 803 325 5081'), 'tel:+2348033255081');
});

test('validateEnquiry accepts a complete enquiry', () => {
  const ok = { name: 'Ada Obi', email: 'ada@moh.gov.ng', message: 'We need help with an RMNCAH evaluation.' };
  assert.deepEqual(validateEnquiry(ok), {});
});

test('validateEnquiry explains each missing or malformed field', () => {
  assert.deepEqual(Object.keys(validateEnquiry({ name: ' ', email: '', message: '' })), [
    'name',
    'email',
    'message',
  ]);
  assert.match(validateEnquiry({ name: 'A', email: 'ada@', message: 'x'.repeat(30) }).email, /like/);
  assert.match(validateEnquiry({ name: 'A', email: 'a@b.ng', message: 'Too short' }).message, /more detail/);
});
