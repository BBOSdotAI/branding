import { readFileSync } from 'node:fs'

/** { version, components, templates, sections, tokens, rules }, as scripts/build-data.mjs wrote it. */
export const DATA = JSON.parse(readFileSync(new URL('../data/docs.json', import.meta.url), 'utf8'))

export const plain = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, '')
const names = (entry) => [entry.name ?? entry.title, entry.slug].map(plain)

/** A component or a section of the design text, by its name in any case and with or without hyphens. */
export const find = (query) => [...DATA.components, ...DATA.sections].find((entry) => names(entry).includes(plain(query)))

// Letters to add, drop or change to turn one word into the other.
function distance(a, b) {
  let row = [...Array(b.length + 1).keys()]
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    row = next
  }
  return row[b.length]
}

/** pool: what to search beside the names in "more". */
export const closest = (query, more = [], pool = [...DATA.components, ...DATA.sections]) => [...pool, ...more.map((name) => ({ name, slug: name }))]
  .map((entry) => ({ name: entry.name ?? entry.slug, score: Math.min(...names(entry).map((name) => distance(plain(query), name))) }))
  .sort((a, b) => a.score - b.score).slice(0, 3).map(({ name }) => name)
