import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest comment above a piece of code: a warning left by the
// developer who learned the hard way that this block must not be touched.
// Do not refactor this. It has survived three rewrites, two layoffs, and
// one very confident intern. It will survive you too.
const LINE =
  "// Do not refactor this. It has survived three rewrites, two layoffs, and one very confident intern. It will survive you too.";
const MAX_CHARS = 200;

if (LINE.length === 0) {
  throw new Error("line must not be empty");
}
if (LINE.trim() !== LINE) {
  throw new Error("line must not have leading or trailing whitespace");
}
if (!LINE.startsWith("//")) {
  throw new Error("line must read as a code comment");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
if (LINE.length > MAX_CHARS) {
  throw new Error(`line is ${LINE.length} chars, over the ${MAX_CHARS} limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
