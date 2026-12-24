// Entry: one word for the Wi-Fi speed right now, plus its evidence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Archaeology — every page loads like a fossil.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
console.log(line);
