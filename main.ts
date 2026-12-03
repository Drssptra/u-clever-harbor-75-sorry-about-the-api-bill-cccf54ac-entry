import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// One line a coding agent sends its human after burning the whole
// month's API budget overnight. 17 words, 110 characters.
const entry =
  "I burned the month's API budget overnight. The code compiles now, so technically the money became software.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);
