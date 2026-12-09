// wifi-dad-report-card — one-line joke about a Wi-Fi password used as
// household discipline, and the habit that outlived the house.
//
// The line is assembled from three beats so the turn stays visible:
//   1. the rule Dad imposed (password = report-card grades, 9 years)
//   2. the present-day facts that should have ended it (31, living alone)
//   3. the behaviour that never left (still typing the grades to get in)

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ruleBeat =
  "Dad set our Wi-Fi password to my report-card grades for 9 years";
const presentBeat = "at 31, living alone, I still type C-C-B-A-C";
const turnBeat = "before my router lets me in";

const entry = `${ruleBeat}; ${presentBeat} ${turnBeat}.`;

function assertGate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry length ${text.length} outside gate 1-140`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

assertGate(entry);

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");

console.log(`wrote ${entry.length} chars to ${outPath}`);
console.log(entry);
