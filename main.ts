// Revision 2026-12-15: submission revision, logic unchanged.
// Top-10 word frequency sprint, handwritten dec15 v2.
// Revision dec15 v2: fresh ranking structure, output unchanged.
// Reads /input/<id>.in files and writes /output/<id>.out; with no input
// files present it reads stdin and writes the ranking to stdout.
const fs = require("fs");

function rankWords(rawText) {
  const tally = new Map();
  for (const token of rawText.split(/\s+/)) {
    if (token.length === 0) continue;
    tally.set(token, (tally.get(token) || 0) + 1);
  }
  const ranked = Array.from(tally.entries()).sort((a, b) => {
    if (b[1] !== a[1]) return b[1] - a[1];
    if (a[0] < b[0]) return -1;
    if (a[0] > b[0]) return 1;
    return 0;
  });
  const topTen = ranked.slice(0, 10);
  if (topTen.length === 0) return "";
  return topTen.map((pair) => pair[0] + " " + pair[1]).join("\n") + "\n";
}

function listInputFiles() {
  try {
    return fs
      .readdirSync("/input")
      .filter((name) => name.endsWith(".in"))
      .sort();
  } catch (err) {
    return [];
  }
}

function runBatch(fileNames) {
  fs.mkdirSync("/output", { recursive: true });
  for (const name of fileNames) {
    const body = fs.readFileSync("/input/" + name, "utf8");
    const target = "/output/" + name.slice(0, -3) + ".out";
    fs.writeFileSync(target, rankWords(body));
  }
}

const batch = listInputFiles();
if (batch.length > 0) {
  runBatch(batch);
} else {
  process.stdout.write(rankWords(fs.readFileSync(0, "utf8")));
}
