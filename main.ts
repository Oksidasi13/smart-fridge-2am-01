import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Family update: fourth visit since 2 AM, and you keep checking like the eggs might hatch into cake.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
