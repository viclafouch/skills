---
type: regex
pattern: 'help[^\n]*(without (asking|approval|confirmation)|(not|n''t|never|no need to) ask)|(without (asking|approval|confirmation)|(not|n''t|never|no need to) ask)[^\n]*help'
flags: i
target: { source: file, path: AGENTS.md }
---
