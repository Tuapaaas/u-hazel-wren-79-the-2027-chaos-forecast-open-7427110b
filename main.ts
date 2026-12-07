import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The 2027 chaos forecast: one vivid, quotable scene — a price tag, a queue,
// and a layoff arriving in the same breath, so the shock is felt in both
// prices and jobs at once.
const LINE =
  "In 2027 the food-bank queue wraps the block, eggs hit $14 a dozen, and the plant that made them just laid off 4,000 workers.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";

// Gate checks: the sealed scorer requires entry.txt to be UTF-8 text of
// 1–140 characters, not only whitespace, on a single line.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`forecast line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("forecast line must fit on a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("forecast line must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${LINE.length} characters, single line, no trailing newline)`);
