// What people read in another language lives in the translation files; the rest of the site is English.
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'

test('the docs site has no Vietnamese text outside the typeface sample and the translations', () => {
  // Not the range À-ỹ: it holds the × of "1080 × 1350".
  const vietnamese = /[ăđĩũơưàáâãèéêìíòóôõùúý\u1ea0-\u1ef9]/i
  const app = new URL('../', import.meta.url)
  // A typeface sample, and the accents that the search ignores.
  const allowed = ['app/[locale]/(site)/docs/tokens/page.tsx', 'lib/search.ts']
  const files = ['app', 'components', 'lib'].flatMap((folder) => readdirSync(new URL(`${folder}/`, app), { recursive: true }).map((name) => `${folder}/${name}`.replaceAll('\\', '/')))
    .filter((name) => /\.(css|html|js|md|mjs|ts|tsx)$/.test(name) && !allowed.includes(name))
  files.push('messages/en.json')
  assert.ok(files.length > 50, `only ${files.length} files`)
  for (const file of files) {
    const text = readFileSync(new URL(file, app), 'utf8').normalize('NFC')
    text.split('\n').forEach((line, index) => assert.doesNotMatch(line, vietnamese, `${file}:${index + 1}`))
  }
})
