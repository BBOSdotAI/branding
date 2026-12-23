import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { iconRows, parseSections } from '../site/lib/design-sections.ts'
import { reactUsage } from '../site/lib/react-usage.ts'

const root = new URL('../', import.meta.url)
const read = (path) => readFileSync(new URL(path, root), 'utf8').replaceAll('\r\n', '\n')
const design = read('kit/DESIGN.md')
const english = parseSections(design)
const mark = ({ title, markdown }) => createHash('sha1').update(`${title}\n${markdown}`).digest('hex').slice(0, 8)

const codeIn = (line) => (line.match(/`[^`]+`/g) ?? []).sort()
const prose = (line) => line.replace(/`[^`]+`/g, '')
const numbersIn = (line) => (prose(line).match(/\d+(\.\d+)?/g) ?? []).sort()
const markerOf = (line) => line.match(/^(- |\d+\. |\||```|$)/)?.[0]

/** Names only: the same in every language. */
const SAME_AS_ENGLISH = ['Logo:', 'Token', 'File']

for (const locale of ['vi', 'zh']) {
  const file = `site/content/design.${locale}.md`
  const text = read(file)

  test(`${locale}: every section of DESIGN.md is translated from its present text`, () => {
    const marks = [...text.matchAll(/^## .+ <!-- en: (\w+) -->$/gm)].map(([, value]) => value)
    assert.equal(marks.length, english.length)
    english.forEach((section, index) => assert.equal(marks[index], mark(section),
      `"${section.title}" in kit/DESIGN.md has changed: change it in ${file} too, then set its mark to ${mark(section)}`))
  })

  test(`${locale}: every line has the code, the numbers and the place of the English one`, () => {
    parseSections(text).forEach(({ markdown }, index) => {
      const lines = markdown.split('\n')
      const source = english[index].markdown.split('\n')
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

  test(`${locale}: the icons and the React notes can be read from the translation`, () => {
    const [icons, usage] = [iconRows(text), reactUsage(text)]
    assert.deepEqual(icons.map(({ name }) => name), iconRows(design).map(({ name }) => name))
    for (const [slug, { code, note }] of Object.entries(reactUsage(design))) {
      assert.equal(usage[slug].code, code, slug)
      if (note) assert.ok(usage[slug].note && usage[slug].note !== note, slug)
    }
  })
}
