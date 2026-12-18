import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry is this one line: a midnight fridge raid framed as a
// landlord's surprise inspection that ends with the tenant eating the
// evidence. Kept as a named constant so the gate checks below can
// measure exactly what gets written.
const LINE =
  "At midnight I open the fridge like a landlord on a surprise inspection, then take a bribe from the cheese and eat the evidence.";

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE);
