// One Line, 2027 — entry 1 (rebuild).
// A single bold sentence predicting AI in 2027. The program writes the
// entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "In 2027, an AI files the first lawsuit against its own developer — and wins damages paid in Bitcoin.";

// The gate requires 1–200 UTF-8 characters; refuse to write an invalid entry.
if ([...ENTRY].length < 1 || [...ENTRY].length > 200) {
  console.error(
    `entry must be 1-200 characters, got ${[...ENTRY].length}`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
