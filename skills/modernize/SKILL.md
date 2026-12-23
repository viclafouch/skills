---
name: modernize
description: Bring code to the way the maintainers of its tools would write it today, from research in primary sources rather than from memory. An upgrade counts once the code benefits from it, with less code, stricter checks and no outdated workaround. Use when the user wants to upgrade a tool, a dependency or a browser floor, to benefit from a release, or to bring a finished feature or older code up to date.
argument-hint: "[a tool, a family, majors, the diff, everything]"
---

The version bump is the small half of the work. The other half is what the release makes possible: code to delete, workarounds to undo, features to take, checks to tighten.

Work as a **maintainer** of each tool in scope, and aim for the project its maintainers would write today, from scratch, on the latest release. An earlier choice holds no seniority: it stands when today's docs still recommend it. A written rule of the project or of the user outranks the docs; when the two disagree, it is an **ask** (step 3). A large diff is welcome.

- The **window** of an item holds every release from the version in use to the latest stable one, the rest of the old major's line included. For a floor, such as a browser list, an engine range or a language target, it runs from the old floor to the new one. When the versions stay put, it runs from the previous major to the version installed.
- A **candidate** is a place in the project that the window, or today's docs, can improve.
- The **ledger** is the run's memory: one file, at a path Git ignores, that holds the windows, the baseline, the digest, and each candidate with its verdict, the user's answer and whether it has landed. Write to it as you go, and reopen it after a compaction.

## 1. Scope

The argument sets what to modernize and where. It can be one tool, one level such as the minors, or one goal such as a smaller bundle. With no argument, it is everything in the current project, majors included. In a folder that holds several projects, ask which ones.

**The diff** is a scope of its own, for the end of a feature: the uncommitted changes, or the branch against its base. The installed versions and the floors stay as they are, and set the limit. The items are the tools the diff relies on. The candidates are in the diff, and in the older code that does the same thing elsewhere.

List every item in scope that carries a version or a floor. Dependencies are the visible part. The rest hides in the runtime, the package manager, the CI, the container images, the hosting settings, the browser list, the compiler target and the vendored files. List the **loans** too: patches, overrides, pins, disabled rules, retries, and comments that wait for an upstream fix.

Before your first edit, run the project's own checks, and note each result and each warning. Where no check covers what the scope will change, add the smallest one that would before the rework. Measure what the scope can move, such as install, build and test time, or bundle size.

Done when each item has its window, each loan has the bug it waits on, and the ledger holds the baseline of every project in scope.

## 2. Read the window

This step is **research**, and most of the value of the run comes from it. The live web beats your memory, which ends before the latest releases. For each item, read the **primary sources**, the ones that own the facts:

- the changelog of every release in the window, with the pull request behind an entry when the entry alone does not say how to use it
- the migration guide of each major, the official codemods and the list of deprecations
- the docs of the version you target, for each part the project uses, best practices included, in their markdown variant, through `llms.txt` or a docs MCP when one exists
- the agent skills the package ships
- its source code and the diff of its public types, when the docs or the changelog stay silent

Then search the web for **leads**, what people made of the release:

- the posts and talks of the maintainers, which give the why and the intended use
- the engineering blogs and "what's new" articles, which show the features at work
- the write-ups of teams that already moved, and the open issues, which tell what breaks and what it gains

Follow the links that these pages give, and search again with the names you learn on the way. A lead counts once you have followed it back to the primary source that owns the fact, for the version you target: an article can be wrong, out of date, or repeat another one.

Read each source to its last line. An extract from a search or a cut output shows only what you already knew to look for, and the entries worth having are the others.

A page that is missing or moved starts a search, on the official site, in the repository and on the web. Official migration guides often come out months after the release: until then, the leads, the codemods and the deprecations carry the same knowledge.

An item already on its latest release still gets its docs read: a feature the project never took counts as much as a new one.

Write the **digest**: one line per entry that can touch the project, with what it brings, where it lands, and the link to its primary source.

