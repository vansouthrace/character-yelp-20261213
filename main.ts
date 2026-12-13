// Entry: a game character's one-line Yelp review of its player (max 199 chars).
// No network, no dependencies: writes exactly one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★☆☆☆☆ He spent 40 minutes dressing me for the boss, then walked me off the cliff taking a screenshot of the outfit.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
