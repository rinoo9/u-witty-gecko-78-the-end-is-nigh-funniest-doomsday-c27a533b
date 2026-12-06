import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line naming the day the world ends, with a short funny
// reason. Round 3 takes a fresh angle: nobody on Earth ever reads the
// terms and conditions — so the one person who finally does, and declines,
// ends the world. The punch lands on the last word: declines — the
// smallest, most bureaucratic way for everything to end.
const LINE =
  "The world ends the day the last human reads the terms and conditions — and declines.";

// Validate the entry before writing: /output/entry.txt must be UTF-8
// text of 1 to 200 characters, not only whitespace. Fail loudly instead
// of writing an entry that cannot win.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

validateEntry(LINE);
console.log(`entry (${LINE.length} chars): ${LINE}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
