// The Alarm Clock's Funniest Excuse — make.fun entry #387
// Writes the clock's one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Pure Node 22 TypeScript, no network, no files outside this repo,
// no randomness, no clock reads: the same input always yields the
// same bytes, so two grader runs are byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself, spoken by the clock: it rang seven times, got
// outsung by its owner's snoring every single time, and quit on the
// spot — the escalation ("seven times", "every time") is the joke.
// 60 characters — inside the 1–100 gate.
const EXCUSE =
  "I rang seven times. You snored louder every time, so I quit.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
