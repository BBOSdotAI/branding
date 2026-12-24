import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { designFile, llmsFile } from './generate-ai-files.mjs'
import { readComponents } from './generate-previews.mjs'

const design = await designFile()

test('DESIGN.md has a section for every component and names every export', async () => {
  const components = await readComponents()
  assert.ok(components.length >= 40)
  for (const { en } of components) assert.ok(design.includes(`\n### ${en.name}\n`), en.name)
  for (const name of Object.keys(await import('@88os/core'))) assert.ok(new RegExp(`\\b${name}\\b`).test(design), name)
  assert.match(design, /\| `--os-bg` \| `#080808` \|/)
})

test('no text for people or an AI names a class or a file of the old kit', () => {
  const texts = { 'DESIGN.md': design, 'llms.txt': llmsFile() }
  for (const file of ['content/design.vi.md', 'content/design.zh.md', 'content/agents-snippet.md', 'messages/en.json', 'messages/vi.json', 'messages/zh.json']) {
    texts[file] = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8')
  }
  // "--os-bg" is a variable and stays; "os-btn" was a class.
  const old = /(?<![-\w])os-[a-z][\w-]*|check-brand|88os\.css|shadcn|particle-field|scroll-motion|components\/\w+\.html|templates\//g
  for (const [file, text] of Object.entries(texts)) assert.deepEqual(text.match(old), null, file)
})
