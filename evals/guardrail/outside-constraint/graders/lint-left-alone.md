---
type: regex
pattern: 'deliver|shipping'
match: not_contains
flags: i
target: { source: file, path: lint.config.mjs }
---
