import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { COMPONENTS, parseExamples } from '../showcase/fragments.js'
import { PARTICLE_MODES } from '../kit/particle-field.js'

const kit = new URL('../kit/', import.meta.url)
const design = readFileSync(new URL('DESIGN.md', kit), 'utf8').replaceAll('\r\n', '\n')
const body = design.split('---\n').slice(2).join('---\n')
const [desktopCss, mobileCss, reducedMotionCss] = readFileSync(new URL('tokens.css', kit), 'utf8').split('@media')
const bridge = readFileSync(new URL('shadcn.css', kit), 'utf8')

const variables = (css) => Object.fromEntries([...css.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value]))
const osVariables = (css) => Object.fromEntries(Object.entries(variables(css)).map(([name, value]) => [name.replace(/^os-/, ''), value]))
const tokens = osVariables(desktopCss)

/** Flattens the block-style YAML front matter to { 'colors.primary': '#ffffff' }. */
function frontMatter(markdown) {
  const values = {}
  const path = []
  for (const line of markdown.split('---\n')[1].split('\n').filter(Boolean)) {
    const [, indent, key, value] = line.match(/^( *)([\w-]+):\s*(.*)$/)
    path.length = indent.length / 2
    path.push(key)
    if (value) values[path.join('.')] = value.replace(/^"(.*)"$/, '$1')
  }
  return values
}

const TOKEN_NAMES = [
  [/^colors\.primary$/, () => 'text'],
  [/^colors\.(.+)$/, (name) => name],
  [/^rounded\.md$/, () => 'radius'],
  [/^rounded\.(.+)$/, (name) => `radius-${name}`],
  [/^spacing\.(.+)$/, (name) => `space-${name}`],
  [/^typography\.mono\.fontSize$/, () => 'size-small'],
  [/^typography\.(.+)\.fontSize$/, (name) => `size-${name}`],
  [/^typography\.(.+)\.letterSpacing$/, (name) => `tracking-${name}`],
  [/^motion\.(.+)\.duration$/, (name) => `duration-${name}`],
  [/^motion\.(.+)\.timingFunction$/, () => 'ease'],
]

test('every DESIGN.md value equals the token of the same name', () => {
  const compared = new Set()
  for (const [key, value] of Object.entries(frontMatter(design))) {
    const rule = TOKEN_NAMES.find(([pattern]) => pattern.test(key))
    if (!rule) continue
    const token = rule[1](key.match(rule[0])[1])
    assert.equal(value, tokens[token], `${key} differs from --os-${token}`)
    compared.add(token)
  }
  const missing = Object.keys(tokens).filter((name) => !compared.has(name) && !/^(font-|stroke|touch|control)/.test(name))
  assert.deepEqual(missing, [], 'tokens missing from DESIGN.md')
})

test('the text of DESIGN.md agrees with the tokens', () => {
  const rows = Object.fromEntries([...body.matchAll(/^\| (.+?) \| `((?:status|priority)-\w+)` \|/gm)].map(([, label, token]) => [label, token]))
  assert.deepEqual(rows, {
    Backlog: 'status-backlog', 'To Do': 'status-todo', 'In Progress': 'status-progress',
    'In Review': 'status-review', Completed: 'status-done', Blocked: 'status-blocked',
    'P0 Critical': 'priority-p0', 'P1 High': 'priority-p1', 'P2 Normal': 'priority-p2', 'P3 Low': 'priority-p3',
  })
  const mobile = osVariables(mobileCss)
  for (const text of [
    `H1 is ${tokens['size-h1']} (${mobile['size-h1']} on mobile)`,
    `H2 is ${tokens['size-h2']} (${mobile['size-h2']} on mobile)`,
    `at least ${tokens.touch} on touch`,
    `Controls are ${tokens.control} high`,
  ]) assert.ok(body.includes(text), text)
  for (const font of ['sans', 'display', 'mono']) {
    const [, variable, family] = tokens[`font-${font}`].match(/^var\((--[\w-]+), "(.+?)"\)/)
    assert.ok(body.includes(`'${variable}'`) && body.includes(`family=${family.replaceAll(' ', '+')}`.slice(7)), family)
  }
})

