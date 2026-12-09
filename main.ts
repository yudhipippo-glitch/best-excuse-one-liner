import { mkdirSync, writeFileSync } from "node:fs";

// Best Excuse Wins — one sharp, original excuse for missing a deadline.
// Why this line: the laptop update is a universal, blameless villain.
// Kept to 99 characters: the bounty caps the line at 140 characters.
const ENTRY =
  "I missed the deadline because my laptop chose that exact hour to update, restart, and update again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
