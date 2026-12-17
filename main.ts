// The 3-Minute Barista Cold Brew Concentrate Formula
// Writes one cold brew concentrate recipe (<=180 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default: /output/entry.txt).
//
// Design notes (numbers over adjectives):
// - 1:8 concentrate ratio (100g coffee : 800g water) is strong enough to
//   dilute 1:1 over ice without tasting thin, yet not so concentrated that
//   extraction turns harsh.
// - Coarse grind + 16h steep at 20C: cold water extracts slowly; coarse
//   particles keep surface area low so bitter compounds stay behind while
//   sugars and aromatics dissolve fully by hour 16.
// - Pro secret: a 10-second hot rinse of the grounds before the cold steep
//   washes off the fine dust (fines) that over-extracts first and causes
//   bitterness, so the concentrate stays sweet and clean.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: specify filtered water — chlorine/chloramine in tap water is
// the biggest repeatability killer in a 16h steep, and the recipe still
// fits the 180-character budget (174 characters).
const RECIPE =
  "100g coarse coffee + 800g cold filtered water (1:8); stir 10s, steep " +
  "16h at 20C, paper-filter. Dilute 1:1 over ice. Secret: rinse grounds " +
  "10s hot first to strip bitter fines.";

if (RECIPE.length > 180) {
  throw new Error(`Recipe is ${RECIPE.length} characters, over the 180 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE + "\n", "utf8");
console.log(`Wrote ${RECIPE.length}-character recipe to ${join(outDir, "entry.txt")}`);
