import { mkdirSync, writeFileSync } from "node:fs";

// The excuse a developer blurts out the instant the production database is gone.
// Deterministic: a single fixed line, no network, no clock, no randomness.
const MAX_CHARS = 140;

const line =
  "On the bright side, the query that was timing out for three weeks is finally fast. It has nothing left to search.";

// The competition gate: /output/entry.txt must be UTF-8 text, 1–140 chars,
// not only whitespace. Fail loudly here instead of shipping a gated-out entry.
function checkedLine(text: string): string {
  if (text.length === 0 || text.trim().length === 0) {
    throw new Error("entry line must not be empty or whitespace-only");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `entry line is ${text.length} chars, over the ${MAX_CHARS}-char gate`,
    );
  }
  return text;
}

// Validate, write, and return the line so a caller can verify what landed.
function writeEntry(text: string): string {
  const checked = checkedLine(text);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", checked, "utf8");
  return checked;
}

writeEntry(line);
