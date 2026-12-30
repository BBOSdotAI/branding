import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { readComponents } from '../../../apps/docs/scripts/generate-previews.mjs'
import { RESOURCES } from '../resources/index.ts'
import { run } from './run-cli.mjs'

const components = await readComponents()

test('list names every component with docs, and --json gives the same as data', () => {
  const { status, stdout } = run(['list'])
  assert.equal(status, 0)
  for (const { en } of components) assert.match(stdout, new RegExp(`^  ${en.name} `, 'm'), en.name)
  assert.match(stdout, /dos-and-donts/)
  const json = JSON.parse(run(['list', '--json']).stdout)
  const kinds = (items) => items.map(({ name, kind }) => `${name}: ${kind}`).sort()
  assert.deepEqual(kinds(json.filter(({ delivery }) => delivery === 'package')), kinds(components.map(({ en }) => en)))
})

test('docs prints a component by name or folder, in any case', () => {
  for (const name of ['ApprovalCard', 'approval-card', 'approvalcard']) {
    const { status, stdout } = run(['docs', name])
    assert.equal(status, 0, stdout)
    assert.match(stdout, /^# ApprovalCard\n/)
    assert.match(stdout, /import \{ ApprovalCard[ ,}]/)
    assert.match(stdout, /\| `requestId` \|/)
  }
  for (const { en } of components) assert.equal(run(['docs', en.name]).status, 0, en.name)
})

test('docs prints a section of the design text and the tokens', () => {
  assert.match(run(['docs', 'colors']).stdout, /^## Colors\n/)
  assert.match(run(['docs', 'tokens']).stdout, /`--os-space-4`/)
  // The text speaks of one file with a component reference in it: here they are commands.
  assert.match(run(['docs', 'overview']).stdout, /"88os docs <Name>"/)
})

test('add copies a template into src/components, or into components without a src folder', () => {
  const read = ['src/components/login.tsx', 'src/components/login.css', 'components/login.tsx']
  const withSrc = run(['add', 'login'], { 'src/app/page.tsx': '' }, { read })
  assert.equal(withSrc.status, 0, withSrc.stdout)
  assert.deepEqual(Object.keys(withSrc.files), read.slice(0, 2))
  assert.equal(withSrc.files[read[0]], readFileSync(new URL('../resources/screens/login/login.tsx', import.meta.url), 'utf8'))
  assert.match(withSrc.stdout, /npm install @88os\/core/)
  assert.deepEqual(Object.keys(run(['add', 'Login'], {}, { read }).files), [read[2]])
  assert.deepEqual(Object.keys(run(['add', 'login', 'ui'], {}, { read: ['ui/login.tsx'] }).files), ['ui/login.tsx'])
})

test('add writes nothing when a file is already there, or the template does not exist', () => {
  const taken = run(['add', 'login'], { 'components/login.css': 'mine' }, { read: ['components/login.tsx', 'components/login.css'] })
  assert.equal(taken.status, 1)
  assert.deepEqual(taken.files, { 'components/login.css': 'mine' })
  for (const args of [['add'], ['add', 'signup']]) {
    const { status, stdout } = run(args)
    assert.equal(status, 1)
    assert.match(stdout, /There are: login, settings-form, task-dashboard, kanban-board/)
  }
})

test('add --print gives the source of both files and writes nothing', () => {
  for (const args of [['add', 'run-history', '--print'], ['add', '--print', 'Run-History', 'ui']]) {
    const { status, stdout, files } = run(args, {}, { read: ['components/run-history.tsx', 'ui/run-history.tsx'] })
    assert.equal(status, 0, stdout)
    assert.deepEqual(files, {})
    for (const type of ['tsx', 'css']) {
      const source = readFileSync(new URL(`../resources/screens/run-history/run-history.${type}`, import.meta.url), 'utf8')
      assert.ok(stdout.includes(`run-history.${type}\n\n\`\`\`${type}\n${source}\`\`\``), type)
    }
  }
  assert.equal(run(['add', 'signup', '--print']).status, 1)
})

test('list and docs know the templates, and every template folder is one of them', () => {
  const root = new URL('../resources/', import.meta.url)
  const folders = readdirSync(root, { withFileTypes: true }).filter((entry) => entry.isDirectory())
    .flatMap(({ name: kind }) => readdirSync(new URL(`${kind}/`, root)).map((name) => `${kind}/${name}`))
  const listed = JSON.parse(run(['list', '--json']).stdout).filter(({ delivery }) => delivery === 'copy')
  assert.deepEqual(listed.map(({ kind, name }) => `${kind}s/${name}`).sort(), folders.sort())
  assert.deepEqual(listed.map(({ name }) => name), Object.keys(RESOURCES))
  for (const { name } of listed) {
    assert.match(run(['list']).stdout, new RegExp(`^  ${name} `, 'm'))
    assert.match(run(['docs', name]).stdout, new RegExp(`npx @88os/cli add ${name}`))
  }
  // A component and a template share this name.
  const both = run(['docs', 'kanban-board']).stdout
  assert.match(both, /^# KanbanBoard\n/)
  assert.match(both, /\n# kanban-board \(template\)\n/)
})

test('docs with an unknown name exits 1 and offers the closest names', () => {
  const { status, stdout } = run(['docs', 'Buton'])
  assert.equal(status, 1)
  assert.match(stdout, /Did you mean .*Button/)
  assert.equal(run(['docs']).status, 1)
})

test('init writes the snippet once and keeps the rest of the file', () => {
  const { status, stdout, files } = run(['init'], { 'AGENTS.md': '# My project\n\nKeep me.\n' }, { read: ['AGENTS.md'], times: 2 })
  assert.equal(status, 0, stdout)
  assert.match(files['AGENTS.md'], /^# My project\n\nKeep me\.\n\n## UI and brand \(88OS\)\n/)
  assert.equal(files['AGENTS.md'].match(/## UI and brand/g).length, 1)
  assert.match(stdout, /@88os\/core\/styles\.css/)
  assert.match(stdout, /npm install -D @88os\/cli/)
})

test('init writes to CLAUDE.md when only that exists, and makes AGENTS.md when neither does', () => {
  const claude = run(['init'], { 'CLAUDE.md': 'rules\n' }, { read: ['CLAUDE.md', 'AGENTS.md'] })
  assert.deepEqual(Object.keys(claude.files), ['CLAUDE.md'])
  assert.match(claude.files['CLAUDE.md'], /npx @88os\/cli check/)
  assert.match(run(['init'], {}, { read: ['AGENTS.md'] }).files['AGENTS.md'], /^## UI and brand/)
})

test('--help after a command prints what that command does, and writes nothing', () => {
  const facts = {
    list: /--json/,
    docs: /Exit code 1/,
    add: /src\/components.*Writes nothing when/s,
    init: /CLAUDE\.md.*left as it is/s,
    check: /node_modules.*Exit code 1.*os-allow/s,
    mcp: /check_source/,
  }
  for (const [command, fact] of Object.entries(facts)) {
    const { status, stdout, files } = run([command, '--help'], {}, { read: ['AGENTS.md'] })
    assert.equal(status, 0, command)
    assert.ok(stdout.startsWith(`88os ${command}`), stdout)
    assert.match(stdout, fact, command)
    assert.deepEqual(files, {})
  }
  assert.match(run(['--help']).stdout, /88os <command> --help/)
  // Not a command: the usage, as before.
  assert.match(run(['constructor', '--help']).stdout, /88os list/)
})

test('an unknown command exits 1 and says what there is', () => {
  const { status, stdout } = run(['lint'])
  assert.equal(status, 1)
  assert.match(stdout, /88os list/)
})

test('what ships does not reach outside the package', () => {
  for (const folder of ['bin', 'src']) {
    for (const file of readdirSync(new URL(`../${folder}/`, import.meta.url))) {
      assert.doesNotMatch(readFileSync(new URL(`../${folder}/${file}`, import.meta.url), 'utf8'), /apps\/|\.\.\/\.\.\//, file)
    }
  }
})
