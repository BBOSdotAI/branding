// Writes dist/: one JS file per module, so 'use client' stays where it is, and the stylesheets. tsc adds the types.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import stylexPlugin from '@stylexjs/babel-plugin'
import { isCurrent, STYLEX_FILE, toCss } from '../../tokens/generate.mjs'
import { compile } from './compile.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')

const modules = (await readdir(join(root, 'src'), { recursive: true })).filter((name) => /\.tsx?$/.test(name) && !/\.(test|doc)(\.\w+)?\.tsx?$|^doc-types\.ts$/.test(name)).sort()

if (!isCurrent(await readFile(STYLEX_FILE, 'utf8'))) throw new Error('tokens.stylex.ts is stale: run "pnpm generate" in packages/tokens.')
await rm(dist, { recursive: true, force: true })
const rules = []
for (const name of modules) {
  const file = join(root, 'src', name)
  const { code, metadata } = await compile(await readFile(file, 'utf8'), file, { rewriteImportExtensions: true })
  const target = join(dist, name.replace(/\.tsx?$/, '.js'))
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, `${code}\n`)
  // The token defaults come from toCss() below, where a theme can win over them.
  if (!name.endsWith('tokens.stylex.ts')) rules.push(...(metadata.stylex ?? []))
}

// Inside Tailwind's own "components" layer, so 88OS is between its reset and its classes whichever stylesheet loads first.
const css = stylexPlugin.processStylexRules(rules, {
  useLayers: { before: ['properties', 'theme', 'base', 'components.os.base'], after: ['utilities'], prefix: 'components.os' },
})
const layerOrder = css.match(/^@layer [^;{]+;/m)[0]
await writeFile(join(dist, 'styles.css'), `${css.replace(layerOrder, () => `${layerOrder}\n${toCss()}`)}\n${await readFile(join(root, 'src/theme/select-list.css'), 'utf8')}`)
// The same order line in base.css, so that it can be imported before styles.css.
await writeFile(join(dist, 'base.css'), `${layerOrder}\n${await readFile(join(root, 'src/theme/base.css'), 'utf8')}`)
await writeFile(join(dist, 'tokens.css'), toCss())
console.log(`dist: ${modules.length} modules, styles.css ${(css.length / 1024).toFixed(1)} KB`)
