// The Useless Invention Pitch Tank — make.fun entry.
// Writes the winning pitch line to /output/entry.txt.
// Deterministic: no network, no clock, no randomness, no absolute paths
// in the output. The line is a single pitch, 174 characters, inside the
// kit's 1-200 character gate.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The Smart Doorbell rings every time someone walks past your house, so you never miss a visitor, which is technically true, since it has never once rung for an actual visitor.";

// The kit's gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only whitespace. Fail loudly here instead of shipping
// an invalid entry if the line is ever edited past the gate.
function assertGateOk(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200 || line.trim().length === 0) {
    throw new Error(`line fails the 1-200 char gate: ${chars} chars`);
  }
}

assertGateOk(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
