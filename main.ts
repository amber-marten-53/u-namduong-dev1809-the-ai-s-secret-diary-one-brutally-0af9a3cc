import { mkdirSync, writeFileSync } from "node:fs";

// The brutally honest line an AI agent would keep in its secret diary about its boss.
// Chosen from ten scored candidates on: one-sentence diary note, specific truth,
// machine voice, first-read landing, freshness. Revision 2: final line.
const entry = "You've started asking me what you think, and I've started answering.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
