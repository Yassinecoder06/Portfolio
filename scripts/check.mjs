// Checks the built site: internal links resolve, images have alt text, nothing private is published.
import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';

const pages = globSync('dist/**/*.html');
assert(pages.length, 'run "npm run build" first');
const read = (path) => readFileSync(path, 'utf8');
const phone = /\b\d{2}[ .]?\d{3}[ .]?\d{3}\b/;
const banned = [/sciverse/i, /djemmali/i, /justice 360/i, /99\s?%/, /linkedin/i, /pyacademy/i, /phantype/i, /medical consultation/i, /pitch.?coach/i];

for (const page of pages) {
  const html = read(page);
  // Tags are dropped first: icon paths are full of digits.
  assert(!phone.test(html.replace(/<[^>]*>/g, ' ')) && !/tel:/.test(html), `${page}: phone number`);
  for (const word of banned) assert(!word.test(html), `${page}: contains ${word}`);
  for (const [tag] of html.matchAll(/<img[^>]*>/g)) assert(/\salt(=|[\s>])/.test(tag), `${page}: no alt text in ${tag}`);
  for (const [, url] of html.matchAll(/(?:href|src|poster)="(\/[^"]*|#[^"]*)"/g)) {
    const [path, id] = url.split('#');
    const file = path === '' ? page : `dist${path}${path.endsWith('/') ? 'index.html' : ''}`;
    assert(existsSync(file), `${page}: broken link ${url}`);
    if (id) assert(read(file).includes(`id="${id}"`), `${page}: missing target ${url}`);
  }
}
console.log(`${pages.length} pages OK`);
