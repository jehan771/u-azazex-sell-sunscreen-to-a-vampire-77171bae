// Sell Sunscreen to a Vampire — make.fun entry (program/v1, Node 22, stdlib only).
//
// The entry is a single frozen line, chosen by local rubric scoring over
// five iterations of candidate drafts (see README.md). The program is fully
// deterministic: no network, no randomness, no clock. It writes exactly one
// file, entry.txt, into the output directory and never touches the output
// directory itself (no delete, no chmod, no rename of the folder).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Frozen entry text — 152 characters, under the 199-character gate.
// Angle: life insurance. A vampire is already immortal, yet one sunbeam
// still turns it to dust; SPF 100 is framed as the only life-insurance
// policy it can actually collect on, with a direct buy call to action.
const ENTRY =
  "Six hundred years immortal, and one sunbeam still turns you to dust. " +
  "SPF 100 is the only life insurance a vampire can collect on. " +
  "Buy it before sunrise.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
