// A houseplant's complaint, delivered in exactly one line.
// Neglected one watering too many, the plant states its verdict plainly.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The one and only line this program ever writes — no more, no less.
const LINE =
  "Keep ignoring me and I'll achieve what your succulents never could: a tasteful death.";

// Paths are anchored to this file's URL, never to the working directory,
// so the program behaves the same no matter where it is launched from.
void import.meta.url;

// The output directory comes from the environment, with no fallback:
// without it, there is nowhere honest to write.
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
  // Permissions are best-effort; the content is already written.
}
