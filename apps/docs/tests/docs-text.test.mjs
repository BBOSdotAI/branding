// The texts in content/docs/: each page has one in every language, and its links go somewhere.
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { DOC_PAGES } from '../lib/docs-pages.ts'
import { docHeadings, docMarkdown } from '../lib/docs-text.ts'
import { sitePaths } from '../lib/site-paths.ts'
import { assertTranslated, mark } from './translated-lines.mjs'

const folder = new URL('../content/docs/', import.meta.url)
const read = (path, locale) => readFileSync(new URL(`${path}.${locale}.md`, folder), 'utf8').replaceAll('\r\n', '\n')
const written = DOC_PAGES.filter((page) => !page.design).map(({ path }) => path)

/** Names only: the same in every language. */
const SAME_AS_ENGLISH = ['Layer', '## `DESIGN.md`', '## `llms.txt`', '## Tailwind', '## StyleX']

test('each page has one text in every language, and no text is without a page', () => {
  const files = readdirSync(folder, { recursive: true }).map((name) => name.replaceAll('\\', '/')).filter((name) => name.endsWith('.md'))
  assert.deepEqual(files.sort(), written.flatMap((path) => ['en', 'vi', 'zh'].map((locale) => `${path}.${locale}.md`)).sort())
})

for (const locale of ['vi', 'zh']) {
  test(`${locale}: every page is translated from its present English text, line by line`, () => {
    for (const path of written) {
      const english = read(path, 'en')
      const [first, ...lines] = read(path, locale).split('\n')
      assert.equal(first, `<!-- en: ${mark(english)} -->`, `content/docs/${path}.en.md has changed: change its ${locale} text too, then set its first line`)
      assertTranslated(lines.join('\n'), english, path, SAME_AS_ENGLISH)
    }
  })
}

test('every link of the docs goes to a page of the site, and to a heading that is there', async () => {
  const pages = new Set([...sitePaths(), '/DESIGN.md', '/llms.txt'])
  for (const { path } of DOC_PAGES) {
    for (const [, href] of (await docMarkdown(path, 'en')).matchAll(/\]\((\/[^)]*)\)/g)) {
      const [page, id] = href.split('#')
      assert.ok(pages.has(page), `${path}: ${href}`)
      if (id) assert.ok((await docHeadings(page.replace('/docs/', ''), 'en')).some((heading) => heading.id === id), `${path}: ${href}`)
    }
  }
})

test('the headings of a page have the same ids in every language', async () => {
  for (const { path } of DOC_PAGES) {
    const [english, ...others] = await Promise.all(['en', 'vi', 'zh'].map(async (locale) => (await docHeadings(path, locale)).map(({ id }) => id)))
    for (const ids of others) assert.deepEqual(ids, english, path)
    assert.equal(new Set(english).size, english.length, path)
  }
})
