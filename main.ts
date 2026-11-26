// makefun-x-reposts-02 entry: copies POSTS.json (the list of this entry's X posts)
// from the repository root to /output/POSTS.json, where the house reads it.
// The posts themselves are the entry: each quotes or replies directly to a
// different @makefunai pool post, all from one public X account, carrying
// make.fun or @makefunai and the play code makefun-chair-barn-lion in its
// own words. Nothing this program writes about the posts is scored.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POSTS.json');
const raw = readFileSync(source, 'utf8');
const data = JSON.parse(raw);

if (!data || !Array.isArray(data.posts)) {
  console.error('POSTS.json must be an object with a "posts" list');
  process.exit(1);
}
if (data.posts.length < 1 || data.posts.length > 15) {
  console.error(`POSTS.json names ${data.posts.length} posts; the list holds 1 to 15`);
  process.exit(1);
}
const STATUS_URL = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
for (const item of data.posts) {
  if (typeof item !== 'string' || !STATUS_URL.test(item)) {
    console.error(`not an X post address: ${String(item)}`);
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, join(OUTPUT_DIR, 'POSTS.json'));
console.log(`copied POSTS.json with ${data.posts.length} posts to ${OUTPUT_DIR}`);
