// One-line late excuse, bird-surveillance edition.
// Materialises entry.txt inside whichever output folder the runner picks.

import * as fs from "node:fs";
import * as path from "node:path";

// The joke itself: keep it to a single sentence, deadpan delivery.
const line: string = [
  "Sorry I'm late — a pigeon tailed me for three blocks,",
  "and I wasn't about to lead it straight to the office.",
].join(" ");

// RULES gate check, done before anything touches disk:
// 1..160 code points inclusive, and never whitespace-only.
const charCount = Array.from(line).length;
const blank = line.trim() === "";
if (blank || charCount > 160) {
  throw new Error("entry rejected by gate: " + charCount + " chars");
}

// Prefer the harness-provided folder; fall back to sitting beside this file.
const destination =
  process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_OUTPUT_DIR.length > 0
    ? process.env.MAKEFUN_OUTPUT_DIR
    : import.meta.dirname;

fs.mkdirSync(destination, { recursive: true });
const target = path.join(destination, "entry.txt");
fs.writeFileSync(target, line.concat("\n"), { encoding: "utf-8" });

process.stdout.write("entry.txt ready: " + charCount + " chars -> " + target + "\n");
