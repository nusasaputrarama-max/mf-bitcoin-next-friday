// Bitcoin Next Friday: one exact USD price call, one concrete reason.
// The call is bearish positioning, not mood: a support break forces selling.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "$44,850 next Friday: losing $46,500 support triggers clustered stop-loss selling into thin liquidity, and forced sellers will set the price.";

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
