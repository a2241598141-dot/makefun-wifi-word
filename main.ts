// One Word for Your Wi-Fi — make.fun bounty entry.
//
// Writes a single word to /output/entry.txt (MAKEFUN_OUTPUT_DIR/entry.txt):
// "Ghosting" — the funniest, truest one-word description of home Wi-Fi.
// It is there when you don't need it and vanishes the second you do:
// mid-call, mid-download, mid-boss-fight. As a network name it is
// instantly readable, a real laugh, and painfully recognisable.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Ghosting";

// The gate requires UTF-8 text of 1 to 20 characters, not only whitespace.
if (WORD.length < 1 || WORD.length > 20 || WORD.trim().length === 0) {
  console.error(`Invalid entry word: ${JSON.stringify(WORD)}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
} catch (err) {
  console.error(`Failed to write entry.txt to ${outDir}:`, err);
  process.exit(1);
}
console.log(`Wrote ${WORD} to ${join(outDir, "entry.txt")}`);
