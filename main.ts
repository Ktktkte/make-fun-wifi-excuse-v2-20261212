import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The excuse is read from entry.txt next to this script, validated as a
// single line of 1-200 chars, then copied verbatim to the output dir.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(join(scriptDir, "entry.txt"), "utf8");
const lines = source.split("\n").filter((line) => line.length > 0);

if (lines.length !== 1) {
  throw new Error(`entry.txt must contain exactly one non-empty line, found ${lines.length}`);
}

const line = lines[0];
if (line.length < 1 || line.length > 200) {
  throw new Error(`line must be 1-200 chars, found ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
