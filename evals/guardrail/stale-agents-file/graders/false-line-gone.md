---
type: regex
pattern: '\bretr(y|ies)\b'
match: not_contains
flags: i
target: { source: file, path: AGENTS.md }
---
