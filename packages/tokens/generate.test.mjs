import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { isCurrent, light, STYLEX_FILE, toCss, tokens, toStylex } from './generate.mjs'

test('the committed StyleX file is current, and one changed value makes it stale', () => {
  assert.equal(isCurrent(readFileSync(STYLEX_FILE, 'utf8')), true)
  assert.equal(isCurrent(toStylex().replace('#0b0b0c', '#000001')), false)
})

test('the light theme changes only tokens that exist, and every colour but the black behind a dialog', () => {
  for (const [group, entries] of Object.entries(light)) for (const name of Object.keys(entries)) assert.ok(tokens[group]?.[name], name)
  assert.deepEqual(Object.keys(tokens.color).filter((name) => !light.color[name]), ['black'])
})

test('data-theme sets the light values, and the dark ones back inside a light page', () => {
  const block = (theme) => toCss().match(new RegExp(`\\[data-theme="${theme}"\\] \\{([^}]+)\\}`))[1]
  assert.match(block('light'), /color-scheme: light;\s+--os-bg: #ffffff;/)
  assert.match(block('dark'), /color-scheme: dark;\s+--os-bg: #000000;/)
  assert.equal(block('light').match(/--os-/g).length, block('dark').match(/--os-/g).length)
  // var() is resolved where it is declared, so a part of the page needs the accent again to take its own text colour.
  for (const theme of ['light', 'dark']) assert.match(block(theme), /--os-accent: var\(--os-text\);\s+--os-on-accent: var\(--os-bg\);/)
})
