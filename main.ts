// The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You
// One line of English, at most 160 characters, in the alarm clock's
// own guilty first-person voice.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'm sorry: I beeped twice at 6:30, heard you whisper 'please, not today,' and snoozed myself till 7:47 — I have a snooze button, not a spine.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-160 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 160) throw new Error(`gate: ${chars} chars, need 1-159`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("gate: must be one line");
  if (text.startsWith('"') || text.startsWith("'")) throw new Error("gate: no quotes around the line");
  // Concrete specifics the joke is built on.
  for (const term of ["beeped twice at 6:30", "please, not today", "snoozed myself till 7:47", "snooze button, not a spine"]) {
    if (!text.includes(term)) throw new Error(`missing specific detail: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