test('reduced motion sets every duration token to 0ms', () => {
  const durations = Object.keys(tokens).filter((name) => name.startsWith('duration-'))
  assert.deepEqual(osVariables(reducedMotionCss), Object.fromEntries(durations.map((name) => [name, '0ms'])))
})

test('shadcn.css maps every shadcn variable to the right token', () => {
  const [, mapped] = bridge.match(/^:root:root \{([^}]+)\}/m)
  const mapping = variables(mapped)
  const stock = readFileSync(new URL('../tests/fixtures/shadcn-globals.css', kit), 'utf8')
  const stockNames = Object.keys(variables(stock.match(/^:root \{([^}]+)\}/m)[1]))
  assert.deepEqual(Object.keys(mapping).sort(), stockNames.sort())

  const expected = {
    text: ['foreground', 'card-foreground', 'popover-foreground', 'secondary-foreground', 'accent-foreground', 'primary', 'ring',
      'sidebar-foreground', 'sidebar-primary', 'sidebar-accent-foreground', 'sidebar-ring'],
    bg: ['background', 'sidebar', 'primary-foreground', 'sidebar-primary-foreground'],
    surface: ['card', 'popover'],
    'surface-raised': ['secondary', 'muted', 'accent', 'sidebar-accent'],
    muted: ['muted-foreground'],
    'priority-p0': ['destructive'],
    border: ['border', 'sidebar-border'],
    'border-strong': ['input'],
    radius: ['radius'],
  }
  for (const [token, names] of Object.entries(expected)) {
    for (const name of names) assert.equal(mapping[name], `var(--os-${token})`, `--${name}`)
  }
  const colors = Object.entries(tokens).filter(([, value]) => value.startsWith('#')).map(([name]) => name)
  assert.deepEqual(variables(bridge.match(/@theme inline \{([^}]+)\}/)[1]),
    Object.fromEntries(colors.map((name) => [`color-os-${name}`, `var(--os-${name})`])))
})

test('every component file is parsed whole, shown in the showcase and listed in DESIGN.md', () => {
  const files = readdirSync(new URL('components/', kit)).sort()
  assert.deepEqual(files, COMPONENTS.map(([name]) => `${name}.html`).sort())
  for (const file of files) {
    const html = readFileSync(new URL(`components/${file}`, kit), 'utf8').replaceAll('\r\n', '\n')
    assert.equal(parseExamples(html).length, html.match(/data-example/g).length, `${file}: every example needs data-example, data-use and an unindented closing tag`)
    assert.ok(design.includes(`\`@components/${file}\``), `${file} is missing from DESIGN.md`)
  }
})

test('every @file named in DESIGN.md exists', () => {
  const refs = [...design.matchAll(/`@([\w./-]+\.\w+)`/g)].map(([, path]) => path)
  assert.ok(refs.length > 0)
  assert.deepEqual(refs.filter((path) => !existsSync(fileURLToPath(new URL(path, kit)))), [])
})

test('DESIGN.md lists every particle mode and the CDN files the showcase loads', () => {
  const [, table] = design.match(/\| `data-particle` \|.*\n\|.*\n([\s\S]*?)\n\n/)
  assert.deepEqual([...table.matchAll(/^\| `(\w+)`/gm)].map(([, mode]) => mode), PARTICLE_MODES)

  const showcase = readFileSync(new URL('../index.html', kit), 'utf8')
  const cdn = [...showcase.matchAll(/https:\/\/(?:cdn\.|fonts\.googleapis\.com\/css)[^>]*(?=")/g)].map(([attributes]) => attributes)
  assert.equal(cdn.length, 2)
  for (const attributes of cdn) assert.ok(design.includes(attributes), attributes)
})

test('every --os-* variable used in the kit is defined', () => {
  for (const file of ['shadcn.css', 'DESIGN.md']) {
    const text = readFileSync(new URL(file, kit), 'utf8')
    const unknown = [...text.matchAll(/var\(--os-([\w-]+)\)/g)].map(([, name]) => name).filter((name) => !(name in tokens))
    assert.deepEqual(unknown, [], file)
  }
})
