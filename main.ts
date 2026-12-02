// Drama Queen Houseplant — make.fun bounty entry
//
// Writes one line, in the voice of a neglected houseplant, to
// /output/entry.txt. The line is a fixed string: deterministic and
// byte-identical on every run. No network, no secrets, no reading
// anything outside this repo.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Gate from RULES.txt: the entry must be 1–140 characters and not
// only whitespace.
const MIN_LENGTH = 1;
const MAX_LENGTH = 140;

// The entry line. 113 characters, within the 1–140 gate.
//
// Why this line: a plant that has kept count of forty-one dry days
// accuses its owner of a public betrayal — introducing it to guests
// as "low-maintenance" while letting it die. Absurd precision, a
// deadpan turn at the end, one resentful voice throughout.
const ENTRY =
  "I've been keeping count: forty-one days without water, and you still introduce me to guests as 'low-maintenance.'";

// Enforce the gate before writing anything, so a bad line can never
// produce a file that looks valid.
function validateEntry(line: string): void {
  if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
    throw new Error(
      `entry length ${line.length} is outside the ${MIN_LENGTH}–${MAX_LENGTH} gate`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

validateEntry(ENTRY);

mkdirSync("/output", { recursive: true });
// No trailing newline: the file must contain exactly the entry line.
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Self-check: read the file back and confirm it is byte-identical to
// the entry line, so a partial or altered write fails loudly instead
// of silently producing an invalid entry.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the entry line after writing");
}
