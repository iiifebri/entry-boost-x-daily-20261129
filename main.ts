// entry-boost-x-daily-20261129
// Copies POSTS.json from the bot directory into the output directory.
//
// The runner sets MAKEFUN_BOT_DIR (where this repo's files live) and
// MAKEFUN_OUTPUT_DIR (where the graded artifact must land). This program
// does no network access and reads no secrets; it only moves one JSON file
// after checking that its shape is what the bounty expects.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POSTS.json");
const rawText = readFileSync(sourcePath, "utf8");

const parsed = JSON.parse(rawText);

if (
  typeof parsed !== "object" ||
  parsed === null ||
  Array.isArray(parsed) ||
  !Array.isArray(parsed.posts) ||
  !parsed.posts.every((entry) => typeof entry === "string")
) {
  throw new Error(
    "POSTS.json must be an object with a posts array of URL strings, e.g. {\"posts\": [...]}"
  );
}

mkdirSync(outputDir, { recursive: true });

const destinationPath = join(outputDir, "POSTS.json");
writeFileSync(destinationPath, rawText, "utf8");

console.log(`Copied ${sourcePath} to ${destinationPath}`);
console.log(`Posts listed: ${parsed.posts.length}`);
