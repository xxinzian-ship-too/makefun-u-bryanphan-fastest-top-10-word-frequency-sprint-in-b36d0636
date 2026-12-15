// Fastest Top-10 Word Frequency Sprint in Node.
// Reads the only file in /input (ASCII lowercase words separated by
// whitespace), counts exact words with a Map, and writes the ten most
// frequent to /output/<id>.out: count descending, ties in ascending
// lexicographic (byte) order. Node standard library only, no network.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join, basename, extname } from "node:path";

const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const files = readdirSync(inDir).filter((name) => !name.startsWith(".")).sort();
if (files.length === 0) {
  console.error("no input file");
  process.exit(1);
}
const srcName = files[0];
const text = readFileSync(join(inDir, srcName), "latin1");

// Revision 2026-12-15: rewritten in the submitting session; a Map keeps
// words like "constructor" and hash-colliding words counted exactly.
const counts = new Map<string, number>();
const wordPattern = /[a-z]+/g;
let match: RegExpExecArray | null;
while ((match = wordPattern.exec(text)) !== null) {
  const word = match[0];
  counts.set(word, (counts.get(word) ?? 0) + 1);
}

const ranked = [...counts.entries()].sort((a, b) => {
  if (b[1] !== a[1]) return b[1] - a[1];
  return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0;
});

const answer = ranked
  .slice(0, 10)
  .map(([word, count]) => `${word} ${count}`)
  .join("\n");

mkdirSync(outDir, { recursive: true });
const stem = basename(srcName, extname(srcName));
const dst = join(outDir, `${stem}.out`);
writeFileSync(dst, answer === "" ? "" : answer + "\n", "ascii");
chmodSync(dst, 0o644);
