// One-line entry for make.fun's "One-Star Earth: An Alien's Verdict" bounty.
// Written as a travel review from a very disappointed visitor: the planet
// photographs beautifully, but the management is nowhere to be found.
// The verdict sits in ENTRY below and is saved, byte for byte, as entry.txt
// beside this file; running the program writes it to the output directory.
// Node 22+, standard library only, no network.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  '★☆☆☆☆ Booked a blue paradise planet; found the locals burning the furniture for warmth, the oceans seasoned with plastic, and the smartest species arguing with its own reflection. Views: stunning. Management: none. Would not invade again.';
const LIMIT = 250;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (ENTRY.length < 1 || ENTRY.length > LIMIT) {
  console.error(`the verdict must be 1 to ${LIMIT} characters, got ${ENTRY.length}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
// Revised: write the string directly — no trailing newline, exactly the entry.
const target = join(outDir, 'entry.txt');
writeFileSync(target, ENTRY, 'utf8');
console.log(`wrote ${target} (${ENTRY.length} characters)`);
