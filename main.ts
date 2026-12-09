import { mkdirSync, writeFileSync } from "node:fs";

// Best Excuse Wins — one sharp, original excuse for missing a deadline.
// Why this line: the laptop update is a universal, blameless villain, and
// the punchline lands because the machine is punctual about everything
// except the one thing it was bought to do.
const ENTRY =
  "I missed the deadline because my laptop chose that exact hour to update, restart, and update again — it has never been that punctual about anything else.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
