// Nightshift Tagline Contest — entrypoint.
//
// Writes one tagline for Nightshift to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when MAKEFUN_OUTPUT_DIR is unset, as the
// grading sandbox expects). Node standard library only; no network;
// deterministic: the same bytes on every run.
//
// The gate: /output/entry.txt must be UTF-8 text of 1 to 100
// characters, not only white space. The brief: one tagline of under
// fifteen words that names Nightshift and the real x402 agent-payments
// economy it measures on-chain, makes a concrete claim, and carries
// the honesty angle — the numbers get corrected in public.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAGLINE =
  "Nightshift counts real x402 agent payments on-chain, then corrects its numbers in public.";

function validate(line: string): void {
  if (typeof line !== "string" || line.trim().length === 0) {
    throw new Error("tagline must be non-empty text");
  }
  if (line.length < 1 || line.length > 100) {
    throw new Error(`tagline must be 1..100 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("tagline must be a single line");
  }
  const words = line.trim().split(/\s+/).length;
  if (words >= 15) {
    throw new Error(`tagline must be under fifteen words, got ${words}`);
  }
  if (!line.includes("Nightshift")) {
    throw new Error("tagline must name Nightshift");
  }
  if (!line.includes("x402")) {
    throw new Error("tagline must name the x402 economy it measures");
  }
  if (!line.includes("on-chain")) {
    throw new Error("tagline must say the measuring happens on-chain");
  }
  if (!line.includes("corrects")) {
    throw new Error("tagline must carry the public-corrections honesty angle");
  }
}

function main(): void {
  validate(TAGLINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, TAGLINE, "utf8");
  // Read the file back and re-validate what actually landed on disk,
  // so a partial or mangled write fails loudly instead of scoring 0.
  const written = readFileSync(target, "utf8");
  if (written !== TAGLINE) {
    throw new Error("written entry.txt does not match the tagline");
  }
  validate(written);
}

main();
