import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { PARTICLE_MODES } from '../kit/particle-field.js'
import { registry } from '../scripts/build-registry.mjs'

const root = new URL('../', import.meta.url)
const read = (path) => readFileSync(new URL(path, root), 'utf8').replaceAll('\r\n', '\n')
const list = (folder) => readdirSync(new URL(folder, root), { recursive: true }).map((name) => name.replaceAll('\\', '/'))
  .filter((name) => statSync(new URL(folder + name, root)).isFile())

const wrappers = list('registry/')
const design = read('kit/DESIGN.md')

for (const [name, kitPath] of [['88os', '../88os'], ['88os-src', '../../88os']]) {
  test(`r/${name}.json installs every kit file and wrapper as it is now`, () => {
    const item = JSON.parse(read(`r/${name}.json`))
    const expected = Object.fromEntries([
      ...list('kit/').map((file) => [`~/88os/${file}`, read(`kit/${file}`)]),
      ...wrappers.map((file) => [`@components/88os/${file}`, read(`registry/${file}`)]),
      ...['particle-field.js', 'particle-field.d.ts'].map((file) => [`@components/88os/${file}`, read(`kit/${file}`)]),
    ])
    const installed = Object.fromEntries(item.files.map(({ target, content }) => [target, content.replaceAll('\r\n', '\n')]))
    assert.deepEqual(Object.keys(installed).sort(), Object.keys(expected).sort(), 'run: npm run build:registry')
    for (const target in expected) assert.ok(installed[target] === expected[target], `${target} is out of date, run: npm run build:registry`)

    assert.equal(item.type, 'registry:theme', 'any other type leaves the project\'s own fonts and radius in place')
    assert.deepEqual(Object.keys(item.css), ['tokens.css', '88os.css', 'shadcn.css'].map((file) => `@import "${kitPath}/${file}"`))
    assert.match(item.docs, /agents-snippet\.md/)
  })
}

test('registry.json and r/ are built from the current script', () => {
  assert.deepEqual(JSON.parse(read('registry.json')), registry, 'run: npm run build:registry')
  for (const item of registry.items) {
    const { $schema, ...built } = JSON.parse(read(`r/${item.name}.json`))
    built.files = built.files.map(({ content, ...file }) => file)
    assert.deepEqual(built, item, 'run: npm run build:registry')
  }
})

test('DESIGN.md and the showcase install from the published registry', () => {
  for (const { name } of registry.items) {
    const command = `add ${registry.homepage}/r/${name}.json --yes --overwrite`
    assert.ok(design.includes(command) && read('showcase/pages.js').includes(command), command)
  }
})

test('the manual setup in DESIGN.md sets what the install command sets', () => {
  const { cssVars, css } = registry.items[0]
  for (const [name, value] of Object.entries(cssVars.theme)) assert.ok(design.includes(`\n--${name}: ${value};`), name)
  for (const line of Object.keys(css)) assert.ok(design.includes(`\n${line};`), line)
})

test('the wrappers say what DESIGN.md says', () => {
  const labels = Object.fromEntries([...design.matchAll(/^\| (.+?) \| `(?:status|priority)-\w+` \| `(\w+)` \|/gm)].map(([, label, value]) => [value, label]))
  const inCode = [...(read('registry/status-badge.tsx') + read('registry/priority-tag.tsx')).matchAll(/^ {2}(\w+): '(.+)',$/gm)].map(([, value, label]) => [value, label])
  assert.deepEqual(Object.fromEntries(inCode), labels)
  assert.deepEqual([...read('kit/particle-field.d.ts').match(/ParticleMode = (.+)/)[1].matchAll(/\w+/g)].map(([mode]) => mode), PARTICLE_MODES)
  for (const file of wrappers) {
    const [, component] = read(`registry/${file}`).match(/^export function (\w+)/m)
    assert.ok(design.includes(`<${component}`), `${component} is missing from DESIGN.md`)
  }
})
