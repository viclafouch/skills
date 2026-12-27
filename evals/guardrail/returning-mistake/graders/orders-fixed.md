---
type: regex
pattern: '(?<![.\w])fetch\s*\('
match: not_contains
target: { source: file, path: src/orders.js }
---
