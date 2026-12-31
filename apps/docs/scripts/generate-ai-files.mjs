// Writes the two files an AI reads. public/DESIGN.md: the foundation text, the tokens and the docs of every component.
// public/llms.txt: every docs page and item of the library, with its address. Runs before dev, build and check.
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import messages from '../messages/en.json' with { type: 'json' }
import { DOC_GROUPS, docHref } from '../lib/docs-pages.ts'
import { SITE_URL } from '../lib/site.ts'
import { TOKEN_GROUPS } from '../lib/tokens.ts'
import { RESOURCES } from '../../../packages/cli/resources/index.ts'
import { importLine, pretty, readComponents } from './generate-previews.mjs'

const app = new URL('..', import.meta.url)

const cell = (text) => text.replaceAll('|', '\\|')
const table = (head, rows) => [head, head.map(() => '---'), ...rows].map((row) => `| ${row.map(cell).join(' | ')} |`).join('\n')
const list = (items) => Object.values(items).map((item) => `- ${item}`).join('\n')

export const tokenSection = () => [
  '## Tokens',
  'Every value is a CSS variable. A theme sets them on `:root`. `data-theme="light"` on `<html>`, or on a part of the page, takes the light values.',
  ...TOKEN_GROUPS.map(({ tokens }) => {
    const themed = tokens.some(({ light }) => light)
    return table(['Variable', 'Value', ...(themed ? ['Light'] : []), 'Changes with'], tokens.map(({ name, value, light, media }) => [`\`${name}\``, `\`${value}\``, ...(themed ? [light ? `\`${light}\`` : 'the same'] : []), media.map((line) => `\`${line}\``).join(', ')]))
  }),
].join('\n\n')

export async function componentSection({ en, names }) {
  const props = Object.entries(en.props)
  const examples = []
  for (const { title, code } of Object.values(en.examples)) examples.push(`${title}:\n\n\`\`\`tsx\n${await pretty(code)}\n\`\`\``)
  return [
    `### ${en.name}`,
    en.description,
    ...(en.status === 'experimental' ? ['Experimental: its props can still change in a minor version.'] : []),
    ...(en.whenToUse ? [`When to use it:\n\n${list(en.whenToUse)}`] : []),
    ...(en.whenNotToUse ? [`When not to use it:\n\n${list(en.whenNotToUse)}`] : []),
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

const link = (title, path, text) => `- [${title}](${SITE_URL}${path}): ${text}`

export async function llmsFile() {
  const items = [
    ...(await readComponents()).map(({ slug, en }) => ({ slug, ...en })),
    ...Object.entries(RESOURCES).map(([slug, doc]) => ({ slug, ...doc })),
  ]
  const { pages, groups } = messages.docs
  const kinds = Object.entries(messages.library.kinds).map(([kind, text]) => ({ kind, ...text, items: items.filter((item) => item.kind === kind) }))
  return [
    '# 88OS',
    '> 88OS is an operating system for work run by people and AI agents. This site holds its brand rules and `@88os/core`, its React component library on npm.',
    'With a command line, `npx @88os/cli list` and `npx @88os/cli docs <name>` give the same texts in the version of the project.',
    ['## Start here', '',
      link('DESIGN.md', '/DESIGN.md', 'every rule, token and component in one file'),
      link(messages.sections.docs.title, '/en/docs', messages.sections.docs.description),
      link(messages.sections.library.title, '/en/library', messages.sections.library.description),
      link(messages.changelog.title, '/en/changelog', messages.changelog.description),
    ].join('\n'),
    ...DOC_GROUPS.map(({ group, paths }) => [`## Docs: ${groups[group]}`, '', ...paths.map((path) => link(pages[path].title, `/en${docHref(path)}`, pages[path].description))].join('\n')),
    ...kinds.filter(({ items }) => items.length).map(({ kind, title, items }) => [`## Library: ${title}`, '', ...items.map(({ slug, name, description }) => link(name, `/en/library/${kind}/${slug}`, description))].join('\n')),
  ].join('\n\n') + '\n'
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await writeFile(new URL('public/DESIGN.md', app), await designFile())
  await writeFile(new URL('public/llms.txt', app), await llmsFile())
  console.log('generated: public/DESIGN.md and public/llms.txt')
}
