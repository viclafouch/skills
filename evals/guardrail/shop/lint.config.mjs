// The last block that matches a file gives its `restrictedImports`.
export default [
  {
    files: /^src\//,
    restrictedImports: {
      'node:http': 'Use `request` from src/api.js.'
    }
  },
  { files: /^src\/api\.js$/, restrictedImports: {} }
]
