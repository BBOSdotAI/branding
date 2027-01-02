import { byKind, findItem, type Item } from './resources.ts'

/** The items to look at next: the ones its doc names, or else up to three of the same kind, on the same topic when there are any. */
export function relatedItems(item: Item) {
  const named = (item.doc.related ?? []).flatMap((id) => findItem(id) ?? [])
  if (named.length) return named
  const others = byKind().find(({ kind }) => kind === item.doc.kind)!.items.filter((other) => other !== item)
  const near = others.filter(({ doc }) => doc.group === item.doc.group)
  return (near.length ? near : others).slice(0, 3)
}

const ONE_ROW = ['primitive', 'component']

/** The items before and after it. Primitives and components are one row, every other kind is its own. */
export function neighbours(item: Item): { previous?: Item, next?: Item } {
  const kinds = ONE_ROW.includes(item.doc.kind) ? ONE_ROW : [item.doc.kind]
  const row = byKind().filter(({ kind }) => kinds.includes(kind)).flatMap(({ items }) => items)
  const at = row.indexOf(item)
  return { previous: row[at - 1], next: row[at + 1] }
}
