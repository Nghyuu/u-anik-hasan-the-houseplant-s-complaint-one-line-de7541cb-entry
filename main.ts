// A houseplant's one-line text to its owner after a week without water.
// The line is fixed at authoring time: the program is deterministic and
// always writes exactly this complaint, nothing else.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Resolve this file's own location so the program never depends on the
// working directory it happens to be launched from.
const here = dirname(fileURLToPath(import.meta.url));
void here;

const LINE =
  "Keep ignoring me and I'll achieve what your succulents never could: a tasteful death.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");

try {
  chmodSync(target, 0o644);
} catch {
  // File permissions are best-effort; the written content is what matters.
}
