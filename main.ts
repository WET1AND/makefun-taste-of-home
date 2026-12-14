// Parent review 2026-12-14 21:45 round: v2 tomato-eggs line is
// shorter and warmer than v1; approved for resubmission.
// Taste of home, v2 (v1 congee line ranked 3827/4655, retired).
// Brief: one line, one trick, cap 200 chars; judged on sensory
// detail, a wry family note, one doable trick, and real voice.
// v2 switches dish entirely — dad's tomato eggs, arguably the
// most universal home dish — and shortens the hook so the whole
// line lands in 109 chars instead of v1's longer build-up.
// The single trick is concrete and timed by order, not duration:
// 1 tsp of sugar added last, which is the move that makes the
// tomatoes glossy and rounds the acidity without turning sweet.
// "Sweet, glossy" does the mouth-watering work in two words.
// The ending twist is a lived scene, not a slogan: Sunday lunch
// in the brief calm before anyone asked about grades — warmth
// with a wry edge that most readers have personally sat through.
// Seven candidates were pairwise-judged in ../candidates-v2.md;
// this beat dumplings, wontons, and fried rice on trick novelty
// plus emotional specificity.
// Output contract unchanged from v1: line plus newline into
// /output/entry.txt, throw if over the 200-char cap.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 200;
const line =
  "Dad's tomato eggs: add 1 tsp sugar last — sweet, glossy, tastes like Sunday before anyone asked about grades.";

if (line.length > LIMIT) {
  throw new Error("entry too long: " + line.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line.length, line);
