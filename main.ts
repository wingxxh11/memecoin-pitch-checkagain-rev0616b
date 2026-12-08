// One-Line Memecoin Pitch — last-window revision (rev-0616b).
// Judge order (kit RULES.txt judge brief, verbatim criteria):
// C1 an invented memecoin name pitched in one sentence, the
// name and the pitch needing each other; C2 the joke lands
// on the first read in one beat; C3 the name sticks, short
// and strange enough that a stranger repeats it the next
// day, with a slogan-like hook that comes back with it; C4
// reads like a real pitch (claim, promise or mock use case,
// straight face); C5 fresh, not the obvious first memecoin
// joke, no name in circulation. First differing criterion
// decides unless a later one differs by much more (>=2).
// Gate: 1..160 UTF-8 chars. Paid top 3. Single blind round
// closing 2026-12-09T00:00Z, so replacement requires a
// decisive gate win under tools/micro_preference_gate.md:
// win at the counted text's first weak criterion, zero
// losses, incumbent's proven wins preserved (Cerita rule).
//
// Counted text (submission 01a25758-292a-74ff-9830-4600873ee9b5):
// "MarginCoin opens a 100x long every time you check the
// price, because conviction should be automatic and
// liquidation is just a loyalty program." (142 chars)
// Honest re-score (rev-0516b gate sheet): C1=3 name and
// mechanism need each other (margin -> 100x long on price
// check). C2=3 one-beat twist, punch in the final words.
// C3=2 FIRST WEAK: "MarginCoin" is a plain descriptive
// compound; the loyalty-program hook is repeatable but
// attaches to the line more than to the name. C4=3 numbered
// 100x claim, straight face. C5=3 loyalty-program reframe
// is a fresh angle, no circulating name. Profile [3,3,2,3,3].
// The rev-0516b dead-end documentation named the next
// direction: a name that is itself the punch — a verb-name,
// a coin named after the action it forces — so C3 and C2
// rise together instead of trading against each other.
//
// Candidates (genuinely different directions):
// A verb-name polish-in-place: keep the counted mechanism,
//   claim and punch verbatim; rename the coin after the
//   action that triggers it (checking the price again), so
//   the name itself becomes the repeatable slogan.
// B autocorrect mechanism: the coin rewrites sell orders
//   into buys because it knows what you meant to type.
// C snooze mechanism: yield paid per snooze press, the
//   portfolio sharing the alarm's five-more-minutes plan.
//
// Gate (lexicographic, much-more clause applied):
// A [3,3,3,3,3] wins counted at C3: an imperative
//   verb-phrase name is the slogan a stranger repeats the
//   next day, and the hook now returns with the name; C1,
//   C2, C4, C5 preserved (same trigger mechanism, same
//   one-beat punch, same numbered claim, same fresh
//   reframe). Decisive, zero losses.
// B [3,3,3,3,2] wins C3 but autocorrect-fail is a
//   circulating joke family at C5. Loses to A at C5.
// C [3,3,2,3,3] ties counted at C3: the name is the same
//   plain-compound shape that made the incumbent weak
//   there. No win at the first weak criterion.
// A ships.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  name: string;
  line: string;
  scores: [number, number, number, number, number];
  evidence: string;
};

