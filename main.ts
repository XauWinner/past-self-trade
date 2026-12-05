// One Line to Your Past Self Before That Trade — make.fun entry.
// Writes a single line addressed to my past self, moments before the
// trade I regret most: holding LUNA at $84 into the collapse.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sell the LUNA at $84 now — in 4 days it's $0.0001 and your $3,200 becomes 32 cents.";

// Sealed gate: 1-280 characters, not whitespace-only, one line.
// Count Unicode code points (not UTF-16 units) so the guard matches
// the scorer's character count, and reject control characters too.
const chars = Array.from(LINE);
if (chars.length < 1 || chars.length > 280) {
  console.error(`entry must be 1-280 characters, got ${chars.length}`);
  process.exit(1);
}
if (LINE.trim().length === 0) {
  console.error("entry must not be whitespace-only");
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("entry must be a single line");
  process.exit(1);
}
if (/[\u0000-\u001f\u007f]/.test(LINE)) {
  console.error("entry must not contain control characters");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE);
console.log(`wrote /output/entry.txt (${chars.length} characters)`);
