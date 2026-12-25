// Writes public/DESIGN.md and public/llms.txt, the two files an AI reads: the foundation text, the tokens and
// the docs of every component. Runs before dev, build and check.
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { TOKEN_GROUPS } from '../lib/tokens.ts'
import { SITE_URL } from '../lib/site.ts'
import { importLine, pretty, readComponents } from './generate-previews.mjs'

const app = new URL('..', import.meta.url)

const cell = (text) => text.replaceAll('|', '\\|')
const table = (head, rows) => [head, head.map(() => '---'), ...rows].map((row) => `| ${row.map(cell).join(' | ')} |`).join('\n')
const list = (items) => Object.values(items).map((item) => `- ${item}`).join('\n')

export const tokenSection = () => [
  '## Tokens',
  'Every value is a CSS variable. A theme sets them on `:root`.',
  ...TOKEN_GROUPS.map(({ tokens }) => table(['Variable', 'Value', 'Changes with'], tokens.map(({ name, value, media }) => [`\`${name}\``, `\`${value}\``, media.map((line) => `\`${line}\``).join(', ')]))),
].join('\n\n')

export async function componentSection({ en, names }) {
  const props = Object.entries(en.props)
  const examples = []
  for (const { title, code } of Object.values(en.examples)) examples.push(`${title}:\n\n\`\`\`tsx\n${await pretty(code)}\n\`\`\``)
  return [
    `### ${en.name}`,
    en.description,
    `\`\`\`tsx\n${importLine(names)}\n\`\`\``,
    props.length ? table(['Prop', 'Type', 'Default', 'Description'], props.map(([name, { type, default: value, description }]) => [`\`${name}\``, `\`${type}\``, value ? `\`${value}\`` : '', description])) : 'It has no props of its own.',
    ...examples,
    `Do:\n\n${list(en.guidelines.do)}`,
    `Don't:\n\n${list(en.guidelines.dont)}`,
    `Accessibility:\n\n${list(en.a11y)}`,
  ].join('\n\n')
}

export async function designFile() {
  const foundations = (await readFile(new URL('content/design.en.md', app), 'utf8')).replaceAll('\r\n', '\n').trimEnd()
  const components = []
  for (const component of await readComponents()) components.push(await componentSection(component))
  return [foundations, tokenSection(), '## Component reference', 'Every component of `@88os/core`, with its own props. Each one also takes the props of its element.', ...components].join('\n\n') + '\n'
}

export const llmsFile = () => `# 88OS

> 88OS is an operating system for work run by people and AI agents. This site holds its brand rules and \`@88os/core\`, its React component library, which is not on npm yet.

## Docs

- [DESIGN.md](${SITE_URL}/DESIGN.md): every rule, token and component in one file
- [Getting started](${SITE_URL}/en/docs): how to use the package and what to tell an agent
- [Components](${SITE_URL}/en/components): each component, live
`

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await writeFile(new URL('public/DESIGN.md', app), await designFile())
  await writeFile(new URL('public/llms.txt', app), llmsFile())
  console.log('generated: public/DESIGN.md and public/llms.txt')
}
