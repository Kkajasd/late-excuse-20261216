// Technically True: The Late Excuse Open — one line to /output/entry.txt.
//
// Judge criteria, in order: (1) a genuine lateness excuse resting on a
// technically true claim; (2) the literal truth survives scrutiny;
// (3) a real laugh from an unexpected turn, not stock traffic/alarm
// material; (4) every word pulls weight and the line snaps shut on the
// final word; (5) sayable at the door with a straight face.
//
// Candidates weighed:
//  A. Blinking: "I've already spent over ten minutes this morning with my
//     eyes shut, involuntarily, one blink at a time." True and door-
//     sayable, but the arithmetic depends on when "this morning" started,
//     so criterion 2 wobbles; also a fairly reachable angle for ~200
//     entrants (duplicate risk).
//  B. Head/feet time dilation: "my head ages faster than my feet, so
//     parts of me arrived at different times and we had to regroup."
//     Genuinely true (gravitational time dilation), distinctive, but the
//     lateness mechanism is hand-wavy — the parts still arrive together.
//  C. Sunlight delay: "the sunlight that woke me left the Sun eight
//     minutes ago, so my morning started eight minutes late." True, but
//     alarm-adjacent and an obvious cosmic angle many will reach for.
//  D. Leap seconds: 27 have been added to UTC since 1972 to keep clocks
//     honest; claiming them all at once is a real, checkable fact turned
//     into a personal entitlement. Distinctive, plain, straight-faced.
//
// Revision: D wins on re-read. B's mechanism is hand-wavy (head and feet
// still arrive together), while D's fact is exactly checkable — 27 leap
// seconds really have been added to UTC since 1972 (the last on
// 31 Dec 2016) — and "took all of mine" turns a bureaucratic timekeeping
// correction into a personal entitlement, which is the laugh. It is a
// genuine excuse (the seconds were owed), sayable at the door with a
// straight face, and snaps shut on "at once". Wording tightened from
// "they've added 27 leap seconds" to the passive so no vague "they"
// eats a word, and the count stays numeric for a cleaner read.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late — 27 leap seconds have been added to the clock since 1972, and this morning I took all of mine at once.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
