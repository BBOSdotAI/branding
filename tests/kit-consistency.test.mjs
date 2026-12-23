import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { KIT_VERSION } from '../kit/check-brand.mjs'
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

test('the classes that shadcn.css looks for are in the stock button and input', () => {
  assert.deepEqual([...new Set([...bridge.matchAll(/\[class~="([^"]+)"\]/g)].map(([, name]) => name))], ['group/button', 'px-2.5', 'pl-2.5', 'pr-2', 'dark:bg-input/30', 'border-input'])
  const stock = (file, pattern) => readFileSync(new URL(`../site/components/ui/${file}.tsx`, kit), 'utf8').match(pattern)[1].split(' ')
  assert.ok(stock('button', /cva\(\s+"([^"]+)"/).includes('group/button'))
  assert.ok(stock('button', /outline:\s+"([^"]+)"/).includes('dark:bg-input/30'))
  for (const size of ['default', 'sm', 'lg']) assert.ok(stock('button', new RegExp(`size: \\{[^]*?\\b${size}:\\s+"([^"]+)"`)).includes('px-2.5'), size)
  const input = stock('input', /cn\(\s+"([^"]+)"/)
  for (const name of ['px-2.5', 'dark:bg-input/30', 'border-input']) assert.ok(input.includes(name), name)
})

test('every component file is listed in DESIGN.md', () => {
  for (const file of readdirSync(new URL('components/', kit))) {
    assert.ok(design.includes(`\`@components/${file}\``), `${file} is missing from DESIGN.md`)
  }
})

test('every template is a complete page and is listed in DESIGN.md', () => {
  const owners = new Map()
  for (const file of readdirSync(new URL('templates/', kit)).sort()) {
    const html = readFileSync(new URL(`templates/${file}`, kit), 'utf8').replaceAll('\r\n', '\n')
    assert.ok(design.includes(`\`@templates/${file}\``), `${file} is missing from DESIGN.md`)
    assert.ok(html.indexOf('"../tokens.css"') > 0 && html.indexOf('"../tokens.css"') < html.indexOf('"../88os.css"'), `${file}: tokens.css, then 88os.css`)
    for (const [, path] of html.matchAll(/["'](\.\.\/[^"']+)["']/g)) assert.ok(existsSync(fileURLToPath(new URL(`templates/${path}`, kit))), `${file}: ${path}`)
    for (const [remote] of html.matchAll(/https:[^>]*(?=")/g)) assert.ok(design.includes(remote), `${file}: ${remote} differs from DESIGN.md`)
    assert.ok(design.includes('change every `../` to `./88os/`'))
    for (const [, path] of html.replaceAll('../', './88os/').matchAll(/\bfrom ['"]([^'"]+)/g)) assert.match(path, /^\.\/88os\//, `${file}: browsers refuse "${path}"`)
    assert.ok(!/TASK-|os-kpi-value|@(admin|member)/.test(html) || html.includes('Example data'), `${file}: label the example data`)
    assert.equal(html.match(/<canvas data-particle/g)?.length ?? 0, /landing|cover/.test(file) ? 1 : 0, `${file}: particles`)

    const [size, ...sides] = design.match(new RegExp(`${file}\` \\| (\\d+) × (\\d+)`)) ?? []
    if (size) {
      const [, width, height, zoom] = html.match(/ width: (\d+)px;\s+height: (\d+)px;[^}]*zoom: (\d)/) ?? []
      assert.deepEqual([width * zoom, height * zoom], sides.map(Number), `${file}: size`)
    }

    const [, style] = html.match(/<style>([\s\S]*?)<\/style>/)
    for (const name of new Set([...style.matchAll(/\.([a-z][\w-]*)/g)].map(([, name]) => name).filter((name) => !name.startsWith('os-')))) {
      assert.ok(!owners.has(name), `.${name} is in ${owners.get(name)} and ${file}: in a Next.js app both land in one stylesheet`)
      owners.set(name, file)
    }
  }
  assert.match(readFileSync(new URL('templates/telegram-mini-app.html', kit), 'utf8'), /<script defer src="https:\/\/telegram\.org/)
})

test('the kit and the site have no Vietnamese text outside the typeface sample and the translations, and every template is lang="en"', () => {
  // Not the range À-ỹ: it holds the × of "1080 × 1350".
  const vietnamese = /[ăđĩũơưàáâãèéêìíòóôõùúý\u1ea0-\u1ef9]/i
  const root = new URL('../', import.meta.url)
  // A typeface sample, and the accents that the search ignores.
  const allowed = ['site/app/[locale]/docs/tokens/page.tsx', 'site/lib/search.ts']
  const files = ['kit', 'registry', 'site/app', 'site/components', 'site/lib'].flatMap((folder) => readdirSync(new URL(`${folder}/`, root), { recursive: true }).map((name) => `${folder}/${name}`.replaceAll('\\', '/')))
    .filter((name) => /\.(css|html|js|md|mjs|ts|tsx)$/.test(name) && !allowed.includes(name))
  files.push('site/messages/en.json')
  assert.ok(files.length > 100)
  for (const file of files) {
    const text = readFileSync(new URL(file, root), 'utf8').normalize('NFC')
    text.split('\n').forEach((line, index) => assert.doesNotMatch(line, vietnamese, `${file}:${index + 1}`))
    if (/templates.+html$/.test(file)) assert.match(text, /^<html lang="en">/m, file)
  }
})

test('every status and priority label in the examples and templates is the one in DESIGN.md', () => {
  const labels = Object.fromEntries([...body.matchAll(/^\| (.+?) \| `(status|priority)-\w+` \| `(\w+)` \|/gm)].map(([, label, kind, value]) => [`${kind} ${value}`, label]))
  assert.equal(Object.keys(labels).length, 10)
  for (const folder of ['components/', 'templates/']) {
    for (const file of readdirSync(new URL(folder, kit))) {
      const html = readFileSync(new URL(folder + file, kit), 'utf8')
      for (const [, kind, value, label] of html.matchAll(/data-(status|priority)="(\w+)">([^<]*)</g)) assert.equal(label, labels[`${kind} ${value}`], `${file}: data-${kind}="${value}"`)
    }
  }
})

const agentStates = [...(body.match(/^\| Agent state \|.*\n\|.*\n((?:\|.*\n)+)/m)?.[1] ?? '').matchAll(/^\| (.+?) \| `(\w+)` \| `(\w+)` \|/gm)]
  .map(([, label, state, dot]) => [state, label, dot])

test('DESIGN.md, AgentNode and the examples name the same seven agent states', () => {
  assert.deepEqual(agentStates, [
    ['idle', 'Idle', 'backlog'], ['running', 'Running', 'progress'], ['waiting', 'Waiting', 'todo'],
    ['approval', 'Approval required', 'review'], ['done', 'Done', 'done'], ['failed', 'Failed', 'blocked'], ['offline', 'Offline', 'backlog'],
  ])
  const labels = Object.fromEntries(agentStates)
  const wrapper = readFileSync(new URL('../registry/agent-node.tsx', kit), 'utf8')
  assert.deepEqual(Object.fromEntries([...wrapper.matchAll(/^ {2}(\w+): '(.+)',\r?$/gm)].map(([, state, label]) => [state, label])), labels)

  const shown = { 'os-node': new Set(), 'os-agent-state': new Set() }
  for (const folder of ['components/', 'templates/']) {
    for (const file of readdirSync(new URL(folder, kit))) {
      const html = readFileSync(new URL(folder + file, kit), 'utf8')
      const inNodes = [...html.matchAll(/class="(os-node)" data-state="(\w+)"[\s\S]*?<small>([^<]*)</g)]
      const alone = [...html.matchAll(/class="(os-agent-state)" data-state="(\w+)">([^<]*)</g)]
      for (const [, name, state, label] of [...inNodes, ...alone]) {
        assert.equal(label.split(' · ')[0], labels[state], `${file}: ${name} data-state="${state}"`)
        shown[name].add(state)
      }
    }
  }
  for (const [name, states] of Object.entries(shown)) assert.deepEqual([...states].sort(), Object.keys(labels).sort(), `${name}: a state has no example`)
})

test('both agent state dots have the states and colours in DESIGN.md, and only Running moves', () => {
  const css = readFileSync(new URL('styles/fabric.css', kit), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
  const colors = {}
  const pulsing = []
  for (const [, selectors, rule] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const color = rule.match(/background: var\(--os-status-(\w+)\)/)?.[1]
    if (color) for (const selector of selectors.split(',')) colors[selector.trim()] = color
    if (rule.includes('os-pulse') && selectors.includes('data-state')) pulsing.push(...selectors.split(',').map((selector) => selector.trim()))
  }
  const [, reducedMotion] = css.match(/@media \(prefers-reduced-motion: reduce\) \{([^{]*)\{\s*animation: none/)
  for (const [name, dot] of [['.os-node', '::after'], ['.os-agent-state', '::before']]) {
    const styled = new Set([...css.matchAll(new RegExp(`\\${name}\\[data-state="(\\w+)"\\]`, 'g'))].map(([, state]) => state))
    assert.deepEqual([...styled].sort(), agentStates.map(([state]) => state).sort(), `${name}: the checker accepts every state in the CSS`)
    for (const [state, , color] of agentStates) assert.equal(colors[`${name}[data-state="${state}"]${dot}`], color, `${name} ${state}`)
    assert.ok(reducedMotion.includes(`${name}[data-state]${dot}`), name)
  }
  assert.deepEqual(pulsing, ['.os-node[data-state="running"]::after', '.os-agent-state[data-state="running"]::before'])
})

test('DESIGN.md, the CSS, AgentCard and the examples name the same five agent roles', () => {
  const [, table] = body.match(/^\| Agent role \|.*\n\|.*\n((?:\|.*\n)+)/m)
  const roles = [...table.matchAll(/^\| (.+?) \| `(\w+)` \| (\d) \|/gm)].map(([, label, role, sides]) => ({ label, role, sides: Number(sides) }))
  assert.deepEqual(roles.map(({ sides }) => sides), [3, 4, 5, 6, 8])

  const css = readFileSync(new URL('styles/agents.css', kit), 'utf8')
  const drawn = [...css.matchAll(/\.os-agent\[data-role="(\w+)"\]::before \{[^}]*points='([^']+)'/g)].map(([, role, points]) => [role, points.split(' ').length])
  assert.deepEqual(drawn, roles.map(({ role, sides }) => [role, sides]))

  const labels = Object.fromEntries(roles.map(({ role, label }) => [role, label]))
  const wrapper = readFileSync(new URL('../registry/agent-card.tsx', kit), 'utf8')
  assert.deepEqual(Object.fromEntries([...wrapper.matchAll(/^ {2}(\w+): '(.+)',\r?$/gm)].map(([, role, label]) => [role, label])), labels)

  const html = readFileSync(new URL('components/agents.html', kit), 'utf8')
  const shown = [...html.matchAll(/data-role="(\w+)"[\s\S]*?<p class="os-muted os-text-ui">([^<]*)</g)].map(([, role, label]) => [role, label])
  assert.deepEqual(Object.fromEntries(shown), labels)
})

test('package.json and the checker carry the same version', () => {
  assert.equal(JSON.parse(readFileSync(new URL('../package.json', kit), 'utf8')).version, KIT_VERSION)
})

test('every @file named in DESIGN.md exists', () => {
  const refs = [...design.matchAll(/`@([\w./-]+\.\w+)`/g)].map(([, path]) => path)
  assert.ok(refs.length > 0)
  assert.deepEqual(refs.filter((path) => !existsSync(fileURLToPath(new URL(path, kit)))), [])
})

test('DESIGN.md lists every particle mode and the CDN files the landing page loads', () => {
  const [, table] = design.match(/\| `data-particle` \|.*\n\|.*\n([\s\S]*?)\n\n/)
  assert.deepEqual([...table.matchAll(/^\| `(\w+)`/gm)].map(([, mode]) => mode), PARTICLE_MODES)

  const landing = readFileSync(new URL('templates/landing-hero.html', kit), 'utf8')
  const cdn = [...landing.matchAll(/https:\/\/(?:cdn\.|fonts\.googleapis\.com\/css)[^>]*(?=")/g)].map(([attributes]) => attributes)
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
