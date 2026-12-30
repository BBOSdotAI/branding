// What a translated text keeps of its English one: every line in its place, with its code, numbers and links.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'

/** Stands in a translation and changes with the English text, so that a change of it is seen. */
export const mark = (text) => createHash('sha1').update(text).digest('hex').slice(0, 8)

const codeIn = (line) => (line.match(/`[^`]+`/g) ?? []).sort()
const linksIn = (line) => (line.match(/\]\([^)]+\)/g) ?? []).sort()
const prose = (line) => line.replace(/`[^`]+`|\]\([^)]+\)/g, '')
const numbersIn = (line) => (prose(line).match(/\d+(\.\d+)?/g) ?? []).sort()
const markerOf = (line) => line.match(/^(#+ |- |\d+\. |\||```\w*|$)/)?.[0]
const cellsOf = (line) => line.split(' | ').map((cell) => cell.replace(/^\| | \|$/g, ''))

/** same: names that are not translated. A block of the language "text" is for people, so its words are free. */
export function assertTranslated(text, english, title, same) {
  const lines = text.trimEnd().split('\n')
  const source = english.trimEnd().split('\n')
  assert.equal(lines.length, source.length, `${title}: number of lines`)
  let block
  source.forEach((line, at) => {
    const where = `${title}: ${line}`
    const fence = line.match(/^```(\w*)/)
    if (fence) block = block === undefined ? fence[1] : undefined
    if (fence ? fence[1] !== 'text' : block !== undefined && block !== 'text') return assert.equal(lines[at], line, where)
    assert.equal(markerOf(lines[at]), markerOf(line), where)
    if (fence || block === 'text') return
    if (line.startsWith('<!--')) return assert.equal(lines[at], line, where)
    const [cells, sourceCells] = [lines[at], line].map(cellsOf)
    assert.equal(cells.length, sourceCells.length, where)
    sourceCells.forEach((cell, column) => {
      for (const partsIn of [codeIn, linksIn, numbersIn]) assert.deepEqual(partsIn(cells[column]), partsIn(cell), where)
      if (/[a-z]{2}/i.test(prose(cell)) && !same.includes(cell)) assert.notEqual(cells[column], cell, `still in English: ${where}`)
    })
  })
}
