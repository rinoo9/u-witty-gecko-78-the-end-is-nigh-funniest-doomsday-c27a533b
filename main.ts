import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line naming the day the world ends, with a short funny
// reason. Leap day is the one day the calendar only bothers with every four
// years — so when it finally files for overtime, the universe cannot pay.
// The day and the reason are one idea: an extra day demanding extra pay.
const LINE =
  "The world ends on 29 February 2028 — leap day finally files for overtime, and the universe can't afford the backpay.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters, not
// only whitespace. Fail loudly instead of writing an entry that cannot win.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
