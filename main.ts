// The Pigeon Tail — one-line late excuse entry.
// Writes a single-sentence excuse to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — a pigeon tailed me for three blocks, and I wasn't about to lead it straight to the office.";

// Gate from RULES.txt: UTF-8 text of 1 to 160 characters, not only white space.
const length = [...excuse].length;
if (length < 1 || length > 160 || excuse.trim().length === 0) {
  throw new Error(`excuse is ${length} characters, outside the 1-160 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? import.meta.dirname;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");

console.log(`wrote entry.txt (${length} characters) to ${outDir}`);
