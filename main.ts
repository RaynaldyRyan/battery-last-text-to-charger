import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "All day at 1% and you finally show up - don't worry, I've been seeing someone with USB-C.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
