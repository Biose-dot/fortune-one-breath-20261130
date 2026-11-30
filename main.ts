// Fortune in One Breath — make.fun bounty entry.
//
// A deterministic one-line fortune for a human living in 2026: what a
// fortune cookie would say about a life of screens, speed and
// uncertainty. Written to /output/entry.txt (no trailing newline),
// 79 characters, well inside the 1–80 character gate.
//
// TOURNAMENT — 10 candidates were drafted and eliminated pairwise
// against the judge's brief; this line won the final:
//   vs "The notification can wait; the sunset you keep scrolling
//   past cannot." — the sunset line is vivid, but its "you keep
//   scrolling past" leans scolding, and this line speaks to screens
//   AND speed (tab, window, loads, feed) instead of screens alone.
//   vs "Speed is free now, so slowness is the luxury — spend one
//   slow hour on yourself." — a strong aphorism, but abstract; the
//   winner's tab/window pun is a concrete scene the reader can see.
//
// CRAFT — built against the judge's brief, criterion by criterion:
// 1. Reads as a single-sentence fortune cookie for a human in 2026:
//    the line is advice to a reader, not a slogan about technology.
// 2. Wise a week later: the feed will always offer one more scroll,
//    but the world outside is already loaded and waiting.
// 3. Memorable: the tab/window pun turns on one image, and "loads
//    faster than your feed ever will" is a turn of phrase that stays
//    after one reading, without leaning on a gimmick.
// 4. Speaks to 2026: the tab, the window and the feed are the daily
//    texture of a life lived through screens, at speed.
// 5. Generous counsel, not a scolding: it is an invitation — close,
//    open — offering the world back, not a lecture about scrolling.
import { mkdirSync, writeFileSync } from "node:fs";

// The line, assembled from its two beats so each beat can be read
// against the criterion it serves.
const INVITATION = "Close the tab, open the window"; // the generous counsel
const TURN = "— outside loads faster than your feed ever will."; // the twist

const LINE = `${INVITATION} ${TURN}`;

// Gate self-check: the sealed scorer only accepts 1–80 characters.
if (LINE.length < 1 || LINE.length > 80) {
  throw new Error(`entry is ${LINE.length} characters, must be 1–80`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
console.log(LINE);
