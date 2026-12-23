import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { DOC_PAGES, docKey } from '../site/lib/docs-pages.ts'
import { iconRows, installCommands, parseSections } from '../site/lib/design-sections.ts'
import { loadGroups, slugify, translateGroups } from '../site/lib/kit-examples.ts'
import { reactUsage } from '../site/lib/react-usage.ts'
import { matchesSearch } from '../site/lib/search.ts'
import { sitePaths } from '../site/lib/site-paths.ts'
import { CATEGORIES, TEMPLATES } from '../site/lib/templates.ts'
import { parseTokens, TOKEN_GROUPS } from '../site/lib/tokens.ts'
import { registry } from '../scripts/build-registry.mjs'

const root = new URL('../', import.meta.url)
const read = (path) => readFileSync(new URL(`kit/${path}`, root), 'utf8').replaceAll('\r\n', '\n')
const design = read('DESIGN.md')
const readMessages = (name) => JSON.parse(readFileSync(new URL(`site/messages/${name}.json`, root), 'utf8'))
const messages = readMessages('en')
const groups = loadGroups(read)
const examples = groups.flatMap((group) => group.examples)
const count = (values) => Object.fromEntries(values.map((value) => [value, values.filter((other) => other === value).length]))
const once = (values) => assert.deepEqual(Object.entries(count(values)).filter(([, times]) => times > 1), [])

test('every data-example in the kit has exactly one page, with the markup of the kit', () => {
  const files = readdirSync(new URL('kit/components/', root))
  const html = files.map((file) => read(`components/${file}`)).join('\n')
  const titles = [...html.matchAll(/data-example="([^"]+)"/g)].map(([, title]) => title)
  assert.ok(titles.length > 40)
  assert.deepEqual(groups.map(({ file }) => `${file}.html`).sort(), files.sort())
  assert.deepEqual(Object.keys(messages.components.groups), groups.map(({ file }) => file))
  assert.deepEqual(examples.map(({ title }) => title).sort(), titles.sort())
  once(examples.map(({ slug }) => slug))
  for (const { slug, title, use, code } of examples) {
    assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/)
    assert.ok(use && !code.includes('data-example'), slug)
    assert.doesNotMatch(title + use, /&#?\w+;/, `${slug}: the site shows this text as it is, so an entity would show too`)
    assert.ok(html.replaceAll(/^ {2}/gm, '').includes(code), slug)
  }
})

