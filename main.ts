// Taste of home, cap 200 chars: one dish, one trick.
// Judged on sensory detail, a wry family note, one doable trick, real voice.
// Chosen dish: grandma's congee. The single trick is concrete and timed
// (one beaten egg, off the heat, wait 2 minutes), the texture words do the
// mouth-watering work, and the ending is a lived scene -- home sick and
// already forgiven -- rather than a slogan about home cooking.
// Parent review: the timed trick (off heat, 2 minutes) is exactly
// the doable move the brief asks for; no change to the line.
import { mkdirSync, writeFileSync } from "node:fs";
const LIMIT = 200;
const line = "Grandma's congee: stir in one beaten egg off the heat, wait 2 minutes — silky, pepper-warm, like staying home sick and already forgiven.";
if (line.length > LIMIT) throw new Error("entry too long: " + line.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line.length, line);
