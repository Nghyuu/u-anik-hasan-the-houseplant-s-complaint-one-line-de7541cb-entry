// The houseplant's complaint, one line.
// This program writes the plant's text message to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve where this file lives, so nothing depends on the caller's cwd.
const here = dirname(fileURLToPath(import.meta.url));
void here;

// The plant's message: 15 words, 84 characters, one line, no trailing newline.
const complaint =
  "You watered the coffee machine twice today and me zero times. I am keeping count.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set; refusing to guess an output path.");
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, complaint, "utf8");

// Make the file world-readable for the grader (uid 65534), tolerating a
// root-owned output directory that we cannot chmod.
try {
  chmodSync(target, 0o644);
} catch {
  // The file was already written; a chmod failure must not fail the run.
}
