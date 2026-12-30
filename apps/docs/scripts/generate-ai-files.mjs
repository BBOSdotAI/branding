// Writes public/DESIGN.md and public/llms.txt, the two files an AI reads: the foundation text, the tokens and
// the docs of every component. Runs before dev, build and check.
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { TOKEN_GROUPS } from '../lib/tokens.ts'
import { SITE_URL } from '../lib/site.ts'
import { RESOURCES } from '../../../packages/cli/resources/index.ts'
import { importLine, pretty, readComponents } from './generate-previews.mjs'

const app = new URL('..', import.meta.url)

const cell = (text) => text.replaceAll('|', '\\|')
const table = (head, rows) => [head, head.map(() => '---'), ...rows].map((row) => `| ${row.map(cell).join(' | ')} |`).join('\n')
const list = (items) => Object.values(items).map((item) => `- ${item}`).join('\n')

export const tokenSection = () => [
  '## Tokens',
  'Every value is a CSS variable. A theme sets them on `:root`. `data-theme="light"` on `<html>`, or on a part of the page, takes the light values.',
  ...TOKEN_GROUPS.map(({ id, tokens }) => table(['Variable', 'Value', ...(id === 'color' ? ['Light'] : []), 'Changes with'], tokens.map(({ name, value, light, media }) => [`\`${name}\``, `\`${value}\``, ...(id === 'color' ? [light ? `\`${light}\`` : 'the same'] : []), media.map((line) => `\`${line}\``).join(', ')]))),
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

export const templateSection = () => [
  '## Templates',
  `Whole screens to start from, built from these components. Their code is at ${SITE_URL}/en/library/screen. \`npx @88os/cli add <name>\` copies one into a project.`,
  table(['Template', 'What it is'], Object.entries(RESOURCES).map(([name, { description }]) => [`\`${name}\``, description])),
].join('\n\n')

export async function designFile() {
  const foundations = (await readFile(new URL('content/design.en.md', app), 'utf8')).replaceAll('\r\n', '\n').trimEnd()
  const components = []
  for (const component of await readComponents()) components.push(await componentSection(component))
  return [foundations, tokenSection(), templateSection(), '## Component reference', 'Every component of `@88os/core`, with its own props. Each one also takes the props of its element.', ...components].join('\n\n') + '\n'
}

export const llmsFile = () => `# 88OS

> 88OS is an operating system for work run by people and AI agents. This site holds its brand rules and \`@88os/core\`, its React component library on npm.

## Docs

- [DESIGN.md](${SITE_URL}/DESIGN.md): every rule, token and component in one file
- [Getting started](${SITE_URL}/en/docs): how to use the package and what to tell an agent
- [Library](${SITE_URL}/en/library): every component and screen, live, with its code
- [Screens](${SITE_URL}/en/library/screen): whole pages to copy into a project
- [@88os/cli](https://www.npmjs.com/package/@88os/cli): the docs, the templates and a brand check on the command line, and an MCP server
`

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await writeFile(new URL('public/DESIGN.md', app), await designFile())
  await writeFile(new URL('public/llms.txt', app), llmsFile())
  console.log('generated: public/DESIGN.md and public/llms.txt')
}
