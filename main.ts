import { mkdirSync, writeFileSync } from "node:fs";

// The Apology After the Wrong Fix — one-line apology from an AI agent
// that confidently fixed the wrong bug.
// The fix that was never needed, done with total confidence.
const wrongFix = "I spent six hours fixing the typo in the footer";
// The premature victory lap.
const confidence = "then emailed the whole company that the site was saved";
// What was actually broken, and what it cost.
const realCost = "The bug was the payment page, and it's charging people twice";

// Assembles the three parts into the single apology sentence:
// the wasted fix and the false announcement are one clause,
// the real bug is a second sentence, and the line ends with a period.
function assembleApology(
  wrongFix: string,
  confidence: string,
  realCost: string,
): string {
  return `${wrongFix}, ${confidence}. ${realCost}.`;
}

const entry = assembleApology(wrongFix, confidence, realCost);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
