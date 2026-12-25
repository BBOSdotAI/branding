import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { DATA, plain } from './data.mjs'
import { TEMPLATES } from './template-list.mjs'

export { TEMPLATES }

export const findTemplate = (query = '') => Object.keys(TEMPLATES).find((name) => plain(name) === plain(query))

const source = (name, file) => new URL(`../templates/${name}/${file}`, import.meta.url)

/** The two files of a template, each under its name in a fenced block. */
export const templateFiles = (name) => ['tsx', 'css'].map((type) => `${name}.${type}\n\n\`\`\`${type}\n${readFileSync(source(name, `${name}.${type}`), 'utf8')}\`\`\``)

export function templateDocs(query) {
  const name = findTemplate(query)
  return name && `# ${name} (template)

${TEMPLATES[name]}

Copy it into a project: \`npx @88os/cli add ${name}\`. That gives \`${name}.tsx\` and \`${name}.css\`, which are yours to change. It needs \`@88os/core\` ${DATA.version} or later. To read the two files first, add \`--print\`.

Before you ship, replace the example words and data, and the server call if there is one. For other words or another language, pass a \`text\` prop with the keys of \`english\` in the file.`
}

/** Copies one template, or prints it with --print. Writes nothing when one of its files is already there. */
export function add(args, cwd, print) {
  let [query, dir] = args.filter((arg) => arg !== '--print')
  const name = findTemplate(query)
  if (!name) {
    print(`${query ? `No template named "${query}".` : 'Name a template.'} There are: ${Object.keys(TEMPLATES).join(', ')}.`)
    return 1
  }
  if (args.includes('--print')) {
    print(templateFiles(name).join('\n\n'))
    return 0
  }
  dir ??= existsSync(join(cwd, 'src')) ? 'src/components' : 'components'
  const files = [`${name}.tsx`, `${name}.css`]
  const taken = files.filter((file) => existsSync(resolve(cwd, dir, file)))
  if (taken.length) {
    print(`Already in ${dir}: ${taken.join(', ')}. Nothing was written.`)
    return 1
  }
  mkdirSync(resolve(cwd, dir), { recursive: true })
  for (const file of files) copyFileSync(source(name, file), resolve(cwd, dir, file))
  print(`Added ${files.join(' and ')} to ${dir}.

Then, in the project:
  npm install @88os/core@^${DATA.version}
The root layout must import '@88os/core/styles.css' once: see "88os init".

The screen is the default export of ${name}.tsx. Before you ship, replace its example words and data, and the server call if there is one.`)
  return 0
}