test('every section of DESIGN.md has one docs page, and nothing of the text is lost', () => {
  const sections = parseSections(design)
  const headings = [...design.matchAll(/^## (.+)$/gm)].map(([, title]) => title)
  assert.deepEqual(sections.map(({ title }) => title), headings)
  assert.equal(sections.map(({ title, markdown }) => `## ${title}\n${markdown}`).join(''), design.slice(design.indexOf('\n## ') + 1))
  assert.equal(design.slice(0, design.indexOf('\n## ')).split('---\n').at(-1).trim(), '# 88OS', 'text above the first section has no page')

  once(DOC_PAGES.map(({ slug }) => slug))
  assert.deepEqual(Object.keys(messages.docs.pages), DOC_PAGES.map(({ slug }) => docKey(slug)))
  const titleOf = (slug) => messages.docs.pages[docKey(slug)].title
  once(DOC_PAGES.map(({ slug }) => titleOf(slug)))
  const own = DOC_PAGES.filter(({ slug }) => ['', 'icons', 'tokens'].includes(slug))
  assert.equal(own.length, 3)
  assert.deepEqual(DOC_PAGES.filter((page) => !own.includes(page)).map(({ slug }) => [slug, titleOf(slug)]).sort(),
    sections.map(({ slug, title }) => [slug, title]).sort())
})

test('every template has one entry and one category', () => {
  assert.deepEqual(TEMPLATES.map(({ name }) => `${name}.html`).sort(), readdirSync(new URL('kit/templates/', root)).sort())
  assert.deepEqual(Object.keys(messages.templates.items).sort(), TEMPLATES.map(({ name }) => name).sort())
  assert.deepEqual(Object.keys(messages.templates.categories), ['all', ...CATEGORIES])
  for (const category of CATEGORIES) assert.ok(TEMPLATES.some((template) => template.category === category), category)
  for (const { name, width, height } of TEMPLATES) {
    const size = design.match(new RegExp(`templates/${name}\\.html\` \\| (\\d+) × (\\d+)`))
    if (size) assert.deepEqual([width, height], size.slice(1).map(Number), name)
  }
})

/** [['nav.main', 'Main'], ...] */
const flat = (value, path) => (typeof value === 'string' ? [[path, value]] : Object.entries(value).flatMap(([key, child]) => flat(child, path ? `${path}.${key}` : key)))
/** The arguments and tags of a message: ['count', '</link>', '<link>']. */
const parts = (text) => [...new Set([...text.matchAll(/\{(\w+)|<(\/?\w+)>/g)].map(([, name, tag]) => name ?? `<${tag}>`))].sort()

/** Names, and "Menu", which is the Vietnamese word too. */
const SAME_AS_ENGLISH = ['nav.menu', 'components.groups.logo.title', 'components.groups.fabric.title', 'templates.categories.agent', 'templates.items.telegram-mini-app.title']

for (const locale of ['vi', 'zh']) {
  test(`${locale}: every text of the site is translated`, () => {
    const [english, translated] = [flat(messages), flat(readMessages(locale))]
    assert.deepEqual(translated.map(([key]) => key), english.map(([key]) => key))
    translated.forEach(([key, text], index) => {
      assert.ok(text.trim(), key)
      assert.deepEqual(parts(text), parts(english[index][1]), key)
      assert.equal(text.split('{').length, text.split('}').length, key)
      assert.ok(text !== english[index][1] || SAME_AS_ENGLISH.includes(key), `${key} is still in English`)
    })
  })

  test(`${locale}: every example of the kit has a title and a description`, () => {
    const texts = readMessages(`examples.${locale}`)
    assert.deepEqual(Object.keys(texts), examples.map(({ slug }) => slug))
    for (const { slug, use } of examples) assert.ok(texts[slug].title.trim() && texts[slug].use.trim() && texts[slug].use !== use, slug)
    once(Object.values(texts).map(({ title }) => title))
    const translated = translateGroups(groups, texts).flatMap((group) => group.examples)
    assert.deepEqual(translated.map(({ name, code }) => [name, code]), examples.map(({ title, code }) => [title, code]), 'the name and the code stay as they are in the kit')
    assert.equal(translated[0].use, texts[examples[0].slug].use)
  })
}

test('the spoken label of a template link holds the visible one in every language', () => {
  for (const { templates } of [messages, readMessages('vi'), readMessages('zh')]) assert.ok(templates.openNamed.includes(templates.open), templates.openNamed)
})

test('the English labels of the approval sample are those of the kit', () => {
  const { labels } = messages.samples.approval
  const card = readFileSync(new URL('registry/approval-card.tsx', root), 'utf8')
  for (const [name, text] of Object.entries(labels)) assert.ok(card.includes(`\n  ${name}: '${text}',\n`), name)
})

test('the sitemap has every page once', () => {
  const routes = readdirSync(new URL('site/app/[locale]/', root), { recursive: true }).map((file) => `/${file.replaceAll('\\', '/')}`)
    .filter((file) => file.endsWith('/page.tsx') && file !== '/[...rest]/page.tsx').map((file) => file.replace('/page.tsx', '').replace(/\/\(\w+\)/g, '') || '/')
  const slugs = { '/docs/[slug]': parseSections(design), '/components/[slug]': examples }
  const pages = routes.flatMap((route) => slugs[route]?.map(({ slug }) => route.replace('[slug]', slug)) ?? [route])
  once(sitePaths(groups))
  assert.deepEqual(sitePaths(groups).sort(), pages.sort())
  assert.ok(pages.length > 60 && !pages.some((path) => path.includes('[')))
})

test('every React component of the kit is shown on a page, with the usage from DESIGN.md', () => {
  const slugs = new Set(examples.map(({ slug }) => slug))
  const usage = reactUsage(design)
  assert.deepEqual(Object.keys(usage).filter((slug) => !slugs.has(slug)), [], 'no such example')
  const shown = new Set()
  for (const [slug, { component, code }] of Object.entries(usage)) {
    if (!component) {
      assert.match(code, /^npx shadcn@4\.24\.1 add [a-z-]+( [a-z-]+)?$/, slug)
      continue
    }
    const file = component.replace(/\B[A-Z]/g, '-$&').toLowerCase()
    assert.match(readFileSync(new URL(`registry/${file}.tsx`, root), 'utf8'), new RegExp(`^export function ${component}\\(`, 'm'), slug)
    assert.ok(code.startsWith(`import { ${component} } from '@/components/88os/${file}'\n`) && /(\/>|<\/\w+>)$/.test(code), code)
    shown.add(`${file}.tsx`)
  }
  for (const [slug, part] of [['mark-only', 'markOnly'], ['logo-on-light', 'text-os-black'], ['waiting-for-agents', 'mode="sphere"'], ['approval-approved', 'status="approved"'], ['approval-rejected', 'reason='], ['approval-expired', 'status="expired"']]) assert.ok(usage[slug].code.includes(part), slug)
  assert.deepEqual([...shown].sort(), readdirSync(new URL('registry/', root)).sort())
})

test('the docs show the install commands, icons and tokens of the kit', () => {
  assert.deepEqual(installCommands(design), registry.items.map(({ name }) => `npx shadcn@4.24.1 add ${registry.homepage}/r/${name}.json --yes --overwrite`))

  const icons = iconRows(design)
  assert.equal(icons.length, design.split('| Meaning | Icon |\n|---|---|\n')[1].split('\n\n')[0].split('\n').length)
  assert.deepEqual(icons[0], { meaning: 'Create, add', name: 'Plus' })

  const css = read('tokens.css')
  const tokens = parseTokens(css)
  assert.deepEqual(tokens.map(({ name }) => name), [...new Set(css.match(/--os-[\w-]+(?=:)/g))])
  assert.deepEqual(tokens.find(({ name }) => name === '--os-size-h1'), { name: '--os-size-h1', value: '48px', mobile: '32px' })
  assert.deepEqual(Object.keys(messages.docs.tokens.groups), TOKEN_GROUPS.map(({ id }) => id))
  for (const { id, matches } of TOKEN_GROUPS) assert.ok(tokens.some(matches), id)
  const hidden = tokens.filter((token) => !TOKEN_GROUPS.some(({ matches }) => matches(token))).map(({ name }) => name)
  assert.deepEqual(hidden, ['--os-font-sans', '--os-font-display', '--os-font-mono', '--os-tracking-h1', '--os-stroke', '--os-touch', '--os-control', '--os-ease'])
})

test('search ignores case, accents and word order', () => {
  assert.ok(matchesSearch('trang thai', 'Trạng thái của task.'))
  assert.ok(matchesSearch('  ĐƯỜNG  chart ', 'Line chart Một đường trắng'))
  assert.ok(matchesSearch('', 'anything'))
  assert.ok(!matchesSearch('kanban table', 'Kanban board'))
  assert.equal(slugify("Do's and Don'ts"), 'dos-and-donts')
})
