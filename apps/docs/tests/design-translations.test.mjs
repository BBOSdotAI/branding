// vi and zh of the foundation text follow the English file, section by section and line by line.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { iconRows, parseSections, slugify } from '../lib/design.ts'
import { DOC_PAGES } from '../lib/docs-pages.ts'
import { assertTranslated, mark } from './translated-lines.mjs'

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8').replaceAll('\r\n', '\n')
const design = read('content/design.en.md')
const english = parseSections(design)
const markOf = ({ title, markdown }) => mark(`${title}\n${markdown}`)

/** Names only: the same in every language. */
const SAME_AS_ENGLISH = ['Logo:', 'Token']

test('every section is shown on a page of the docs', () => {
  const whole = DOC_PAGES.flatMap((page) => page.design ?? [])
  const included = DOC_PAGES.filter((page) => !page.design)
    .flatMap(({ path }) => [...read(`content/docs/${path}.en.md`).matchAll(/^<!-- include: design (.+) -->$/gm)].map(([, slug]) => slug))
  assert.deepEqual([...whole, ...included].sort(), english.map(({ title }) => slugify(title)).sort())
})

for (const locale of ['vi', 'zh']) {
  const file = `content/design.${locale}.md`
  const text = read(file)

  test(`${locale}: every section is translated from its present English text`, () => {
    const marks = [...text.matchAll(/^## .+ <!-- en: (\w+) -->$/gm)].map(([, value]) => value)
    assert.equal(marks.length, english.length)
    english.forEach((section, index) => assert.equal(marks[index], markOf(section),
      `"${section.title}" in content/design.en.md has changed: change it in ${file} too, then set its mark to ${markOf(section)}`))
  })

  test(`${locale}: every line has the code, the numbers and the place of the English one`, () => {
    parseSections(text).forEach(({ markdown }, index) => assertTranslated(markdown, english[index].markdown, english[index].title, SAME_AS_ENGLISH))
  })

  test(`${locale}: the icons are the same as in English`, () => {
    assert.ok(iconRows(design).length >= 20)
    assert.deepEqual(iconRows(text).map(({ name }) => name), iconRows(design).map(({ name }) => name))
  })
}
