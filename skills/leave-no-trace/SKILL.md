---
name: leave-no-trace
description: End a session with the computer as it was before, plus the work that was asked for. Finds and removes every trace the session left, such as prototypes, scratch files, dev servers, browsers, worktrees and installed tools. Use when the user wants to close, wrap up or clean up a session. Offer it in one line when the requested work is delivered and the session leaves traces behind.
---

Bring the computer back to where the session found it, with the requested work as the only difference.

Everything the session made or changed on this computer is one of two things:

- **The work**: what the user asked for, and what it needs to live. The commits, the files they wanted, the dependencies in the lockfile, the branch of a pull request until it is merged.
- **A trace**: all the rest. A step on the way is a trace even when the user asked for that step: the prototype to compare, the log to read, the notes and measures behind a decision, the attempt that lost.

Other sessions, and the user, work on this computer at the same time. So a trace needs a **proof**: the call of this session that made it. A recent date, a familiar name or a known port is only a clue.

The user typing this skill, or saying yes to your offer, is the go for every proven trace. Whatever has no proof stays, and goes in the report.

## 1. Read the record

Your memory of the session has holes, above all after a compaction. The transcript has none. In Claude Code, this prints every call of the session and of its subagents:

```sh
find ~/.claude/projects -path "*$CLAUDE_CODE_SESSION_ID*" -name '*.jsonl' -print0 |
  xargs -0 jq -r 'select(.type == "assistant") | .timestamp as $at | .message.content[]? | select(.type == "tool_use") | "\($at) \(.name) \(.input | tostring)"' | sort
```

It can be long: send it to a file in the session's scratchpad and read that in parts, to the last line. The first timestamp is the **start** of the session. Without a transcript, go through the conversation, and say in the report that the record was partial.

For each call, ask what it left behind, and what it changed that was there before:

| Kind | Look for |
|---|---|
| **Running** | dev servers, watchers, background commands, tunnels, containers, simulators, an app or a service it started |
| **Browser** | tabs, automated browsers and their profiles |
| **Files** | prototypes, scratch scripts, screenshots, logs, reports, downloads, build output, in the project and outside it |
| **Code** | debug logs, test routes, skipped tests, commented code, flags turned on to look at something |
| **Git** | worktrees, local branches, stashes, the branch the repository was on |
| **Installed** | global packages, Homebrew formulas, browser binaries, images, dependencies the work ended up not using |
| **Settings** | environment files, dotfiles, tool or system settings, permissions, scheduled tasks |
| **Data** | rows, users and databases made for a test in a local service |

Done when every call that writes, starts, installs or changes something has its line in the inventory: the work, or a trace with its proof.

## 2. Look at the computer

A command makes more than it says: a script writes files, a server starts children. Compare the inventory with what is there now:

- the listening ports and the running processes, with their start time, their parent and their folder
- in each repository the session touched: the status with ignored files, the worktrees, the branches and the stashes
- what was created since the start, at the top of the temporary folders, the home folder, the downloads and the desktop

Compare names and dates, one level deep. These folders are huge, and measuring or walking them takes minutes.

Trace each find back to a call of the record. Found one: it joins the inventory. None: it belongs to someone else.

Done when each find is in the inventory or marked as someone else's.

## 3. Save what matters

Before a trace goes, look at what it holds. These wait for the user's answer, all in one question:

- commits or changes that exist nowhere else and could belong to the work. An attempt the session dropped, with its outcome already told, is a plain trace
- a file the session made and the user has edited since, or a change mixed with theirs in the same file
- a result the user has not seen, such as the answer a prototype gave: put it in your message, and the prototype can go
- a server or a page the user was told to try, when they have not answered yet
- a tool the session installed that something else now relies on

Done when nothing left to remove holds something the user would miss.

## 4. Remove

Aim at each trace by its exact path, process number or name, and check it is still the one of the record right before: process numbers and ports get reused. Broad commands, such as `git clean`, `killall`, `docker prune` or a wildcard in a temporary folder, reach other people's things.

Go in this order, since each step frees the next:

1. Stop what runs, children included, the normal way first.
2. Close the tabs and the browsers.
3. Take the leftover code out of the work. When that changes the diff, run the project's checks again, and ship the change by the Git rules of the project and the user.
4. Remove the files, then the worktrees, the stashes and the branches that are merged or were dropped, through Git.
5. Uninstall with the tool that installed.
6. Put back each setting, service and branch the session changed, at the value the record shows.

What the host application manages, such as the folder this session runs in, its transcript and its thread, stays with it. So do the shared caches and logs that a tool trims on its own, such as a package store.

Done when every trace is gone or has the reason it stays.

## 5. Check

Run step 2 again. Then confirm the work is intact: the commits are pushed or where the user wants them, the requested files are there, the checks that passed still pass if the code moved.

Last, remove the files this skill wrote.

Done when the second look finds no trace of the session, and the work is whole.

## 6. Report

A few lines, in the user's language:

- the work that stays, and where
- what was removed or put back, grouped by kind
- what stays although the session made it, with the reason and what would let it go, such as a branch waiting for its merge
- what you found without proof, with its path or its process, so the user can decide
- what the session left outside this computer, such as a preview deployment or a test row in a remote database: name it, and leave it there
