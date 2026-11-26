// Pigeon Pitch, One Line — batch76 entry (v8)
// Writes the pre-tested winning line to /output/entry.txt.
// The line won the two-stage pre-test against the real winner baseline:
// a concrete detail (centuries of same-day delivery) with a reversal
// punchline (drones as pigeons with worse PR).
import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "We've run same-day delivery for centuries — no batteries, no permits, no surge pricing. Drones are just pigeons with worse PR.";

mkdirSync("/output", { recursive: true });
if (LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-200 non-blank chars, got ${LINE.length}`);
}
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
