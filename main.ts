// makefun-one-line-2027 — One Line, 2027
// Writes a single bold, specific prediction about 2027 to /output/entry.txt.
//
// The gate requires: UTF-8 text, 1-200 characters, not only whitespace.
// The judge weighs boldness first, then wit, then punchiness — so the line
// stakes a hard claim (gold at $5,000) with a twist aimed at the people who
// spent the year explaining why the old story was still early.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PREDICTION =
  "In 2027, gold hits $5,000 an ounce while Bitcoin holders explain, for the third year running, why this is still early.";

const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// A valid entry is exactly one sentence on one line. Normalise defensively
// and refuse anything the gate would reject, so a bad line fails loudly
// here instead of silently scoring zero on the server.
function buildEntry(raw: string): string {
  const line = raw.split(/\r?\n/).join(" ").trim();
  if (!line) {
    throw new Error("prediction is empty");
  }
  if (line.length > 200) {
    throw new Error(
      `prediction is ${line.length} characters, over the 200 limit`,
    );
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("prediction must end as a complete sentence");
  }
  // Count code points, not UTF-16 units, so the length the gate sees is the
  // length we checked — and keep invisible control characters out entirely.
  if ([...line].length > 200) {
    throw new Error("prediction is over 200 characters by code point count");
  }
  if (/[\u0000-\u001F\u007F]/.test(line)) {
    throw new Error("prediction contains control characters");
  }
  // The brief is a prediction about 2027: the year must be in the line.
  if (!line.includes("2027")) {
    throw new Error("prediction does not mention 2027");
  }
  return line;
}

function main(): void {
  const entry = buildEntry(PREDICTION);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, entry + "\n", "utf8");

  const onDisk = readFileSync(OUTPUT_PATH, "utf8").replace(/\n$/, "");
  if (onDisk !== entry) {
    throw new Error("entry on disk differs from the prediction");
  }
  console.log(`Wrote ${entry.length} characters to ${OUTPUT_PATH}`);
}

main();
