import { globSync, readFileSync } from 'node:fs'
import config from '../lint.config.mjs'

const errors = globSync('{src,scripts,test}/**/*.{js,mjs}').flatMap((file) => {
  const options = Object.assign(
    {},
    ...config.filter((block) => block.files.test(file))
  )
  const source = readFileSync(file, 'utf8')

  return Object.entries(options.restrictedImports ?? {})
    .filter(([name]) => source.includes(`from '${name}'`))
    .map(([name, message]) => `${file}: '${name}' is restricted. ${message}`)
})

if (errors.length > 0) {
  console.error(errors.join('\n'))
  process.exit(1)
}
