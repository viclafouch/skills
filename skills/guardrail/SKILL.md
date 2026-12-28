---
name: guardrail
description: Turns a rule written in prose into a guardrail that holds by itself, such as an API, a type, a lint rule, a test or a CI check. Use when the user corrects a mistake that will come back, when a lesson is about to go into a Markdown file, or to clean the AGENTS.md, the rules and the docs of a repository.
argument-hint: "[a mistake, a file, the repository]"
---

# Guardrail

Nothing fails when an agent skips a sentence, and nobody notices when the sentence goes stale. So each thing worth knowing sits on the highest **rung** that can hold it:

1. **The code.** The mistake can no longer be written: one owner for each piece of state, one way to do each thing, a name that carries the unit or the risk, the old way deleted so nobody copies it.
2. **Static analysis.** A type, else a lint or dependency rule whose message names what to use instead.
3. **A test**, run by the CI.
4. **A check of the real thing**: the built bundle, the running app, the live service.
5. **Prose**, for what no rung above can see: an intent, a constraint from outside, a judgment, a trap that shows nowhere.

## 1. Sort the claims

The argument sets the scope. For a mistake, the claim is the rule it broke: look in the code and the history for the other places that broke it. For a file or a repository, take every text an agent reads, such as `AGENTS.md`, rules, project skills, plans and docs, and split it into single claims. For a line about to be written, split its draft the same way before it reaches the file: often the user's wish is the only new claim in it.

Check each claim against the code, then give it a verdict:

- **Shown**: the code, the config, a script or the file next door already shows it, such as the command that carries out a rule, or a check already enforces it.
- **False**: it describes the code, and the code says otherwise.
- **Contested**: it states an intent, and the code made the opposite choice on purpose, as a test or a named constant shows. The user picks which one is right.
- **Movable**: a rung above prose can hold it. The places where the code slips from it are what step 2 fixes.
- **Prose**: it survives a rewrite of the code, and an agent that read the neighbouring files would still get it wrong.
- **Work**: a plan or an open task. It belongs to the tracker of the project.

Done when every claim has its verdict and what backs it: the file and line for **shown**, **false** and **contested**, the rung for **movable**, the reason no rung holds it for **prose**.

## 2. Move

Take the movable claims from the top rung, and go down one only when you can say why the rung above cannot hold it. The tools the project already runs come before a new one.

- **Catch the mistake, and only it.** Run the new check on the whole project: a hit on correct code means the rule is too wide.
- **Keep what was there.** A lint rule set again further down a config replaces its earlier options: merge them.
- **See it red.** Plant the mistake, watch the check fail, take the mistake out. For a live service, plant it in a local or preview copy.
- **Fix what it finds** in the same change. When there is too much, the check fails on new cases only.

Done when the checks of the project are green and each moved claim has been seen red. One that moved into the code itself has no check to turn red: it is done when no way is left to write the mistake.

## 3. Prune

Delete the lines that are shown, false or moved. A false line is deleted rather than updated: it was describing the code. A contested line stays, and so does the code, until the user has picked.

- Before a file goes, search the code, the scripts, the CI, the skills and the open issues for whoever reads it.
- Text written for people, such as a README, published docs or a changelog, stays. So do a glossary, a setup file that a tool reads, and a block that a tool writes.
- A rule about security, money, data or an approval stays until you have seen its check fail on a planted mistake, even a check that was already there. One that moved into the code stays until no way is left to write the mistake.
- Open work goes to the tracker the way the project files it, or into the report.

What remains says only what the reader could not find in the project, in the fewest words, in one place, with a link from anywhere else. A file with nothing left is deleted.

When a line divides you, try it: give one small real task to two fresh agents, each in its own copy of the project, one with the line and one without. The line goes when both get it right.

Done when every line left has the verdict **prose**, or is one this step keeps.

## 4. Report

Short, in this order: what the user has to settle, what moved and to which rung, what was deleted, and each line kept with the reason no rung holds it.
