import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// DIY perfume inspired by Good Girl's published notes only:
// almond, coffee, tuberose, jasmine sambac, tonka bean, cacao,
// vanilla. A 35 g batch at 20% oils, grams for every ingredient,
// beginner mixing and maceration steps, curing time, patch-test
// safety — all inside the 1000-character limit (869 used).
const lines = [
  "Good Girl-inspired kitchen perfume (35 g, 20% oils = 7.0 g). Weigh into a clean glass bottle:",
  "Almond (sweet almond oil) 1.5 g; coffee absolute/CO2 1.2 g; tuberose absolute 1.0 g; jasmine sambac absolute 1.0 g; tonka bean absolute 0.8 g; cacao absolute 0.6 g; vanilla oleoresin 0.9 g; perfumer's alcohol 28.0 g.",
  "Mixing: warm absolutes in a water bath until pourable, add heaviest first (tonka, cacao, vanilla), then coffee, florals, almond; top with alcohol, cap, shake 1 minute.",
  "Maceration: rest dark and cool 3-4 weeks, shaking daily the first week; it deepens from bright almond-coffee into white florals over a warm tonka-cacao-vanilla base. Decant through a coffee filter if cloudy.",
  "Safety: patch-test a drop on the inner elbow, wait 24 h; stop if itching/redness. Keep off broken skin, away from eyes, flames and children; absolutes are concentrated, never ingest.",
];

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), lines.join("\n") + "\n", "utf8");
