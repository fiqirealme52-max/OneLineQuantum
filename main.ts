import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Quantum One-Liner Sprint: a joke about quantum computing, from the applicant's side.
const TEXT =
  "The quantum computer applied for the job, then un-applied, then did both at once — HR is still waiting for the waveform to collapse.";

// The gate requires 1-280 characters of non-whitespace UTF-8 text.
if (TEXT.length < 1 || TEXT.length > 280 || !TEXT.trim()) {
  throw new Error("entry must be 1-280 characters of non-whitespace text");
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT, { recursive: true });
// Write the entry exactly as-is: no trailing newline, so the counted length stays the text length.
writeFileSync(join(OUT, "entry.txt"), TEXT, "utf8");
