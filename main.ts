import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I dropped your call because next door microwaved a burrito at full power and, honestly, his lunch showed more commitment than your boss.";

// Validate the bounty constraints before writing anything.
if (entry.length > 160) {
  throw new Error(`Entry is ${entry.length} characters; limit is 160.`);
}
if (entry.includes("\n")) {
  throw new Error("Entry must be exactly one line.");
}
if (!/^I\b/.test(entry) || !/\bcall\b/i.test(entry)) {
  throw new Error("Entry must be a first-person excuse for dropping a call.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(JSON.stringify({ entry, characters: entry.length }));