const candidates: Candidate[] = [
  {
    name: "counted-01a25758",
    line: "MarginCoin opens a 100x long every time you check the price, because conviction should be automatic and liquidation is just a loyalty program.",
    scores: [3, 3, 2, 3, 3],
    evidence:
      "C1 margin name and leverage mechanism need each other; C2 one-beat twist with the punch last; C3 plain descriptive compound, hook attaches to the line more than the name; C4 numbered 100x claim straight-faced; C5 loyalty-program reframe is fresh.",
  },
  {
    name: "A-verb-name",
    line: "CheckAgainCoin opens a 100x long every time you check the price, because conviction should be automatic and liquidation is just a loyalty program.",
    scores: [3, 3, 3, 3, 3],
    evidence:
      "C1 the name is the trigger action itself, checking again opens the long; C2 counted one-beat structure and final-words punch preserved verbatim; C3 imperative verb-phrase name is the slogan a stranger repeats next day and the hook returns with it; C4 numbered 100x claim unchanged; C5 loyalty-program reframe preserved, verb-phrase name not in circulation.",
  },
  {
    name: "B-autocorrect",
    line: "AutocorrectCoin converts 100% of sell orders into buys, because it knows what you meant to type and conviction should be automatic.",
    scores: [3, 3, 3, 3, 2],
    evidence:
      "C1 autocorrect name and sell-to-buy mechanism need each other; C2 twist lands first read; C3 sticky name with a repeatable hook; C4 numbered 100% claim; C5 autocorrect-fail is a circulating joke family.",
  },
  {
    name: "C-snooze",
    line: "SnoozeCoin pays 9% yield every time you hit snooze, because your portfolio runs on the same strategy as your alarm: five more minutes.",
    scores: [3, 3, 2, 3, 3],
    evidence:
      "C1 snooze name and per-press yield need each other; C2 five-more-minutes punch lands; C3 plain compound name, no stranger than the counted name; C4 numbered 9% claim; C5 per-press yield angle is fresh.",
  },
];

function beats(a: Candidate, b: Candidate): boolean {
  for (let i = 0; i < 5; i++) {
    if (a.scores[i] !== b.scores[i]) {
      for (let j = i + 1; j < 5; j++) {
        if (b.scores[j] - a.scores[j] >= 2) return false;
        if (a.scores[j] - b.scores[j] >= 2) return true;
      }
      return a.scores[i] > b.scores[i];
    }
  }
  return false;
}

const winner = candidates.reduce((best, c) =>
  beats(c, best) ? c : best,
);

function main(): void {
  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDirectory, { recursive: true });
  const line = winner.line.replace(/\s+/g, " ").trim();
  if (!beats(winner, candidates[0])) {
    throw new Error("gate winner does not beat the counted text");
  }
  // Revision cycle 2: beats() alone would also accept a
  // winner that trades the counted text's first weak
  // criterion (C3, index 2) for a later gain, which the
  // decisive-win bar forbids. Assert the win shape itself —
  // win at the first weak criterion, lose on none — and
  // tie the winning scores to text facts: the verb-name
  // must open the line, the counted trigger claim and
  // loyalty-program punch (its proven C1/C2/C4/C5 wins)
  // must survive verbatim, so a scoring edit that quietly
  // breaks the Cerita preservation fails the build.
  const counted = candidates[0];
  const firstWeak = counted.scores.findIndex((s) => s < 3);
  if (firstWeak < 0 || winner.scores[firstWeak] <= counted.scores[firstWeak]) {
    throw new Error("winner does not win at the first weak criterion");
  }
  if (winner.scores.some((s, i) => s < counted.scores[i])) {
    throw new Error("winner loses a criterion to the counted text");
  }
  if (!line.startsWith("CheckAgainCoin opens a 100x long")) {
    throw new Error("verb-name and numbered claim must open the line");
  }
  if (!line.includes("every time you check the price")) {
    throw new Error("counted trigger mechanism not preserved");
  }
  if (!line.endsWith("liquidation is just a loyalty program.")) {
    throw new Error("counted punch must close the line");
  }
  if ([...line].length < 1 || [...line].length > 160) {
    throw new Error("line outside the 1..160 character gate");
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
  const periods = [...line].filter((ch) => ch === ".").length;
  if (periods !== 1 || !line.endsWith(".")) {
    throw new Error("pitch must be one sentence");
  }
  writeFileSync(join(outputDirectory, "entry.txt"), line, "utf8");
  console.log(line);
  console.log(`characters: ${[...line].length}`);
}

main();
