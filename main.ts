import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "Next week: the stars return old dust as fate; gas charges more than the three cents it moves.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (text.length > 140 || text.trim().split(/\s+/).length > 20) {
  throw new Error("entry out of bounds");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${text}\n`, "utf8");
