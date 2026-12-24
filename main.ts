// Empty Mug, 3 PM: The Refill Text — make.fun entry, written to
// entry.txt.
//
// The sequel text, from the mug's side of the desk: it is 3 PM
// again, the mug is empty again, and its owner has now opened the
// fridge twice, as if the coffee had quietly moved in there and
// was waiting to be found next to the leftovers. So the mug texts
// back, names the fridge ritual for what it is, and ends with the
// only leverage a desk object has: solidarity with the stapler.
//
// Before anything is written, the text is checked against every
// part of the brief, so a malformed entry can never ship: one
// line, under 159 characters, naming 3 PM, spoken by the empty
// mug, begging for the refill, and short enough to read like a
// text rather than an essay.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself: greeting first ("again" marks the sequel),
// the fridge detail in the middle, and the union threat saved
// for last, where a text message keeps its punchline.
const TEXT =
  "Hi, it's your mug again. It's 3 PM, I'm empty, and you've " +
  "opened the fridge twice like coffee moved in there. " +
  "Refill me, or the stapler and I unionize.";

// The brief says "under 159 characters", so 158 is the ceiling.
const MAX_CHARS = 158;
const MAX_SENTENCES = 3;

// Each rule from the brief as a named check, so a failure says
// exactly which requirement the text broke.
const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the text is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => !/[\r\n]/.test(t), why: "must be one line, a single text" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  { ok: (t) => t.includes("3 PM"), why: "must name 3 PM" },
  { ok: (t) => t.toLowerCase().includes("mug"), why: "must speak as the mug" },
  { ok: (t) => t.toLowerCase().includes("empty"), why: "must say it is empty" },
  { ok: (t) => t.toLowerCase().includes("coffee"), why: "must mention coffee" },
  {
    ok: (t) => t.toLowerCase().includes("refill"),
    why: "must beg for the refill",
  },
  {
    ok: (t) => t.toLowerCase().includes("fridge"),
    why: "must name the fridge ritual it is calling out",
  },
  {
    // A sequel, not a rerun: the eye-contact line from the first
    // text stays in the first text.
    ok: (t) => !t.toLowerCase().includes("eye contact"),
    why: "must be a new text, not the previous entry",
  },
  {
    ok: (t) =>
      t.split(/[.!?]+/).filter((part) => part.trim().length > 0).length <=
      MAX_SENTENCES,
    why: `a text has at most ${MAX_SENTENCES} sentences`,
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`empty-mug-refill entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(TEXT);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n", "utf8");
console.log(`empty-mug-refill: wrote entry.txt (${TEXT.length} of ${MAX_CHARS} chars)`);
console.log(TEXT);
