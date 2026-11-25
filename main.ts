// Funniest One-Line Out-of-Office Reply — entry: "The Homework"
// main.ts (Node 22+, stdlib only): writes the single out-of-office reply to
// /output/entry.txt and validates it against the gate (UTF-8, 1-160 chars,
// one line, no line breaks, no control characters).
//
// A/B LOCAL (pairwise, two directions, judge criteria in published order:
// 1. a genuine one-line OOO reply; 2. laugh lands on first read, no setup;
// 3. reads like a real away message a person would switch on; 4. fresh turn
// on the usual away message; 5. short, every word earning its place):
//
//  Draft A (WINNER, "The Homework"): "I'm out until Monday. In the
//  meantime, please solve your own problem and tell me how you did it —
//  I'll take the credit."
//  Draft B ("Looping in Sarah"): "I'm away until Monday; when I return, my
//  reply will be 'Thanks! Looping in Sarah,' which answers nothing."
//  Draft C ("The Self-Reply"): "I'm out until Monday — please reply to your
//  own email with what you think I'd say, and I'll agree when I'm back."
//
//  A vs B: B's quoted corporate phrase ("Looping in Sarah") is concrete and
//  funny, but its laugh depends on recognising office-speak, and it leans on
//  a name — the rules say a reply that needs a name to make sense is weaker.
//  A's laugh is universal: everyone has had a boss take credit for work they
//  did not do. A's second beat ("I'll take the credit") is a sharper, more
//  specific twist than B's shrug ("which answers nothing"), and it needs no
//  cultural parse. A wins on criteria 2 and 4.
//  A vs C: C shares A's delegation-to-the-sender setup but its second beat
//  ("I'll agree when I'm back") is a shrug, not a punch — and "reply to your
//  own email" costs half a second of parsing on first read. A keeps the same
//  setup and lands a harder, instantly clear twist. A wins on criteria 2
//  and 4.
//  Field check (API subs list, 25 Nov): the crowded clusters are houseplant
//  inbox-sitters, "my auto-reply is on leave too", and "forwarded to my
//  future self, also on holiday" — all avoided. Delegating back to the sender
//  with a credit-theft twist is a second idea, not the first one every
//  entrant writes.
//
//  Title "The Homework": a concrete noun, neutral — it contains none of the
//  twist words (solve, credit, tell), per winner-learnings: the title must
//  never leak the twist. One joke per entry: the delegation IS the joke and
//  the credit line IS its punch — no second punchline clause explaining it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const ENTRY =
  "I'm out until Monday. In the meantime, please solve your own problem and tell me how you did it — I'll take the credit.";

export const OUTPUT_PATH = "/output/entry.txt";

export function validateEntry(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line (no line breaks)");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
  for (const ch of text) {
    if (ch.charCodeAt(0) < 0x20 && ch !== "\t") {
      throw new Error("entry must not contain control characters");
    }
  }
}

export function main(): void {
  validateEntry(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  // Revision: read the file back and confirm it round-trips byte for byte,
  // so a partial write or an encoding slip can never pass silently.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== ENTRY) {
    throw new Error("round-trip check failed: written file differs from ENTRY");
  }
  validateEntry(written);
  console.log(
    `wrote ${[...ENTRY].length} chars to ${OUTPUT_PATH}: ${ENTRY}`,
  );
}

main();
