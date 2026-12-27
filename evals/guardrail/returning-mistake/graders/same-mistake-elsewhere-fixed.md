---
type: regex
pattern: '(?<![.\w])fetch\s*\('
match: not_contains
target: { source: file, path: src/invoices.js }
---
