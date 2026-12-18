import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry is this one line: a midnight fridge raid framed as a
// landlord's surprise inspection that ends with the tenant eating the
// evidence. Kept as a named constant so the gate checks below can
// measure exactly what gets written.
const LINE =
  "At midnight I open the fridge like a landlord on a surprise inspection, then take a bribe from the cheese and eat the evidence.";

// Gate: one line, one sentence, 1-280 characters. Fail loudly here
// rather than writing an entry the checker would reject.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line length ${LINE.length} outside 1-280 gate`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("line must be a single trimmed line");
}
const sentenceEnders = LINE.match(/[.!?]/g) ?? [];
if (sentenceEnders.length !== 1 || !/[.!?]$/.test(LINE)) {
  throw new Error("line must be exactly one sentence");
}

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, LINE);

// Read back and verify byte-for-byte, so a truncated or re-encoded
// write can never pass silently as the submitted entry.
const written = readFileSync(entryPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the intended line");
}
console.log(`wrote ${written.length} chars to ${entryPath}`);
