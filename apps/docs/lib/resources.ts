import type { Locale } from 'next-intl'
import type { Kind, ResourceDoc } from '../../../packages/core/src/doc-types.ts'
import { RESOURCES } from '../../../packages/cli/resources/index.ts'
import { TRANSLATIONS } from '../../../packages/cli/resources/translations.ts'
import { COMPONENTS } from '../generated/docs.ts'
import type { ComponentEntry } from './component-entry.ts'

/** One item of the library. entry: only for a component of the package. */
export type Item = { slug: string, doc: ResourceDoc, entry?: ComponentEntry }

/** In the order of the lists and the side column. */
const KINDS: Kind[] = ['primitive', 'component', 'block', 'screen', 'template', 'motion', 'illustration']
const GROUPS: ResourceDoc['group'][] = ['logo', 'patterns', 'motion', 'buttons', 'forms', 'badges', 'cards', 'data', 'overlays', 'navigation', 'fabric', 'agents', 'states']

export const ITEMS: Item[] = [
  ...COMPONENTS.map((entry) => ({ slug: entry.slug, doc: entry.en, entry })).sort((a, b) => a.doc.name.localeCompare(b.doc.name)),
  ...Object.entries(RESOURCES).map(([slug, doc]) => ({ slug, doc })),
]

/** As in "related". The kind is in it because a component and a screen can share a name. */
export const itemId = ({ slug, doc }: Item) => `${doc.kind}/${slug}`
export const findItem = (id: string) => ITEMS.find((item) => itemId(item) === id)

export const LIBRARY = '/library'
export const kindPath = (kind: Kind) => `${LIBRARY}/${kind}`
export const itemPath = (item: Item) => `${LIBRARY}/${itemId(item)}`
export const previewPath = (item: Item) => `/preview/${itemId(item)}`

/** The kinds that have an item, each with its items. */
export const byKind = () => KINDS.map((kind) => ({ kind, items: ITEMS.filter(({ doc }) => doc.kind === kind) })).filter(({ items }) => items.length)

/** A longer list than this is easier to read by topic. */
export const isLong = (items: Item[]) => items.length > 10

/** The same items by topic. */
export const byGroup = (items: Item[]) => GROUPS.map((group) => ({ group, items: items.filter(({ doc }) => doc.group === group) })).filter(({ items }) => items.length)

/** Name and description in the language of the page, or else in English. */
export function itemText({ slug, doc, entry }: Item, locale: Locale): { name: string, description: string, englishOnly: boolean } {
  if (locale === 'en') return { name: doc.name, description: doc.description, englishOnly: false }
  const translated = entry ? entry[locale] : TRANSLATIONS[locale][slug as keyof typeof RESOURCES]
  const { name = doc.name, description = doc.description } = (translated ?? {}) as { name?: string, description?: string }
  return { name, description, englishOnly: !translated }
}

export type Frame = { size?: { width: number, height: number }, phone?: boolean }

/** The copied items that are not a page of any width: a picture of one size, or a screen of a phone. */
export const FRAMES: Record<string, Frame> = {
  'screen/telegram-mini-app': { phone: true },
  'illustration/social-cover': { size: { width: 1080, height: 1350 } },
  'illustration/pitch-slide': { size: { width: 1920, height: 1080 } },
}
