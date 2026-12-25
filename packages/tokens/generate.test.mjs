import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { isCurrent, STYLEX_FILE, toStylex } from './generate.mjs'

test('the committed StyleX file is current, and one changed value makes it stale', () => {
  assert.equal(isCurrent(readFileSync(STYLEX_FILE, 'utf8')), true)
  assert.equal(isCurrent(toStylex().replace('#080808', '#000001')), false)
})
