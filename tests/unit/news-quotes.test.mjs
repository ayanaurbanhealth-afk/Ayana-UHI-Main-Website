// Every pulled quote must be copied word for word from its own story, so the site never puts
// words in Ayana's mouth.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const newsDir = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'src', 'content', 'news');

// The story files are YAML: strings are single-quoted (with '' for an apostrophe), double-quoted or plain.
function readYamlString(value) {
  if (value.startsWith("'")) return value.slice(1, -1).replaceAll("''", "'");
  if (value.startsWith('"')) return JSON.parse(value);
  return value;
}

for (const folder of readdirSync(newsDir)) {
  test(`pulled quote in ${folder} appears word for word in the story`, () => {
    const file = readFileSync(join(newsDir, folder, 'index.md'), 'utf8');
    const [, frontmatter, body] = file.split(/^---$/m);
    const match = frontmatter.match(/^quote:\s*(.+)$/m);
    if (!match) return; // quotes are optional
    const quote = readYamlString(match[1].trim());
    assert.ok(body.includes(quote), `quote not found in the story text: ${quote}`);
  });
}
