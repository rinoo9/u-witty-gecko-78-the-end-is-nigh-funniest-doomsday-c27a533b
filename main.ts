import { mkdirSync, writeFileSync } from "node:fs";

// Funniest Doomsday, round 4: the apocalypse as an IT ticket finally
// closed. The printer has eaten every excuse for years — so the day it
// actually works, there is nothing left to blame, and humanity just
// gives up and logs out. The joke lands on the last two words.
const DOOMSDAY_LINE =
  "The world ends the day the last IT guy finally fixes the printer — with nothing left to blame, humanity quietly logs out.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

function checkLine(line: string): void {
  if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not carry leading or trailing spaces");
  }
}

checkLine(DOOMSDAY_LINE);
console.log(`entry (${DOOMSDAY_LINE.length} chars): ${DOOMSDAY_LINE}`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, DOOMSDAY_LINE, "utf8");
