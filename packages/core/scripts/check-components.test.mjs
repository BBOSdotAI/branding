import assert from 'node:assert/strict'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { checkComponents } from './check-components.mjs'

const core = fileURLToPath(new URL('..', import.meta.url))

/** A copy of the package, broken in one way. Beside the real one, so that imports resolve. */
async function errorsAfter(t, break_) {
  const root = mkdtempSync(join(core, '.broken-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  for (const name of ['src', 'package.json', 'tsconfig.json']) cpSync(join(core, name), join(root, name), { recursive: true })
  const edit = (name, from, to) => {
    const text = readFileSync(join(root, name), 'utf8')
    assert.ok(text.includes(from), `${name} has no ${from}`)
    writeFileSync(join(root, name), text.replace(from, () => to))
  }
  break_({ root, edit })
  return (await checkComponents(root)).join('\n')
}

const empty = 'export const doc = {}\n'
const CASES = {
  'an empty translation': [({ root }) => writeFileSync(join(root, 'src/button/button.doc.vi.ts'), empty), /button\.doc\.vi\.ts: no "props\.variant"/],
  'a translation without "doc"': [({ root }) => writeFileSync(join(root, 'src/button/button.doc.zh.ts'), ''), /button\.doc\.zh\.ts: no "export const doc"/],
  'a doc with no example': [({ edit }) => edit('src/badge/badge.doc.ts', 'examples: {', 'examples: {}, unused: {'), /src\/badge: the doc has no example/],
  'a loose file with its own export': [({ edit }) => edit('package.json', '"./styles.css"', '"./toast": {}, "./styles.css"'), /\.\/toast has no component folder/],
  'an export without types': [({ edit }) => edit('package.json', '"types": "./dist/button/index.d.ts",', ''), /no export for \.\/button/],
  'a doc name that is not a component': [({ edit }) => edit('src/badge/badge.doc.ts', "name: 'StatusBadge'", "name: 'Status'"), /does not export a component Status/],
  'a missing file': [({ root }) => rmSync(join(root, 'src/button/button.test.tsx')), /src\/button: missing button\.test\.tsx/],
  'a doc without a kind': [({ edit }) => edit('src/button/button.doc.ts', "  kind: 'primitive',\n", ''), /button\.doc\.ts: .*kind/],
  'a name that is not kebab-case': [({ root }) => writeFileSync(join(root, 'src/theme/Bad_Name.ts'), ''), /Bad_Name\.ts: name is not kebab-case/],
  'a file over 200 lines': [({ root }) => writeFileSync(join(root, 'src/theme/long.ts'), '//\n'.repeat(201)), /long\.ts: over 200 lines/],
  'no export in package.json': [({ edit }) => edit('package.json', '"./button"', '"./other"'), /no export for \.\/button/],
  'an export without a component folder': [({ edit }) => edit('src/index.ts', "export * from './button", "export const Extra = 1\nexport * from './button"), /not an export of a component folder: export const Extra/],
  'a prop that is not documented': [({ edit }) => edit('src/button/button.tsx', '  loading?: boolean', '  loading?: boolean\n  extra?: boolean'), /prop "extra" is not documented/],
  'a documented prop that does not exist': [({ edit }) => edit('src/button/button.doc.ts', "  props: {", "  props: {\n    weight: { type: 'string', description: 'x' },"), /documents "weight", which Button does not have/],
  'a translation without a key': [({ edit }) => edit('src/button/button.doc.zh.ts', "    icon: '仅图标',\n", ''), /button\.doc\.zh\.ts: .*icon/],
  'a preview that does not compile': [({ edit }) => edit('src/badge/badge.doc.vi.ts', 'status="backlog"', 'status="loud"'), /preview--badge--vi--all\.tsx: .*loud/],
  'a preview with other elements': [({ edit }) => edit('src/badge/badge.doc.zh.ts', "all: '<>", "all: '<><hr />"), /badge\.doc\.zh\.ts: preview "all" does not have the elements of the English example/],
  'a preview of an example that does not exist': [({ edit }) => edit('src/badge/badge.doc.vi.ts', '  previews: {', `  previews: {\n    none: '<StatusBadge status="done" />',`), /badge\.doc\.vi\.ts: .*none/],
  'a playground that does not compile': [({ edit }) => edit('src/button/button.doc.ts', "code: '<Button variant=\"primary\">Create", "code: '<Button variant=\"loud\">Create"), /playground--button\.tsx: .*loud/],
  'an example that does not compile': [({ edit }) => edit('src/button/button.doc.ts', 'variant="primary" loading', 'variant="loud" loading'), /example--button--loading\.tsx: .*loud/],
}

test('the package as it is has no errors', async (t) => {
  assert.equal(await errorsAfter(t, () => {}), '')
})

for (const [name, [break_, expected]] of Object.entries(CASES)) {
  test(`fails on ${name}`, async (t) => assert.match(await errorsAfter(t, break_), expected))
}

test('accepts a component with docs in English only', async (t) => {
  assert.equal(await errorsAfter(t, ({ root }) => {
    for (const language of ['vi', 'zh']) rmSync(join(root, `src/button/button.doc.${language}.ts`))
  }), '')
})

// What a likely next component does, and must not be an error.
test('accepts a renamed export, a constant, a picked React prop and a snapshot folder', async (t) => {
  assert.equal(await errorsAfter(t, ({ root, edit }) => {
    edit('src/button/index.ts', 'export { Button, type ButtonProps }', "export const SIZES = ['md']\nexport { Button as Root, Button, type ButtonProps }")
    edit('src/button/button.tsx', "export type ButtonProps = ComponentProps<'button'> & {", "export type ButtonProps = ComponentProps<'button'> & Pick<ComponentProps<'button'>, 'value'> & {")
    edit('src/button/button.doc.ts', '  props: {', "  props: {\n    value: { type: 'string', description: 'x' },")
    for (const language of ['vi', 'zh']) edit(`src/button/button.doc.${language}.ts`, '  props: {', "  props: {\n    value: 'x',")
    mkdirSync(join(root, 'src/button/__snapshots__'))
  }), '')
})
