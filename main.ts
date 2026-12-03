import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// The houseplant's one-line text to its owner, after a week without water.
// Fresh angle: the plant has escalated the matter and filed paperwork.
const line =
  "I've filed a formal complaint with the windowsill. It agrees I'm being neglected.";

// Resolve our own location so nothing here ever depends on the caller's
// working directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");

try {
  chmodSync(target, 0o644);
} catch {
  // Permissions are best-effort; the file itself is already written.
}
