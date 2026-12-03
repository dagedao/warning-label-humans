import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "WARNING: Contents will insist they read the instructions, then ask someone else what the instructions said.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// One line of plain text, written exactly as it should be printed on the box.
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
console.log(`Wrote ${line.length} characters to ${outPath}: ${line}`);
