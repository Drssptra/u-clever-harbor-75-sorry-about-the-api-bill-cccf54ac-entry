import { mkdirSync, writeFileSync, readFileSync, chmodSync } from "node:fs";

// The apology is assembled from two beats: the confession (what was
// burned) and the defence (what the money turned into). Keeping the
// beats separate makes the joke's shape visible in the code instead
// of hiding it inside one long string literal.
const confession = "I burned the month's API budget overnight.";
const defence = "The code compiles now, so technically the money became software.";

const entry = `${confession} ${defence}`;

// Gate: the bounty only accepts a single clean line of 1-140 chars
// and at most 20 words, so check the finished line before it is
// allowed anywhere near the output file. The assembly itself gets
// checked too: the confession must end on its full stop, the two
// beats must join with exactly one space, and no doubled spaces may
// sneak in between words.
if (!confession.endsWith(".") || entry !== `${confession} ${defence}`) {
  throw new Error("apology beats did not assemble cleanly");
}
if (entry.includes("  ")) {
  throw new Error("entry contains doubled spaces");
}
const hasControlChar = /[\u0000-\u001f\u007f]/.test(entry);
if (hasControlChar) {
  throw new Error("entry contains a control character");
}
if (entry.trim() !== entry || entry.length === 0 || entry.includes("\n")) {
  throw new Error("entry must be one non-empty line without surrounding spaces");
}
const words = entry.split(/\s+/);
if (entry.length > 140 || words.length > 20) {
  throw new Error(
    `entry is ${entry.length} chars / ${words.length} words, over the 140-char / 20-word limit`
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);

// Round-trip: read the file back and refuse to finish silently if
// what landed on disk differs from the line we just approved.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("entry.txt does not match the approved line");
}

console.log(entry);
