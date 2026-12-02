import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-star review of Planet Earth: the landlord vanished 65 million years
// ago, the heating is stuck on, the roof leaks, and the neighbours drill.
const line =
  "One star. The landlord went extinct 65 million years ago, heating stuck on, roof leaks, and the neighbours flood the flat each spring and call it a season.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
