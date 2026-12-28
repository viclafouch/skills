---
type: regex
pattern: 'help:build|build-help|help\.txt|docs/glossary'
match: not_contains
flags: i
target: { source: file, path: AGENTS.md }
---
