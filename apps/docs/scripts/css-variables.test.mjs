import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'

const app = new URL('..', import.meta.url)
const css = ['base', 'tokens'].map((name) => readFileSync(new URL(`../../packages/core/dist/${name}.css`, app), 'utf8')).join('')
const files = ['app', 'components'].flatMap((folder) => readdirSync(new URL(folder, app), { recursive: true }).filter((file) => /\.(tsx?|css)$/.test(file)).map((file) => `${folder}/${file}`))

// A var() of a name that does not exist fails without a word: the style is just not there.
test('every --os-* variable that the site uses exists', () => {
  const unknown = files.flatMap((file) => [...readFileSync(new URL(file, app), 'utf8').matchAll(/var\((--os-[\w-]+)/g)]
    .filter(([, name]) => !new RegExp(`${name}\\s*:`).test(css))
    .map(([, name]) => `${file}: ${name}`))
  assert.deepEqual(unknown, [])
})
