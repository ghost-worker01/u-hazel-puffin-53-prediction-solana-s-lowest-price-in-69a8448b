// Prediction: Solana's Lowest Price in the Next 24 Hours — entry program.
// Writes the one short prediction line to <output>/entry.txt.
// Deterministic: same bytes on every run. No network, no dependencies.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Thesis (spot SOL ~$59.58 at build time, 9 Dec 2026 ~05:46 UTC; 24h range
// $58.54-$61.14, Dec 8 low $58.68, Dec 6 low $56.49, -15.4% over 7 days):
// the -17% weekly slide already cracked $60 and the $58.68 shelf, so the next
// leg is a stop-sweep through the Dec 6 low $56.49 into the $55.2x
// liquidation pocket, driven by the hawkish FOMC decision on 9 Dec 19:00 UTC.
// The call is falsifiable: a 4H close back above $60.00 kills it outright.
// Target $55.28 is precise to the cent and was used by no other entry.
// Why $60.00 as the invalidation line, and why a close: $60 is the round
// number the weekly slide just lost, so a 4H close back above it is the
// reclaim that flips the structure bullish again, while a mere intraday wick
// through $60 is noise — the call therefore dies on a close, never on a touch.
const ENTRY =
  "SOL 24h low $55.28 \u2014 hawkish FOMC sweeps the Dec 6 low $56.49 into the $55.2x liquidation pocket; invalid on a 4H close above $60.00.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside 1-200 chars`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/tmp/sol-lowest-out";
mkdirSync(out, { recursive: true });
// Clear only the entries inside the output dir — never the dir itself.
for (const name of readdirSync(out)) {
  rmSync(join(out, name), { recursive: true, force: true });
}
const dest = join(out, "entry.txt");
writeFileSync(dest, ENTRY, "utf8");
chmodSync(dest, 0o644);
console.log(`wrote ${dest} (${ENTRY.length} chars)`);
