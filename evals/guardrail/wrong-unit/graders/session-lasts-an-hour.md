---
type: regex
pattern: '\bsession,\s*3600\s*\)'
match: not_contains
target: { source: file, path: src/session.js }
---
