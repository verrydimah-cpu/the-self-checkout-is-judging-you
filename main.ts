// The Self-Checkout Is Judging You — entry for make.fun.
// Writes one smug line, in the voice of the till itself, to entry.txt
// inside the output directory. The output directory comes from the
// MAKEFUN_OUTPUT_DIR environment variable, falling back to /output,
// exactly where the grader looks.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: the machine reads the basket like a diary — a frozen pizza,
// dying flowers and an apology card are not groceries, they are a
// romantic recovery plan — and the till, which has scanned this exact
// breakup before, delivers the cruellest verdict it owns: even a
// machine that accepts anything would not take this shopper back.
// One line, no setup, no padding, nothing after the sting.
const LINE =
  "Frozen pizza, dying flowers, apology card — I've scanned this breakup before, and even I wouldn't take you back.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Clear only the contents of the output dir, never the dir itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }

  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
