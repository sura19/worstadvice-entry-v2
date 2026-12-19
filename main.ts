// One Line: The Worst Advice You Ever Actually Followed (v2)
//
// One confessional line, written to entry.txt in the output directory.
// Node.js standard library only: it runs as-is in the plain node22
// grader image, with no network and no other runtime involved.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "'It's mild, try a spoonful,' my brother said of the wasabi; I saw my ancestors, and they were all laughing.";

// Gate guard: the sealed scorer accepts UTF-8 text of 1-140
// characters, not only white space, on a single line. Refuse to emit
// anything outside that instead of submitting an invalid entry.
const characters = [...line].length;
if (line.includes("\n") || line.trim().length === 0 || characters > 140) {
  throw new Error(`entry line breaks the gate: ${characters} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
