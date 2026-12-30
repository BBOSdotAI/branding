// Writes generated/templates.ts from the templates of @88os/cli: the code of each one, and its screen
// with its words in vi and zh. Runs after generate-previews.mjs, which empties generated/.
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { RESOURCES } from '../../../packages/cli/resources/index.ts'
import { readComponents } from './generate-previews.mjs'

const SOURCE = new URL('../../../packages/cli/resources/', import.meta.url)

/** What a "related" names that no item is. docs: [slug, doc] of every item. */
export function unknownRelated(docs) {
  const known = new Set(docs.map(([slug, { kind }]) => `${kind}/${slug}`))
  return docs.flatMap(([slug, { related = [] }]) => related.filter((id) => !known.has(id)).map((id) => `${slug}: no item "${id}"`))
}

export async function templatesModule() {
  const code = []
  const screens = []
  for (const [name, { kind }] of Object.entries(RESOURCES)) {
    const files = []
    for (const file of [`${name}.tsx`, `${name}.css`]) {
      files.push({ name: file, code: (await readFile(new URL(`${kind}s/${name}/${file}`, SOURCE), 'utf8')).replaceAll('\r\n', '\n').trimEnd() })
    }
    code.push(`  '${name}': ${JSON.stringify(files)},`)
    const from = `../../../packages/cli/resources/${kind}s/${name}`
    screens.push(`  '${name}': () => Promise.all([import('${from}/${name}.tsx'), import('${from}/text.vi.ts'), import('${from}/text.zh.ts')])
    .then(([screen, { vi }, { zh }]) => ({ Screen: screen.default as ComponentType<{ text?: object }>, text: { vi, zh } })),`)
  }
  return `// Written by scripts/generate-templates.mjs. Do not edit.
import type { ComponentType } from 'react'

export const TEMPLATE_CODE: Record<string, { name: string, code: string }[]> = {
${code.join('\n')}
}

export const SCREENS: Record<string, () => Promise<{ Screen: ComponentType<{ text?: object }>, text: { vi: object, zh: object } }>> = {
${screens.join('\n')}
}
`
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const unknown = unknownRelated([...(await readComponents()).map(({ slug, en }) => [slug, en]), ...Object.entries(RESOURCES)])
  if (unknown.length) throw new Error(unknown.join('\n'))
  await writeFile(new URL('../generated/templates.ts', import.meta.url), await templatesModule())
  console.log(`generated: ${Object.keys(RESOURCES).length} templates`)
}
