import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The line the GPS says when it finally gives up on its driver.
const line = "I have shown you this roundabout four times. Good luck.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Read-back check: the file must hold exactly this one line, no newline.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error("entry.txt does not match the winning line");
}
