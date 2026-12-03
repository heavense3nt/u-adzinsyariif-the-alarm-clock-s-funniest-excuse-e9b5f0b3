// The Alarm Clock's Funniest Excuse — make.fun entry #387
// Writes the clock's one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Pure Node 22 TypeScript, no network, no files outside this repo,
// no randomness, no clock reads: the same input always yields the
// same bytes, so two grader runs are byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself, spoken by the clock: it rang, got outsung by
// its owner's snoring, and handed in its resignation on the spot.
// 65 characters — inside the 1–100 gate.
const EXCUSE =
  "I rang. You snored louder than me, so I quit. Find another clock.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
