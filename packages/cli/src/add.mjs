import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { DATA, plain } from './data.mjs'

export const TEMPLATE_NAMES = DATA.templates.map(({ name }) => name)

export const findTemplate = (query = '') => DATA.templates.find(({ name }) => plain(name) === plain(query))

const source = ({ kind, name }, file) => new URL(`../resources/${kind}s/${name}/${file}`, import.meta.url)

/** The two files of a template, each under its name in a fenced block. */
export const templateFiles = (template) => ['tsx', 'css'].map((type) => {
  const file = `${template.name}.${type}`
  return `${file}\n\n\`\`\`${type}\n${readFileSync(source(template, file), 'utf8')}\`\`\``
})

export function templateDocs({ name, description }) {
  return `# ${name} (template)

${description}

Copy it into a project: \`npx @88os/cli add ${name}\`. That gives \`${name}.tsx\` and \`${name}.css\`, which are yours to change. It needs \`@88os/core\` ${DATA.version} or later. To read the two files first, add \`--print\`.

Before you ship, replace the example words and data, and the server call if there is one. For other words or another language, pass a \`text\` prop with the keys of \`english\` in the file.`
}

/** Copies one template, or prints it with --print. Writes nothing when one of its files is already there. */
export function add(args, cwd, print) {
  let [query, dir] = args.filter((arg) => arg !== '--print')
  const template = findTemplate(query)
  if (!template) {
    print(`${query ? `No template named "${query}".` : 'Name a template.'} There are: ${TEMPLATE_NAMES.join(', ')}.`)
    return 1
  }
  if (args.includes('--print')) {
    print(templateFiles(template).join('\n\n'))
    return 0
  }
  const { name } = template
  dir ??= existsSync(join(cwd, 'src')) ? 'src/components' : 'components'
  const files = [`${name}.tsx`, `${name}.css`]
  const taken = files.filter((file) => existsSync(resolve(cwd, dir, file)))
  if (taken.length) {
    print(`Already in ${dir}: ${taken.join(', ')}. Nothing was written.`)
    return 1
  }
  mkdirSync(resolve(cwd, dir), { recursive: true })
  for (const file of files) copyFileSync(source(template, file), resolve(cwd, dir, file))
  print(`Added ${files.join(' and ')} to ${dir}.

Then, in the project:
  npm install @88os/core@^${DATA.version}
The root layout must import '@88os/core/styles.css' once: see "88os init".

The screen is the default export of ${name}.tsx. Before you ship, replace its example words and data, and the server call if there is one.`)
  return 0
}
