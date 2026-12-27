# viclafouch/skills

The Claude Code plugin of Victor de la Fouchardière: the skills behind how he works, the same on every Mac he uses. The repository is both the plugin and the marketplace that serves it.

## Skills

| Skill | What it does |
|---|---|
| `create-issue` | Files evergreen GitHub issues, one or a whole batch, each shaped so a fresh session can take it with nothing else |
| `load-issue` | Briefs a GitHub issue from its live state: whether it can start, and where its description drifted from the code |
| `start-issue` | Takes an issue from a fresh base branch to a tested change, routed to test-driven development, a plain implement loop, or a diagnosis |
| `file-lead` | Files a find from the tech watch into the GitHub issues of the current repository: a comment on the issue it bears on, or a new issue, with what it is, what it could serve and what it brings |
| `product-retro` | Looks back on a session or a subject and proposes grounded product changes, amendments to open issues, or challenges to the plan |
| `modernize` | Brings code to the way the maintainers of its tools would write it today: upgrades a tool or everything, or takes the diff of a feature, then deletes, replaces and tightens what the releases allow |
| `guardrail` | Turns a rule written in prose into one that holds by itself: a clearer API, a type, a lint rule, a test or a CI check, proved on the mistake it stops. Cleans the `AGENTS.md` and the docs of a repository on the way |
| `css-has-audit` | Audits every page of an app in Chrome for the CSS `:has()` rules that restyle the whole page on each DOM change, rewrites them, and proves the gain on real taps, from a Shopify article it fetches on every run |
| `clean-session` | Ends a session with the computer as it was before, plus the work asked for: finds every prototype, scratch file, server, worktree and tool the session left, proves each one is its own, and removes it |
| `feynman` | Explains any subject, tech or everyday life, or reports on any work, merging Feynman for the thinking, FALC for each sentence and ADHD for the page, aimed at the reader, who stays in control |

Each skill runs as `/<skill>`, or `/viclafouch:<skill>` when another command already holds the short name. `start-issue` and `product-retro` run only when you type them.

`create-issue` and `start-issue` call skills of the `mattpocock-skills` plugin, from the official marketplace: install it next to this one.

## Install on a Mac

```sh
claude plugin marketplace add viclafouch/skills
claude plugin install viclafouch@viclafouch
```

Then turn on auto-update for the `viclafouch` marketplace, under **Marketplaces** in `/plugin`. Each Mac then picks up every pushed commit a few minutes after a session starts, and loads it at the next launch.

## Change a skill

Edit the skill in a clone of this repository, then open a pull request. The plugin has no `version`, so every merge to `main` is a new release.

Run `pnpm install` once in the clone: it installs a pre-commit hook that runs `claude plugin validate .` and stops a commit that fails it.

To try a change before you push, start a session with `claude --plugin-dir .` from the clone.

## Add a skill

Add a folder under `skills/` with its `SKILL.md`. The folder name is the command name.
