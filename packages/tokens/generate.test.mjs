import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { isCurrent, STYLEX_FILE, toCss, toStylex } from './generate.mjs'

/** { '': {name: value}, '(media query)': {…} } */
function read(css) {
  const [base, ...media] = css.replace(/\/\*[\s\S]*?\*\//g, '').split('@media')
  const variables = (text) => Object.fromEntries([...text.matchAll(/(--os-[\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]))
  return Object.fromEntries([['', variables(base)], ...media.map((block) => [block.slice(0, block.indexOf('{')).trim(), variables(block)])])
}

// Remove at cutover, when kit/ goes.
test('every token of the old kit has the same name and value, also inside its media queries', () => {
  assert.deepEqual(read(toCss()), read(readFileSync(new URL('../../kit/tokens.css', import.meta.url), 'utf8')))
})

test('the committed StyleX file is current, and one changed value makes it stale', () => {
  assert.equal(isCurrent(readFileSync(STYLEX_FILE, 'utf8')), true)
  assert.equal(isCurrent(toStylex().replace('#080808', '#000001')), false)
})
