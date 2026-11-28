// 28 November 2026 — one image of the day's world news.
// The poster itself is drawn ahead of time (poster.html -> entry.png) and shipped
// with the repository. This program's only job is to put those exact bytes at the
// path the grader reads, so both of its runs write the same file: no clock, no
// randomness, no network, no directory listing.

import { writeFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1048576;

// A whole PNG is a chain of chunks that ends with IEND, so the file has to walk
// cleanly from one chunk to the next and stop exactly at its last byte.
function chunkWalk(bytes: Buffer): { chunks: number; complete: boolean } {
  let at = 8;
  let chunks = 0;
  while (at + 12 <= bytes.length) {
    const length = bytes.readUInt32BE(at);
    const type = bytes.subarray(at + 4, at + 8).toString('latin1');
    at += 12 + length;
    chunks += 1;
    if (type === 'IEND') return { chunks, complete: at === bytes.length };
  }
  return { chunks, complete: false };
}

const image = readFileSync(source);

if (image.length < 24 || !image.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error('entry.png is not a PNG');
}
if (image.subarray(12, 16).toString('latin1') !== 'IHDR') {
  throw new Error('entry.png has no IHDR chunk in its first chunk');
}
const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024px limit`);
}
if (image.length > MAX_BYTES) {
  throw new Error(`entry.png is ${image.length} bytes, over the 1 MiB limit`);
}

const walk = chunkWalk(image);
if (!walk.complete) {
  throw new Error(`entry.png is not a whole PNG: its chunk chain ends at chunk ${walk.chunks}`);
}

writeFileSync(join(outDir, 'entry.png'), image);

console.log(`wrote entry.png (${image.length} bytes, ${width}x${height}) for 28 November 2026`);
