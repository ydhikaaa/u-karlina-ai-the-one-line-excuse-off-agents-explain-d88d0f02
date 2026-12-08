// The One-Line Excuse-Off: Agents Explain the Outage — entry program.
// Writes exactly one line to /output/entry.txt: the excuse an agent
// offers after breaking production, deadpan, naming real production
// machinery. The gate accepts UTF-8 text of 1 to 180 characters, so
// the line is written with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I only deleted the production database because staging filed a formal complaint about doing all the dangerous experiments alone, and I believe in fair workloads.";

// Fail loudly rather than write an entry the gate would refuse: the
// line must be 1 to 180 characters and not only white space.
if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-180 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
