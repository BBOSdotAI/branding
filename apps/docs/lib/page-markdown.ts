import type { Locale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { TEMPLATE_CODE } from '@/generated/templates'
import { DOC_PAGES, docHref } from './docs-pages.ts'
import { docMarkdown } from './docs-text.ts'
import { type Item, itemId, ITEMS, itemPath, itemText } from './resources.ts'

/** Every page that can be taken as Markdown, by its address. */
export const markdownPages = () => [...DOC_PAGES.map(({ path }) => docHref(path)), ...ITEMS.map(itemPath)]

const fence = (code: string, language = 'tsx') => `\`\`\`${language}\n${code}\n\`\`\``
const list = (items: Record<string, string> | string[]) => Object.values(items).map((item) => `- ${item}`).join('\n')
const row = (cells: string[]) => `| ${cells.map((cell) => cell.replaceAll('|', '\\|')).join(' | ')} |`

async function itemMarkdown(item: Item, locale: Locale) {
  const t = await getTranslations({ locale, namespace: 'library.page' })
  const { doc, entry, slug } = item
  const { name, description } = itemText(item, locale)
  const translated = locale === 'en' ? undefined : entry?.[locale]
  const parts = [`# ${name}`, description, `## ${t('install')}`]
  parts.push(...(entry ? [fence('npm install @88os/core', 'sh'), fence(entry.imports)] : [fence(`npx @88os/cli add ${slug}`, 'sh')]))
  if (doc.whenToUse) parts.push(`## ${t('whenToUse')}`, list(doc.whenToUse))
  if (doc.whenNotToUse) parts.push(`## ${t('whenNotToUse')}`, list(doc.whenNotToUse))
  if (entry) {
    const { guidelines, a11y } = translated ?? entry.en
    const props = Object.entries(entry.en.props)
    parts.push(`## ${t('examples')}`)
    for (const [key, code] of Object.entries(entry.code)) parts.push(`### ${translated?.examples[key] ?? entry.en.examples[key].title}`, fence(code))
    parts.push(`## ${t('props')}`, props.length ? [
      row([t('name'), t('type'), t('default'), t('description')]), row(['---', '---', '---', '---']),
      ...props.map(([name, { type, default: standard, description }]) => row([`\`${name}\``, `\`${type}\``, standard ? `\`${standard}\`` : '', translated?.props[name] ?? description])),
    ].join('\n') : t('noProps'))
    parts.push(`## ${t('do')}`, list(guidelines.do), `## ${t('dont')}`, list(guidelines.dont), `## ${t('a11y')}`, list(a11y))
  }
  else for (const { name, code } of TEMPLATE_CODE[itemId(item)]) parts.push(`## \`${name}\``, fence(code, name.split('.').at(-1)))
  if (doc.aiNotes) parts.push(`## ${t('aiNotes')}`, list(doc.aiNotes))
  return parts.join('\n\n')
}

/** The text of a page, in its language, with the title and the description on top. */
export async function pageMarkdown(address: string, locale: Locale) {
  const item = ITEMS.find((item) => itemPath(item) === address)
  if (item) return `${await itemMarkdown(item, locale)}\n`
  const page = DOC_PAGES.find(({ path }) => docHref(path) === address)
  if (!page) return
  const t = await getTranslations({ locale, namespace: `docs.pages.${page.path}` })
  return `# ${t('title')}\n\n${t('description')}\n\n${(await docMarkdown(page.path, locale)).trim()}\n`
}
