// FLIP RUN — post-x entrypoint (Node 22, standard library only).
//
// What this entry is: one X post carrying the video. The grader runs this
// file, and its whole job is to hand over POST.json — the pointer to that
// post — so the house can check it. Nothing is printed when it works; every
// failure prints a single line and exits non-zero.
//
// The video is FLIP RUN: a gravity-flip runner built from one prompt, shown
// running in the posted video, ending on make.fun's referral card with our
// referral code 9d2jgpgk.
//
// Local rehearsal without the sandbox paths:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

// Resolve once so relative MAKEFUN_*_DIR values work from any cwd.
const BOT_DIR = resolve(process.env.MAKEFUN_BOT_DIR ?? '/bot');
const OUTPUT_DIR = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
