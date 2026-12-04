import { mkdirSync, writeFileSync } from "node:fs";

// The Apology After the Wrong Fix — one-line apology from an AI agent
// that confidently fixed the wrong bug.
const entry =
  "I spent six hours fixing the typo in the footer, then emailed the whole company that the site was saved. The bug was the payment page, and it's charging people twice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
