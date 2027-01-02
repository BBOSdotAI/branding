import { readFile } from 'node:fs/promises'
import { designSection, slugify } from './design.ts'
import { designOf, type DocPath } from './docs-pages.ts'

export type Heading = { id: string, title: string }

const fence = (info: string, code: string) => `\`\`\`${info}\n${code.trimEnd()}\n\`\`\``
// The pages are built from the folder of the app, so the path is from there.
const read = async (file: string) => (await readFile(`content/${file}`, 'utf8')).replaceAll('\r\n', '\n')

/** What <!-- include: name --> puts in a text, so that there is one copy of it. */
const INCLUDES: Record<string, (locale: string) => Promise<string>> = {
  layout: async () => fence('tsx app/layout.tsx', (await designSection('en', 'overview')).markdown.match(/^```tsx\n([\s\S]*?)\n```$/m)![1]),
  'agent-rules': async () => fence('md AGENTS.md', await read('agents-snippet.md')),
  'design overview': async (locale) => (await designSection(locale, 'overview')).markdown.trim(),
  // The page shows the table with its icons, and has its own first line.
  'design icons': async (locale) => (await designSection(locale, 'icons')).markdown.replace(/^\|.*\n?/gm, '').trim().replace(/^.+\n\n/, ''),
  'design components': async (locale) => (await designSection(locale, 'components')).markdown.trim(),
  'design accessibility': async (locale) => (await designSection(locale, 'accessibility')).markdown.trim(),
}

export async function docMarkdown(path: DocPath, locale: string) {
  const design = designOf(path)
  if (design) return (await designSection(locale, design)).markdown
  // A translation starts with the mark of its English text.
  let text = (await read(`docs/${path}.${locale}.md`)).replace(/^<!-- en: \w+ -->\n/, '')
  for (const [mark, name] of text.matchAll(/^<!-- include: (.+) -->$/gm)) {
    const included = await INCLUDES[name](locale)
    text = text.replace(mark, () => included)
  }
  return text
}

/** The titles of the "##" headings, without their code marks. */
export const headingTitles = (markdown: string) => [...markdown.replace(/^```[\s\S]*?^```$/gm, '').matchAll(/^## (.+)$/gm)].map(([, title]) => title.replaceAll('`', ''))

/** The ids come from the English titles: a link to a part of a page works in every language. */
export async function docHeadings(path: DocPath, locale: string): Promise<Heading[]> {
  const [english, titles] = await Promise.all(['en', locale].map(async (language) => headingTitles(await docMarkdown(path, language))))
  return titles.map((title, index) => ({ id: slugify(english[index]), title }))
}
