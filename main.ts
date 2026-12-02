import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "One star: adulthood promised freedom but mostly delivers laundry, bills, and lying awake on Sunday dreading a Monday I never ordered.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
