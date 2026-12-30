import type { Locale } from 'next-intl'
import { COMPONENTS } from '../generated/docs.ts'
import type { ComponentEntry } from './component-entry.ts'

/** In the order of the list and the side column. */
const GROUPS: ComponentEntry['en']['group'][] = ['logo', 'patterns', 'motion', 'buttons', 'forms', 'badges', 'cards', 'data', 'overlays', 'navigation', 'fabric', 'agents', 'states']

export const componentPath = (slug: string) => `/components/${slug}`

/** The groups that have a component, each with its components by name. */
export const componentGroups = () => GROUPS
  .map((group) => ({ group, components: COMPONENTS.filter(({ en }) => en.group === group).sort((a, b) => a.en.name.localeCompare(b.en.name)) }))
  .filter(({ components }) => components.length)

/** The strings of a component in the language of the page, or else in English. */
export const componentDoc = (entry: ComponentEntry, locale: Locale) => entry[locale] ?? entry.en
