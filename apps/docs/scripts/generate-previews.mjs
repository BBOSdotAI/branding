// Writes generated/ from the *.doc*.ts files of @88os/core: the docs of every component and one client
// module per component with its examples in three languages. Runs before dev, build and check.
import { existsSync } from 'node:fs'
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { format } from 'prettier'
import { playgroundElement, readPlayground } from './read-playground.ts'

const LANGUAGES = ['en', 'vi', 'zh']
const CORE = new URL('../../../packages/core/src/', import.meta.url)
const OUT = new URL('../generated/', import.meta.url)
const HEADER = '// Written by scripts/generate-previews.mjs. Do not edit.\n'

/** The names of the package that the code uses: <Name> in JSX and calls of toast(). */
const used = (codes, names) => names.filter((name) => codes.some((code) => new RegExp(`<${name}[\\s/>]|\\b${name}\\(`).test(code)))

export async function readComponents() {
  const exports = Object.keys(await import('@88os/core'))
  const folders = (await readdir(CORE, { withFileTypes: true })).filter((entry) => entry.isDirectory()).map((entry) => entry.name)
  const components = []
  for (const slug of folders.sort()) {
    const load = async (suffix) => {
      const file = new URL(`${slug}/${slug}.doc${suffix}.ts`, CORE)
      return existsSync(file) ? (await import(file)).doc : undefined
    }
    const en = await load('')
    if (!en) continue
    const vi = await load('.vi')
    const zh = await load('.zh')
    const codes = [...Object.values(en.examples).map(({ code }) => code), en.playground?.code ?? '']
    const names = used(codes, exports)
    components.push({ slug, en, vi, zh, names: [en.name, ...names.filter((name) => name !== en.name)] })
  }
  return components
}

export const importLine = (names) => `import { ${names.join(', ')} } from '@88os/core'`

/** en_<key>, vi_<key> and zh_<key>, and "playground". An example without a preview in a language shows the English code. */
export function previewModule({ en, vi, zh, names }) {
  const translations = { en, vi, zh }
  const exports = LANGUAGES.flatMap((language) => Object.entries(en.examples).map(([key, { code }]) =>
    `export const ${language}_${key} = () => (${translations[language]?.previews?.[key] ?? code})`))
  if (en.playground) exports.push(`export const playground = (props: object) => (${playgroundElement(readPlayground(en))})`)
  // A preview calls only what its English example calls.
  const imports = used([...Object.values(en.examples).map(({ code }) => code), en.playground?.code ?? ''], names)
  return `'use client'\n\n${HEADER}${importLine(imports)}\n\n${exports.join('\n')}\n`
}

export const pretty = async (code) => (await format(code, { parser: 'typescript', semi: false, singleQuote: true, printWidth: 90 })).trim().replace(/^;/, '')

export async function docsModule(components) {
  const lines = []
  const entries = []
  for (const [index, component] of components.entries()) {
    const { slug, en, names } = component
    const languages = LANGUAGES.filter((language) => component[language])
    for (const language of languages) {
      const file = `${slug}/${slug}.doc${language === 'en' ? '' : `.${language}`}.ts`
      lines.push(`import { doc as ${language}${index} } from '../../../packages/core/src/${file}'`)
    }
    const code = {}
    for (const [key, example] of Object.entries(en.examples)) code[key] = await pretty(example.code)
    entries.push(`  { slug: '${slug}', ${languages.map((language) => `${language}: ${language}${index}`).join(', ')}, imports: ${JSON.stringify(importLine(names))}, code: ${JSON.stringify(code)}${en.playground ? `, playground: ${JSON.stringify(readPlayground(en))}` : ''} },`)
  }
  return `${HEADER}import type { ComponentEntry } from '../lib/component-entry.ts'\n${lines.join('\n')}\n\nexport const COMPONENTS: ComponentEntry[] = [\n${entries.join('\n')}\n]\n`
}

export async function generate() {
  const components = await readComponents()
  await rm(OUT, { recursive: true, force: true })
  await mkdir(new URL('previews/', OUT), { recursive: true })
  await Promise.all(components.map((component) => writeFile(new URL(`previews/${component.slug}.tsx`, OUT), previewModule(component))))
  await writeFile(new URL('docs.ts', OUT), await docsModule(components))
  const loaders = components.map(({ slug }) => `  '${slug}': () => import('./previews/${slug}.tsx'),`).join('\n')
  await writeFile(new URL('previews.ts', OUT), `${HEADER}export const PREVIEWS: Record<string, () => Promise<object>> = {\n${loaders}\n}\n`)
  return components.length
}

if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(`generated: ${await generate()} components`)
