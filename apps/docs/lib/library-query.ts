import type { CardItem } from './library-cards.ts'

export const STATUSES = ['new', 'stable', 'experimental'] as const
export const SORTS = ['name', 'new'] as const

/** What the reader asked for, apart from the kind: that one is a page of its own. */
export type Query = {
  q: string
  /** Any of these topics. */
  groups: string[]
  status?: (typeof STATUSES)[number]
  /** Without it: by kind, or the best match first while there are words. */
  sort?: (typeof SORTS)[number]
  list: boolean
}

export const NO_QUERY: Query = { q: '', groups: [], list: false }

type Params = Pick<URLSearchParams, 'get'>

/** What an address asks for. A value that the library does not know is left out. */
export function readQuery(params: Params, groups: readonly string[]): Query {
  const asked = params.get('group')?.split(',') ?? []
  return {
    q: params.get('q') ?? '',
    groups: groups.filter((group) => asked.includes(group)),
    status: STATUSES.find((status) => status === params.get('status')),
    sort: SORTS.find((sort) => sort === params.get('sort')),
    list: params.get('view') === 'list',
  }
}

/** The part of an address after its path, '' without any. What is not about the library stays in it. */
export function writeQuery({ q, groups, status, sort, list }: Query, now = '') {
  const params = new URLSearchParams(now)
  for (const [name, value] of Object.entries({ q, group: groups.join(','), status, sort, view: list ? 'list' : '' })) {
    if (value) params.set(name, value)
    else params.delete(name)
  }
  return params.size ? `?${params.toString().replaceAll('%2C', ',')}` : ''
}

/** Without case and accents. The Vietnamese d with a stroke is a letter of its own, which NFD leaves whole. */
const fold = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').replaceAll(/[\u0110\u0111]/g, 'd').toLowerCase()

/** How well an item answers one word: the name before the other names, and those before the description. 0: not at all. */
function rate(word: string, name: string, keywords: string, description: string): number {
  if (name === word) return 7
  if (name.startsWith(word)) return 6
  if (name.includes(word)) return 5
  if (keywords.split(', ').includes(word)) return 4
  if (keywords.split(/[\s,-]+/).some((other) => other.startsWith(word))) return 3
  if (keywords.includes(word)) return 2
  return description.includes(word) ? 1 : 0
}

function score(item: CardItem, query: string) {
  const [name, keywords, description] = [item.name, item.keywords, item.description].map(fold)
  const whole = rate(query, name, keywords, description) * 10
  const words = query.split(/\s+/).map((word) => rate(word, name, keywords, description))
  return words.every(Boolean) ? whole + words.reduce((sum, points) => sum + points, 0) : whole
}

const byName = (a: CardItem, b: CardItem) => a.name.localeCompare(b.name)
const age = ({ fresh, status }: CardItem) => (fresh ? 0 : status === 'experimental' ? 1 : 2)

/** The items that answer the query, in their order. */
export function findItems(items: CardItem[], { q, groups, status, sort }: Query) {
  const query = fold(q).trim()
  const scores = new Map(items.map((item) => [item, query ? score(item, query) : 1]))
  const found = items.filter((item) => scores.get(item)
    && (!groups.length || groups.includes(item.group))
    && (!status || (status === 'new' ? item.fresh : item.status === status)))
  if (sort === 'name') return found.sort(byName)
  if (sort === 'new') return found.sort((a, b) => age(a) - age(b) || byName(a, b))
  return query ? found.sort((a, b) => scores.get(b)! - scores.get(a)! || byName(a, b)) : found
}
