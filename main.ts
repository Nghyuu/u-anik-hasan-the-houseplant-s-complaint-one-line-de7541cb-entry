// The Houseplant's Complaint, One Line — entry program.
//
// Writes the houseplant's one-line complaint to entry.txt inside the
// grader-provided output directory. Pure Node.js standard library,
// no dependencies, fully deterministic: the same input always yields
// the same single file with the same bytes.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve this script's own directory from its module URL, so the
// program never depends on whatever directory it was launched from.
const scriptDir = dirname(fileURLToPath(import.meta.url));

// The complaint, word for word. Kept as one constant so there is a
// single source of truth for the exact text that gets written out.
const COMPLAINT =
  "I've filed a formal complaint with the windowsill. It agrees I'm being neglected.";

// Small helper: look up the grader's output directory. The platform
// always sets MAKEFUN_OUTPUT_DIR; if it is missing we fail loudly
// instead of guessing a location and writing somewhere unexpected.
function resolveOutputDir() {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!dir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return dir;
}

// Small helper: make sure a directory exists, creating parents as
// needed, and leave any existing contents untouched.
function ensureDir(dir) {
  mkdirSync(dir, { recursive: true });
}

// Small helper: write text to a file with no trailing newline added,
// then make the file world-readable (best effort — a chmod failure
// on an unusual filesystem must not fail the run).
function writePlainFile(filePath, text) {
  writeFileSync(filePath, text, "utf8");
  try {
    chmodSync(filePath, 0o644);
  } catch {
    // The bytes are already on disk; readability is a nice-to-have.
  }
}

function main() {
  const outDir = resolveOutputDir();
  ensureDir(outDir);

  // The entry is a single file: entry.txt holding the complaint line
  // exactly, with no trailing newline.
  const outFile = join(outDir, "entry.txt");
  writePlainFile(outFile, COMPLAINT);

  // A quiet confirmation on stdout; the graded artifact is the file.
  console.log(`Wrote ${outFile} (${COMPLAINT.length} chars) from ${scriptDir}`);
}

main();
