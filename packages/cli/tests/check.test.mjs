import assert from 'node:assert/strict'
import { test } from 'node:test'
import { run } from './run-cli.mjs'

test('scans the current folder by default, skips node_modules, exits 0 when clean', () => {
  const { status, stdout } = run(['check'], {
    'app/layout.tsx': "import '@88os/core/styles.css'",
    'app/page.tsx': "import { Button } from '@88os/core'",
    'node_modules/b.css': '.x { color: #fff; }',
  })
  assert.equal(status, 0, stdout)
  assert.match(stdout, /88os check \d+\.\d+\.\d+: 2 files, 0 errors/)
})

test('exits 1 on an error and names the file and the line', () => {
  const { status, stdout } = run(['check'], { 'app/a.css': '.x { color: #fff; }' })
  assert.equal(status, 1)
  assert.match(stdout, /app[\\/]a\.css:1 +error +raw-color/)
})

test('the package is used and its stylesheet is never imported', () => {
  for (const source of ["import { Button } from '@88os/core'", "import { Button } from '@88os/core/button'"]) {
    const { status, stdout } = run(['check'], { 'app/page.tsx': `\n${source}` })
    assert.equal(status, 1)
    assert.match(stdout, /app[\\/]page\.tsx:2 +error +styles-not-loaded +no file imports @88os\/core\/styles\.css/)
  }
  assert.equal(run(['check'], { 'app/page.tsx': "import { Button } from '@88os/core'", 'app/globals.css': "@import '@88os/core/styles.css';" }).status, 0)
})

test('the current folder given as a path is not a partial scan', () => {
  for (const path of ['.', './', 'app/..']) {
    const { status, stdout } = run(['check', path], { 'app/page.tsx': "import { Button } from '@88os/core'" })
    assert.equal(status, 1, path)
    assert.match(stdout, /app[\\/]page\.tsx:1 +error +styles-not-loaded/, path)
  }
})

test('a partial scan does not ask for a stylesheet it cannot see', () => {
  const { status, stdout } = run(['check', 'app/page.tsx'], { 'app/page.tsx': "import { Button } from '@88os/core'" })
  assert.equal(status, 0, stdout)
})

test('fails instead of passing when there is nothing to scan', () => {
  const { status, stdout } = run(['check', 'missing'])
  assert.equal(status, 1)
  assert.match(stdout, /not found: missing/)
})
