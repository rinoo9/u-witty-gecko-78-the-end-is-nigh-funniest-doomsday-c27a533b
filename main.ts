import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line naming the day the world ends, with a short funny
// reason. A brand-new joke for round 2, replacing the leap-day overtime
// line: New Year's Day is renewal day, so humanity's free trial expiring
// on 1 January is one idea — and the renewal email going to spam is the
// small, recognisable admin failure that ends everything. The punch
// lands on the last word: spam — the most mundane inbox fate imaginable.
const LINE =
  "The world ends on 1 January 2029 — humanity's free trial expires, and the renewal email went to spam.";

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
