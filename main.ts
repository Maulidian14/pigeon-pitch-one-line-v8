import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry = "We've run same-day delivery for centuries — no batteries, no permits, no surge pricing. Drones are just pigeons with worse PR.";

if (entry.length < 1 || entry.length > 200) throw new Error(`entry length ${entry.length} outside 1-200`);
mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry, "utf8");
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
