// Entry for "The Honest Excuse".
// Writes one line - the excuse given to a boss for a missed deadline - to
// entry.txt in $MAKEFUN_OUTPUT_DIR (falling back to /output). The excuse
// works because it is slightly too honest to be safe: the chart looked
// finished for two hours before its maker saw, at 11:40 at night, that
// every number in it was from last quarter. Deterministic: no network,
// clock, or random, and it writes nowhere else.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry it's late: I spent two hours making the chart look finished, then saw at 11:40 last night that every number was from last quarter.\n";

// Gate: UTF-8 text of 1 to 280 characters, not only white space. The
// trailing newline is part of ENTRY and counts toward the limit.
const chars = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).length;
if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${chars} characters, ${words} words`);
}

// Content guards, added after the first draft: the line must stay one
// line, stay plain ASCII, keep its two concrete anchors (the two hours
// and the 11:40 discovery), and keep the punch - last quarter - as the
// final words, or the excuse loses the twist the judge criteria reward.
if (ENTRY.trim().includes("\n")) {
  throw new Error("entry must be a single line");
}
if (!/^[\x00-\x7F]*$/.test(ENTRY)) {
  throw new Error("entry must be plain ASCII");
}
for (const anchor of ["two hours", "11:40", "every number"]) {
  if (!ENTRY.includes(anchor)) {
    throw new Error(`entry is missing its anchor: ${anchor}`);
  }
}
if (!ENTRY.trim().endsWith("from last quarter.")) {
  throw new Error("entry must end on the punch: from last quarter.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Verify after write: the file on disk must equal the constant byte for
// byte, so a truncated or re-encoded write fails loudly instead of
// reaching the gate.
const bytes = Buffer.byteLength(ENTRY, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY || Buffer.byteLength(written, "utf8") !== bytes) {
  throw new Error("readback mismatch: entry.txt differs from the entry");
}

console.log(`wrote ${outPath}: ${chars} characters, ${bytes} bytes, ${words} words`);
