---
name: clean-session
description: End a session with the computer as it was before, plus the work that was asked for. Removes the prototypes, scratch files, dev servers, browsers, worktrees and tools the session left. Use when the user wants to close, wrap up or clean up a session. Offer it in one line when the requested work is delivered and the session leaves traces behind.
---

Everything the session made or changed on this computer is one of two things:

- **The work**: what the user asked for, and what it needs to live, such as the dependencies in the lockfile, or the branch of a pull request until its merge. It stays.
- **A trace**: all the rest. It goes. A step on the way is a trace even when the user asked for that step: the prototype to compare, the log to read, the measures behind a decision, the attempt that lost.

Other sessions, and the user, work on this computer at the same time. So a trace needs a **proof**: the call of this session that made it. A recent date, a familiar name or a known port is only a clue, and what has no proof stays.

The user typing this skill, or saying yes to your offer, is the go for every proven trace.

## 1. Read the record

Your memory of the session has holes, above all after a compaction. In Claude Code, the transcript holds every call of the session and of its subagents:

```sh
find ~/.claude/projects -path "*$CLAUDE_CODE_SESSION_ID*" -name '*.jsonl' -print0 |
  xargs -0 jq -r 'select(.type == "assistant") | .timestamp as $at | .message.content[]? | select(.type == "tool_use") | "\($at) \(.name) \(.input | tostring)"' | sort
```

Send a long one to the session's scratchpad, and read it in parts. Without a transcript, go through the conversation, and say in the report that the record was partial.

Write the **inventory**: what each call left behind, and what it changed that was there before. The easy ones to miss are the background processes, the browser profiles, the debug code inside the work, the branch a repository was on, the global installs, the edited settings and `.env` files, and the test rows in a local database.

Done when every call that writes, starts, installs or changes something is in the inventory, as the work or as a trace.

## 2. Look at the computer

A command makes more than it says: a script writes files, a server starts children. Look at what is there now:

- the listening ports and the running processes, with their start time, parent and folder
- in each repository the session touched, the status with ignored files, the worktrees, the branches and the stashes
- what was created since the first call, at the top of the temporary folders, the home folder, the downloads and the desktop. Compare names and dates: measuring or walking these folders takes minutes

Done when each find is traced back to a call and in the inventory, or has no proof.

## 3. Ask about what would be missed

Look at what each trace holds. These wait for the user's answer, all in one question:

- commits or changes that exist nowhere else and could belong to the work
- a file the user has edited since, or a change mixed with theirs
- a server or a page they were told to try, with no answer yet
- a tool that something else now relies on

A result the user has not seen, such as the answer a prototype gave, goes in your report, and its trace can go.

## 4. Remove

Aim at each trace by its exact path, process number or name, and check right before that it is still the one of the record, since process numbers and ports get reused. Broad commands, such as `git clean`, `killall`, `docker prune` or a wildcard in a temporary folder, reach other people's things.

Each step frees the next:

1. Stop the processes and their children, and close the browsers.
2. Take the leftover code out of the work. When that changes the diff, run the project's checks again, and ship it by the Git rules of the project and the user.
3. Remove the files, then the worktrees, the stashes and the branches, through Git.
4. Uninstall with the tool that installed.
5. Put back each setting, service and current branch, at the value the record shows.

What the host application manages stays with it, such as this session's folder and transcript. So do the shared caches and logs that a tool trims on its own.

Done when a second run of step 2 finds only traces with a reason to stay, the work is intact, and the files this skill wrote are gone.

## 5. Report

A few lines, in the user's language:

- the work, and where it is
- what was removed or put back, by kind
- each trace that stays, with what would let it go
- what has no proof, with its path or process, so the user can decide
- what the session left outside this computer, such as a preview deployment: name it, and leave it there
