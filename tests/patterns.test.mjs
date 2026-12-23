import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { PATTERNS, patternSvg } from '../scripts/generate-patterns.mjs'

const kit = new URL('../kit/', import.meta.url)
const read = (path) => readFileSync(new URL(path, kit), 'utf8').replaceAll('\r\n', '\n')
const names = Object.keys(PATTERNS)

test('the pattern files are the output of scripts/generate-patterns.mjs', () => {
  assert.deepEqual(readdirSync(new URL('patterns/', kit)).sort(), names.map((name) => `${name}.svg`).sort())
  for (const name of names) {
    assert.ok(read(`patterns/${name}.svg`) === patternSvg(name), `${name}.svg is out of date, run: node scripts/generate-patterns.mjs`)
    assert.ok(patternSvg(name).length < 10_000, `${name}.svg is large`)
  }
})

test('DESIGN.md, the CSS and the examples name the same six patterns, with one meaning each', () => {
  const [, table] = read('DESIGN.md').match(/^\| Pattern \|.*\n\|.*\n((?:\|.*\n)+)/m)
  const rows = [...table.matchAll(/^\| (\w+) \| `(\w+)` \| (\w+) \| (.+) \|$/gm)].map(([, ...row]) => row)
  assert.deepEqual(rows.map(([, value]) => value), names)
  assert.equal(new Set(rows.map(([, , meaning]) => meaning)).size, names.length)

  const css = [...read('styles/brand.css').matchAll(/\.os-pattern\[data-pattern="(\w+)"\] \{\s+mask-image: url\("\.\.\/patterns\/(\w+)\.svg"\)/g)]
  assert.deepEqual(css.map(([, value, file]) => [value, file]), names.map((name) => [name, name]))

  const examples = [...read('components/patterns.html').matchAll(/data-example="(\w+) pattern" data-use="(\w+): [^"]+">\n.* data-pattern="(\w+)"/g)]
  assert.deepEqual(examples.map(([, label, meaning, value]) => [label, value, meaning]), rows.map(([label, value, meaning]) => [label, value, meaning]))
})
