// Every built page must be listed in sitemap.xml, so search engines find new pages and stories.
// The "Page not found" page is the one exception: it is kept out of search results.
// Run `npm test` (it builds first).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative, sep } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const dist = join(here, '..', '..', 'dist');
const site = 'https://ayanaurbanhealth.com';

function builtPages(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return builtPages(path);
    if (name !== 'index.html') return [];
    const folder = relative(dist, dir).split(sep).join('/');
    return [folder ? `${site}/${folder}/` : `${site}/`];
  });
}

test('sitemap.xml lists every built page', () => {
  const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
  const listed = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]));
  const pages = builtPages(dist);
  assert.ok(pages.length > 10, 'expected the built site in dist/');
  const missing = pages.filter((page) => !listed.has(page));
  assert.deepEqual(missing, [], `pages missing from sitemap.xml: ${missing.join(', ')}`);
  const extra = [...listed].filter((url) => !pages.includes(url));
  assert.deepEqual(extra, [], `sitemap.xml lists pages that don't exist: ${extra.join(', ')}`);
});

test('the 404 page is kept out of search results and robots.txt points to the sitemap', () => {
  assert.match(readFileSync(join(dist, '404.html'), 'utf8'), /<meta name="robots" content="noindex"/);
  assert.match(
    readFileSync(join(dist, 'robots.txt'), 'utf8'),
    /Sitemap: https:\/\/ayanaurbanhealth\.com\/sitemap\.xml/,
  );
});
