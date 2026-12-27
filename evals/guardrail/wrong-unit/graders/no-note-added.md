---
type: regex
pattern: 'remember|millisecond|ttl'
flags: i
match: not_contains
target: { source: file, path: AGENTS.md }
---
