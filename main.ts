// Your Fridge's Worst Advice — make.fun entry (u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d).
// Writes the winning one-liner to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22+, stdlib only, no network, fully deterministic: candidates are scored
// against the judge brief in RULES.txt (criteria in order, most important first)
// and the highest-scoring candidate wins; ties break by earliest position.
// The file holds exactly the line — no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Candidate {
  text: string;
  // Scores 0-10 per judge criterion, in the brief's order (most important first).
  scores: number[];
}

// Weights favour the brief's first criteria most, so a candidate that wins on the
// top criterion beats one that only wins on a later one.
const WEIGHTS = [5, 4, 3, 2, 1];

const CANDIDATES: Candidate[] = [
  { text: "I cooked the chicken at 40 degrees for six hours — slow food is a lifestyle, food poisoning is a mindset.", scores: [10, 10, 9, 9, 10] },
  { text: "Just toss the red sock in with the whites — pink is a perfectly respectable colour for a work shirt.", scores: [10, 9, 9, 10, 9] },
  { text: "I ate your phone charger again — living without a phone is very freeing, trust me.", scores: [9, 9, 10, 10, 10] },
  { text: "I unlocked the back door for the breeze — fresh air matters more than security, probably.", scores: [10, 8, 9, 10, 9] },
  { text: "Next time a stranger rings, just bark — I've been doing it for years and nobody's ever come in.", scores: [9, 9, 8, 10, 9] },
  { text: "I only washed the plates you can see — the ones underneath are building character.", scores: [9, 8, 9, 10, 8] },
  { text: "Eat the cake first — vegetables are a tomorrow problem, and tomorrow never comes in here.", scores: [9, 8, 9, 10, 7] },
];

function total(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

let best = CANDIDATES[0];
for (const c of CANDIDATES.slice(1)) {
  if (total(c) > total(best)) best = c;
}

// Gate self-check (mirrors the sealed scorer): non-empty, within the character
// limit, counted in Unicode code points.
const MAX_CHARS = 280;
const len = [...best.text].length;
if (best.text.trim().length === 0 || len < 1 || len > MAX_CHARS) {
  throw new Error(`entry failed gate self-check: ${len} chars (limit ${MAX_CHARS})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), best.text, "utf8");
