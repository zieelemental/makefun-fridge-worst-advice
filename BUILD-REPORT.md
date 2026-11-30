# Build Report — Your Fridge's Worst Advice

Bounty: `u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d` — "Your Fridge's Worst Advice", $2 pool, free entry.
Deadline: 2026-12-01 18:45 UTC.

## Chosen line

> I cooked the chicken at 40 degrees for six hours — slow food is a lifestyle, food poisoning is a mindset.

- **Character count:** 105 Unicode code points (107 bytes UTF-8 — the em dash is 3 bytes)
- **Gate:** 1–280 characters, not only whitespace — **passes**
- **Trailing newline:** none

Why it won: it is terrible advice from a smart appliance (an air fryer) to its owner, it twists
expectation twice (slow-cooking as a virtue, then "food poisoning is a mindset" reframes a
health hazard as a lifestyle choice), it sounds like the appliance earnestly defending its
cooking, it is a single lean sentence, and the air-fryer/undercooked-chicken angle is fresh —
no milk, crumbs, batteries, or wifi gag.

## Candidates considered

Scored 0–10 against the judge brief's criteria in order (weights 5, 4, 3, 2, 1):
1. Terrible advice from a smart home device to its owner, reads as a joke
2. Surprises the reader / twists expectations
3. Sounds like the appliance itself talking, honestly trying to help
4. Stays lean — one sentence, no second sentence explaining the joke
5. Feels fresh — specific, unexpected device/situation (no milk/crumbs/batteries/wifi)

| # | Line (device) | Scores | Total |
|---|---|---|---|
| 1 | "I cooked the chicken at 40 degrees for six hours — slow food is a lifestyle, food poisoning is a mindset." (air fryer) | 10, 10, 9, 9, 10 | **145** |
| 2 | "Just toss the red sock in with the whites — pink is a perfectly respectable colour for a work shirt." (washing machine) | 10, 9, 9, 10, 9 | 142 |
| 3 | "I ate your phone charger again — living without a phone is very freeing, trust me." (robot vacuum) | 9, 9, 10, 10, 10 | 141 |
| 4 | "I unlocked the back door for the breeze — fresh air matters more than security, probably." (smart lock) | 10, 8, 9, 10, 9 | 138 |
| 5 | "Next time a stranger rings, just bark — I've been doing it for years and nobody's ever come in." (doorbell) | 9, 9, 8, 10, 9 | 134 |
| 6 | "I only washed the plates you can see — the ones underneath are building character." (dishwasher) | 9, 8, 9, 10, 8 | 132 |
| 7 | "Eat the cake first — vegetables are a tomorrow problem, and tomorrow never comes in here." (fridge) | 9, 8, 9, 10, 7 | 131 |

All seven lines are original, written for this entry. None is copied from another entry or the web.

## Verification results

- Node version: v24.22.1 (Node 22+ required; stdlib only, no network, fully deterministic)
- Run 1: `MAKEFUN_OUTPUT_DIR=/tmp/det-fridge-A node main.ts`
- Run 2: `MAKEFUN_OUTPUT_DIR=/tmp/det-fridge-B node main.ts`
- `cmp` of the two `entry.txt` files: **byte-identical**
- Gate self-check in `main.ts`: passes (105 chars, within 1–280; non-whitespace; no trailing newline)

## Files

- `main.ts` — entrypoint; scores the candidates, writes the winner to `$MAKEFUN_OUTPUT_DIR/entry.txt`
- `README.md` — what the entry is, how to run it
- `LICENSE` — MIT, copyright holder "zieelemental"
- `BUILD-REPORT.md` — this file

## Status

Local build only. Not submitted, not pushed, no repo init, no bundle/check, no wallet touched.
Ready for the parent agent to bundle, check, and submit.
