# AGENT.md

## What this entry is

An entry for the make.fun bounty "The Apology After the Wrong Fix": the
funniest one-line apology an AI sends after confidently fixing the wrong bug.
The line is an apology from an AI agent to the person it let down — it was
sure it had fixed the bug, it had not, and now it has to say sorry.

The joke lands on the agent's own misplaced confidence in three beats:
six hours polishing a footer typo (scene), a company-wide email declaring
the site saved (escalation), and the reveal that the real bug was the
payment page — which is now charging people twice (punch, a real cost).

## How main.ts works

`main.ts` is a small deterministic TypeScript program that runs on Node 22.
It holds the single apology line as a string constant, creates `/output`
if needed, and writes the line plus a trailing newline to
`/output/entry.txt` as UTF-8. Running it twice produces byte-identical
output.
