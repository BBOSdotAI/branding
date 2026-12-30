// Writes two files from the templates of @88os/cli: generated/templates.ts with the code of each one, and
// generated/screens.ts with its screen and its words in vi and zh, where it has them. Two, because a page that
// imports the screens gets the styles of all of them. Runs after generate-previews.mjs, which empties generated/.
import { existsSync } from 'node:fs'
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

const HEADER = '// Written by scripts/generate-templates.mjs. Do not edit.\n'

export async function templateModules() {
  const code = []
  const screens = []
  for (const [name, { kind }] of Object.entries(RESOURCES)) {
    const files = []
    for (const file of [`${name}.tsx`, `${name}.css`]) {
      files.push({ name: file, code: (await readFile(new URL(`${kind}s/${name}/${file}`, SOURCE), 'utf8')).replaceAll('\r\n', '\n').trimEnd() })
    }
    const id = `${kind}/${name}`
    code.push(`  '${id}': ${JSON.stringify(files)},`)
    const from = `../../../packages/cli/resources/${kind}s/${name}`
    const languages = ['vi', 'zh'].filter((language) => existsSync(new URL(`${kind}s/${name}/text.${language}.ts`, SOURCE)))
    screens.push(`  '${id}': () => Promise.all([import('${from}/${name}.tsx')${languages.map((language) => `, import('${from}/text.${language}.ts')`).join('')}])
    .then(([screen${languages.map((language) => `, { ${language} }`).join('')}]) => ({ Screen: screen.default as ComponentType<{ text?: object }>, text: { ${languages.join(', ')} } })),`)
  }
  return {
    templates: `${HEADER}
export const TEMPLATE_CODE: Record<string, { name: string, code: string }[]> = {
${code.join('\n')}
}
`,
    screens: `${HEADER}import type { ComponentType } from 'react'

export const SCREENS: Record<string, () => Promise<{ Screen: ComponentType<{ text?: object }>, text: { vi?: object, zh?: object } }>> = {
${screens.join('\n')}
}
`,
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const unknown = unknownRelated([...(await readComponents()).map(({ slug, en }) => [slug, en]), ...Object.entries(RESOURCES)])
  if (unknown.length) throw new Error(unknown.join('\n'))
  for (const [name, module] of Object.entries(await templateModules())) await writeFile(new URL(`../generated/${name}.ts`, import.meta.url), module)
  console.log(`generated: ${Object.keys(RESOURCES).length} templates`)
}
