// Describe Your Ex in One Word — make.fun bounty entry.
//
// Writes exactly one word to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic, no network, stdlib only. The word is baked into this
// source file so every run produces the identical byte output.

import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "footnote";

function main(): void {
  const outDir: string =
    process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });

  const target: string = join(outDir, "entry.txt");
  const tmp: string = `${target}.tmp-${process.pid}`;

  // Single word, no trailing explanation, no extra whitespace.
  writeFileSync(tmp, WORD, { encoding: "utf8" });
  renameSync(tmp, target);
}

main();
