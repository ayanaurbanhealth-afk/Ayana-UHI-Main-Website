// Unit tests for src/lib. Node runs the .ts files directly (built-in type stripping).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initials } from '../../src/lib/initials.ts';
import { toTelHref } from '../../src/lib/phone.ts';
import { revealDelay } from '../../src/lib/reveal-delay.ts';

test('initials drops the honorific and uses the first and last name', () => {
  assert.equal(initials('Dr Nwokedi Austin Ndulue'), 'NN');
  assert.equal(initials('Dr Kenechukwu Michael Dibor'), 'KD');
  assert.equal(initials('Mr Faruk Suleiman'), 'FS');
  assert.equal(initials('Ada  Obi'), 'AO');
  assert.equal(initials('Mrs Ada'), 'A');
  assert.equal(initials(''), '');
});

test('toTelHref keeps only digits and the leading plus', () => {
  assert.equal(toTelHref('+234 803 325 5081'), 'tel:+2348033255081');
});

test('revealDelay multiplies index by step, matching the original inline styles', () => {
  assert.equal(revealDelay(0, 0.08), 'transition-delay:0s');
  assert.equal(revealDelay(1, 0.07), 'transition-delay:0.07s');
  assert.equal(revealDelay(3, 0.07), `transition-delay:${3 * 0.07}s`);
});
