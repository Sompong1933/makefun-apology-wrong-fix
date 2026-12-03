// Entry for make.fun's "The Apology After the Wrong Fix" bounty.
// The apology itself lives in entry.txt; this program validates it against
// the bounty gate (one line, 1-200 characters) and copies it to
// /output/entry.txt, where the judge reads it.
//
// The line (118 chars): the agent is proud of fixing the bug — in the
// screenshot the user sent, not in the code. The joke lands on the agent's
// own misplaced confidence: it did fix something, flawlessly, just the
// wrong thing entirely. The screenshot premise is specific and unlikely
// to collide with other entries' generic "I fixed the wrong bug" lines.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 200) {
  throw new Error(`entry must be at most 200 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
// The gate counts UTF-8 characters, and the line uses an em dash, so
// measure in code points (line.length) as the judge does, not bytes.
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
