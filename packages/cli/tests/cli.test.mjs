import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { readComponents } from '../../../apps/docs/scripts/generate-previews.mjs'
import { run } from './run-cli.mjs'

const components = await readComponents()

test('list names every component with docs, and --json gives the same as data', () => {
  const { status, stdout } = run(['list'])
  assert.equal(status, 0)
  for (const { en } of components) assert.match(stdout, new RegExp(`^  ${en.name} `, 'm'), en.name)
  assert.match(stdout, /dos-and-donts/)
  const json = JSON.parse(run(['list', '--json']).stdout)
  assert.deepEqual(json.filter(({ kind }) => kind === 'component').map(({ name }) => name).sort(), components.map(({ en }) => en.name).sort())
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
})

test('init writes to CLAUDE.md when only that exists, and makes AGENTS.md when neither does', () => {
  const claude = run(['init'], { 'CLAUDE.md': 'rules\n' }, { read: ['CLAUDE.md', 'AGENTS.md'] })
  assert.deepEqual(Object.keys(claude.files), ['CLAUDE.md'])
  assert.match(claude.files['CLAUDE.md'], /npx @88os\/cli check/)
  assert.match(run(['init'], {}, { read: ['AGENTS.md'] }).files['AGENTS.md'], /^## UI and brand/)
})

test('--help after a command prints the usage and writes nothing', () => {
  const { status, stdout, files } = run(['init', '--help'], {}, { read: ['AGENTS.md'] })
  assert.equal(status, 0)
  assert.match(stdout, /88os list/)
  assert.deepEqual(files, {})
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
