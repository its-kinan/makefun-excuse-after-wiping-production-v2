import { mkdirSync, writeFileSync } from "node:fs";

// The excuse a developer blurts out the instant the production database is gone.
// Deterministic: a single fixed line, no network, no clock, no randomness.
const line =
  "On the bright side, the query that was timing out for three weeks is finally fast. It has nothing left to search.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
