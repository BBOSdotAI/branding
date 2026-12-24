// vi and zh of the foundation text follow the English file, section by section and line by line.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { iconRows, parseSections, slugify } from '../lib/design.ts'
import { DOC_PAGES } from '../lib/docs-pages.ts'

const read = (locale) => readFileSync(new URL(`../content/design.${locale}.md`, import.meta.url), 'utf8').replaceAll('\r\n', '\n')
const design = read('en')
const english = parseSections(design)
const mark = ({ title, markdown }) => createHash('sha1').update(`${title}\n${markdown}`).digest('hex').slice(0, 8)

const codeIn = (line) => (line.match(/`[^`]+`/g) ?? []).sort()
const prose = (line) => line.replace(/`[^`]+`/g, '')
const numbersIn = (line) => (prose(line).match(/\d+(\.\d+)?/g) ?? []).sort()
const markerOf = (line) => line.match(/^(- |\d+\. |\||```|$)/)?.[0]

/** Names only: the same in every language. */
const SAME_AS_ENGLISH = ['Logo:', 'Token']

test('every section has its page, apart from the pages the site builds itself', () => {
  const own = ['', 'icons', 'tokens']
  assert.deepEqual(english.map(({ title }) => slugify(title)), DOC_PAGES.map(({ slug }) => slug).filter((slug) => !own.includes(slug)))
})

for (const locale of ['vi', 'zh']) {
  const file = `content/design.${locale}.md`
  const text = read(locale)

  test(`${locale}: every section is translated from its present English text`, () => {
    const marks = [...text.matchAll(/^## .+ <!-- en: (\w+) -->$/gm)].map(([, value]) => value)
    assert.equal(marks.length, english.length)
    english.forEach((section, index) => assert.equal(marks[index], mark(section),
      `"${section.title}" in content/design.en.md has changed: change it in ${file} too, then set its mark to ${mark(section)}`))
  })

  test(`${locale}: every line has the code, the numbers and the place of the English one`, () => {
    parseSections(text).forEach(({ markdown }, index) => {
      const lines = markdown.trimEnd().split('\n')
      const source = english[index].markdown.trimEnd().split('\n')
      assert.equal(lines.length, source.length, english[index].title)
      let inBlock = false
      source.forEach((line, at) => {
        const where = `${english[index].title}: ${line}`
        if (line.startsWith('```')) inBlock = !inBlock
        if (inBlock || line.startsWith('```')) return assert.equal(lines[at], line, where)
        assert.equal(markerOf(lines[at]), markerOf(line), where)
        const [cells, sourceCells] = [lines[at], line].map((row) => row.split(' | ').map((cell) => cell.replace(/^\| | \|$/g, '')))
        assert.equal(cells.length, sourceCells.length, where)
        sourceCells.forEach((cell, column) => {
          assert.deepEqual(codeIn(cells[column]), codeIn(cell), where)
          assert.deepEqual(numbersIn(cells[column]), numbersIn(cell), where)
          if (/[a-z]{2}/i.test(prose(cell)) && !SAME_AS_ENGLISH.includes(cell)) assert.notEqual(cells[column], cell, `still in English: ${where}`)
        })
      })
    })
  })

  test(`${locale}: the icons are the same as in English`, () => {
    assert.ok(iconRows(design).length >= 20)
    assert.deepEqual(iconRows(text).map(({ name }) => name), iconRows(design).map(({ name }) => name))
  })
}