When the reading splits into sizeable independent families, give each one to a subagent, with its windows, how each project uses the tools, and the source list above. Hand it narrow questions, such as what in this window replaces a given helper of the project: a broad topic comes back with the details missing. It does the reading itself, with no subagent of its own, and returns every release it read with its link, and its digest lines. A tool shared by several projects is read once, over the widest window.

Done when the ledger lists every release of every window with its link, read to the end, each major has its guide or the leads that stand in for it, the web searches have stopped bringing new entries, any link of the digest opens on a primary source, and every entry that can touch the project has its digest line.

## 3. Find the candidates

Walk everything the scope covers, in the code, the config, the scripts, the CI and the docs, through each lens, with the digest in hand:

| Lens | What to find |
|---|---|
| **Break** | What a breaking change hits. |
| **Deprecated** | What the docs replace, or have stopped showing. |
| **Built in** | A dependency, a helper, a polyfill or a script that the runtime, the platform or a tool in place now covers. |
| **Loan** | A workaround whose upstream fix has shipped. Restore the code the fix allows. |
| **Floor** | Code that serves versions below the new floor: prefixes, fallbacks, feature detection, compatibility flags. |
| **Default** | An option that repeats today's default, or fights it with no reason left. |
| **Stricter** | A rule, a type, a check or a security setting that catches what nothing catches today. |
| **Faster** | A gain at runtime, at build, in the tests, at install, or in the bundle. It stays when the measure is clearly better. |
| **Better** | A gain the user of the product feels: accessibility, SEO, reliability. |

Each candidate gets a verdict:

- **take**, the default.
- **ask**, when it changes a look or a flow people know, drops people served today, breaks the public API of a published package or raises what it requires, loosens a guardrail, or cannot be undone.
- **keep**, with the reason read in the docs or the source, and the event that would reopen it.

Done when every digest line has become a candidate or says why it brings nothing here, every lens names for each project its candidates or the search that found none, and every candidate has its verdict and its link. A project already on the latest release goes through the lenses like the others.

**The checkpoint.** The first edit comes after it. Show the user what you read for each item, releases and leads with their links, the candidates with their verdicts, the lenses that found nothing, and every **ask** in one round, your pick first, with what it brings and what it costs. Then wait for the go. A run on the diff with no **ask** carries on by itself.

## 4. Rework

Go from the ground up: runtime and package manager, then tooling, then libraries, one family at a time. Run the checks of what changed after each family, and the whole suite once at the end.

- When the project ships its own skill for an item, that skill runs for that item.
- A breaking change goes through the official codemod first, then through the guide.
- Read the diff of every codemod and autofix: they can change what a test asserts.
- The new way replaces the old one everywhere, so the project keeps one way to do each thing.
- Whatever names the old version moves in the same run: CI, images, hosting settings, READMEs, agent instructions.
- A red check means the work needs fixing.
- A release waits when the project's release-age or trust policy holds it back, or when a peer refuses it. Take the highest version allowed, and record what blocks the rest.
- A candidate found in several projects lands in the package they share, when they share one.

Done when every **take** has landed, every check in scope is green, nothing is worse than the baseline, and each warning left in scope has an upstream cause you can name. When the lockfile moved, the last run is on a frozen install in a clean copy of the working tree, new files included and ignored files left out.

## 5. Hand-off

Report briefly, in this order:

1. what the project gained: code deleted, checks added, and each measure before and after
2. the versions that moved, each with what the project took from it
3. each **keep** and each blocked release, with what would reopen it
4. each **Done when** above that is not met, what is still weak, what you could not check, and what you noticed outside the scope and left alone
5. each setting that lives outside the repository, such as the runtime version or the install command of the host, with the value it needs

The commit, the push and every change to an outside setting follow the project's rules, or wait for the user's go. A host reads its settings at the next deployment, so change them before the push that needs them, then follow that deployment to its end.

Done when the user can decide from the report alone.
