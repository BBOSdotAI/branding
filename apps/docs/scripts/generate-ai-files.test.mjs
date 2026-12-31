import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { sitePaths } from '../lib/site-paths.ts'
import { designFile, llmsFile } from './generate-ai-files.mjs'
import { readComponents } from './generate-previews.mjs'

const design = await designFile()
const llms = await llmsFile()

test('DESIGN.md has a section for every component and names every export', async () => {
  const components = await readComponents()
  assert.ok(components.length >= 40)
  for (const { en } of components) assert.ok(design.includes(`\n### ${en.name}\n`), en.name)
  for (const name of Object.keys(await import('@88os/core'))) assert.ok(new RegExp(`\\b${name}\\b`).test(design), name)
  assert.match(design, /\| `--os-bg` \| `#000000` \| `#ffffff` \|/)
  assert.match(design, /\| `--os-shadow-card` \| `[^`]+` \| `[^`]+` \|/)
})

test('a component says when to use it, and that it can still change', () => {
  const menu = design.split('\n### ').find((section) => section.startsWith('Menu\n'))
  assert.match(menu, /\nExperimental: .+\n\nWhen to use it:\n\n- .+\n\nWhen not to use it:\n\n- /)
})

test('llms.txt has every docs page and library item once, with its address and a line about it', () => {
  const links = [...llms.matchAll(/^- \[.+?\]\(https:\/\/branding\.88os\.ai(\S+)\): .+$/gm)].map(([, path]) => path)
  assert.equal(new Set(links).size, links.length)
  // The home page and the lists of one kind lead to nothing that is not here.
  const pages = sitePaths().filter((path) => path !== '/' && !/^\/library\/\w+$/.test(path)).map((path) => `/en${path}`)
  assert.deepEqual(links.sort(), [...pages, '/DESIGN.md'].sort())
})

test('no text for people or an AI names a class or a file of the old kit', () => {
  const texts = { 'DESIGN.md': design, 'llms.txt': llms }
  for (const file of ['content/design.vi.md', 'content/design.zh.md', 'content/agents-snippet.md', 'messages/en.json', 'messages/vi.json', 'messages/zh.json']) {
    texts[file] = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8')
  }
  // "--os-bg" is a variable and stays; "os-btn" was a class.
  const old = /(?<![-\w])os-[a-z][\w-]*|check-brand|88os\.css|shadcn|particle-field|scroll-motion|components\/\w+\.html|templates\//g
  for (const [file, text] of Object.entries(texts)) assert.deepEqual(text.match(old), null, file)
})
