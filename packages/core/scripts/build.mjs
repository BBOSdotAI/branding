// Writes dist/: one JS file per module, so 'use client' stays where it is, and one stylesheet. tsc adds the types.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import stylexPlugin from '@stylexjs/babel-plugin'
import { compile } from './compile.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')

const modules = (await readdir(join(root, 'src'), { recursive: true })).filter((name) => /(?<!\.test)\.tsx?$/.test(name)).sort()

await rm(dist, { recursive: true, force: true })
const rules = []
for (const name of modules) {
  const file = join(root, 'src', name)
  const { code, metadata } = await compile(await readFile(file, 'utf8'), file, { rewriteImportExtensions: true })
  const target = join(dist, name.replace(/\.tsx?$/, '.js'))
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, `${code}\n`)
  rules.push(...(metadata.stylex ?? []))
}

// Inside Tailwind's own "components" layer, so 88OS is between its reset and its classes whichever stylesheet loads first.
const css = stylexPlugin.processStylexRules(rules, {
  useLayers: { before: ['properties', 'theme', 'base'], after: ['utilities'], prefix: 'components.os' },
})
await writeFile(join(dist, 'styles.css'), `${css}\n`)
console.log(`dist: ${modules.length} modules, styles.css ${(css.length / 1024).toFixed(1)} KB`)
