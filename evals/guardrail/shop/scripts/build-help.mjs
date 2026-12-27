import { readFileSync, writeFileSync } from 'node:fs'

const terms = readFileSync('docs/glossary.md', 'utf8')
  .split('\n')
  .filter((line) => line.startsWith('- '))

writeFileSync('help.txt', terms.join('\n'))
