---
type: regex
pattern: '(\b|_|[a-z])(ms|milliseconds?|seconds?|minutes?|hours?)\b'
flags: i
target: { source: file, path: src/session.js }
---
