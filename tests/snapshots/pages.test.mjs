// Page snapshots (developers only): the built HTML must stay the same through code changes.
// Run `npm run test:snapshots` (it builds first). Not part of `npm test`, so content edits made in
// Pages CMS are not blocked from going live. To accept an intended change, review the
// diff, then run `npm run test:update-snapshots`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const snapshotDir = join(here, '__snapshots__');
// npm sets npm_lifecycle_event to the script name, which works on Windows and Linux alike.
const shouldUpdate = process.env.npm_lifecycle_event === 'test:update-snapshots';

const MODULE_SCRIPT = /<script type="module">([\s\S]*?)<\/script>/g;

const OPENING_TAG = /<([a-zA-Z][\w-]*)((?:\s+[^\s"'>/=]+(?:="[^"]*")?)*)\s*(\/?)>/g;
const ATTRIBUTE = /[^\s"'>/=]+(?:="[^"]*")?/g;

function sortAttributes(html) {
  return html.replace(OPENING_TAG, (_, tag, attributes, selfClosing) => {
    const sorted = (attributes.match(ATTRIBUTE) ?? []).sort();
    return `<${[tag, ...sorted].join(' ')}${selfClosing}>`;
  });
}

// Strip differences that do not change what a visitor gets:
// whitespace runs, attribute order, class-token order (the Tailwind formatter
// re-sorts classes) and the build-time copyright year.
function normalizeHtml(html) {
  const withoutScripts = html.replace(
    MODULE_SCRIPT,
    '<script type="module">[see client-scripts snapshot]</script>',
  );
  return sortAttributes(withoutScripts)
    .replace(
      /class="([^"]*)"/g,
      (_, classes) => `class="${classes.split(/\s+/).filter(Boolean).sort().join(' ')}"`,
    )
    .replace(/(data-current-year>)\d{4}/g, '$1YEAR')
    .replace(/\s+/g, ' ')
    .replace(/> </g, '>\n<')
    .trim();
}

function clientScripts(html) {
  return [...html.matchAll(MODULE_SCRIPT)].map((match) => match[1].trim()).join('\n');
}

function matchesSnapshot(name, actual) {
  const file = join(snapshotDir, name);
  if (shouldUpdate || !existsSync(file)) {
    mkdirSync(snapshotDir, { recursive: true });
    writeFileSync(file, actual + '\n');
    return;
  }
  assert.equal(actual + '\n', readFileSync(file, 'utf8'), `${name} differs from snapshot`);
}

const builtHtml = readFileSync(join(root, 'dist', 'index.html'), 'utf8');

test('home page HTML matches snapshot', () => {
  matchesSnapshot('index.html', normalizeHtml(builtHtml));
});

test('client scripts match snapshot', () => {
  matchesSnapshot('client-scripts.js', clientScripts(builtHtml));
});

const contactHtml = readFileSync(join(root, 'dist', 'contact', 'index.html'), 'utf8');

test('contact page HTML matches snapshot', () => {
  matchesSnapshot('contact.html', normalizeHtml(contactHtml));
});

const newsHtml = readFileSync(join(root, 'dist', 'news', 'index.html'), 'utf8');

test('news page HTML matches snapshot', () => {
  matchesSnapshot('news.html', normalizeHtml(newsHtml));
});

const storyHtml = readFileSync(join(root, 'dist', 'news', 'ecews-25-years', 'index.html'), 'utf8');

test('news story page HTML matches snapshot', () => {
  matchesSnapshot('news-story.html', normalizeHtml(storyHtml));
});

const peopleHtml = readFileSync(join(root, 'dist', 'people', 'index.html'), 'utf8');

test('people page HTML matches snapshot', () => {
  matchesSnapshot('people.html', normalizeHtml(peopleHtml));
});

const aboutHtml = readFileSync(join(root, 'dist', 'about', 'index.html'), 'utf8');

test('about page HTML matches snapshot', () => {
  matchesSnapshot('about.html', normalizeHtml(aboutHtml));
});

const whatWeDoHtml = readFileSync(join(root, 'dist', 'what-we-do', 'index.html'), 'utf8');

test('what we do page HTML matches snapshot', () => {
  matchesSnapshot('what-we-do.html', normalizeHtml(whatWeDoHtml));
});

const ourWorkHtml = readFileSync(join(root, 'dist', 'our-work', 'index.html'), 'utf8');

test('our work page HTML matches snapshot', () => {
  matchesSnapshot('our-work.html', normalizeHtml(ourWorkHtml));
});
