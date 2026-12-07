// Entry for make.fun bounty: The End Is Nigh: Funniest Doomsday.
//
// Writes one line — the funniest doomsday scenario — to /output/entry.txt.
// The world ends not with a bang but with a notification nobody reads.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The apocalypse was announced by push notification. Humanity swiped it away to finish a video about cats.";
const OUTPUT_PATH = "/output/entry.txt";

// One line, 1-140 characters; the gate reads /output/entry.txt as text.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error("line must be 1-140 characters");
}
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, LINE + "\n", "utf-8");
// Deterministic: same line, same bytes, every single run.
