import type { Locale } from 'next-intl'
import type { CardPreview } from '../components/library/browse/lazy-preview.tsx'
import { getPathname } from '@/i18n/navigation'
import { FRAMES, type Item, itemId, itemPath, itemText, previewPath } from '@/lib/resources'

/** What the lists of the library know about an item. */
export type CardItem = {
  /** "kind/slug" */
  id: string
  kind: Item['doc']['kind']
  slug: string
  href: string
  name: string
  /** One sentence. */
  description: string
  /** Other words that find it. */
  keywords: string
  group: Item['doc']['group']
  status: Item['doc']['status']
  /** Not in a release yet. */
  fresh: boolean
  /** The line that brings it into a project: an import, or a command. */
  code: string
  preview: CardPreview
  /** Set when the text is not in the language of the page. */
  lang?: 'en'
}

// Tall enough to reach the lower edge of the tile, which cuts them off.
const DESKTOP = { width: 1280, height: 1100 }
const PHONE = { width: 390, height: 640 }
/** Screens that are still whole on a smaller window, where their text is larger on the card. */
const SMALLER: Record<string, { width: number, height: number }> = {
  'agent-approval': { width: 1024, height: 860 },
  'ai-chat': { width: 768, height: 660 },
  login: { width: 560, height: 480 },
  'run-history': { width: 900, height: 760 },
  'settings-form': { width: 900, height: 760 },
}

// Where the first example, over the whole width, does not suit a small card.
const LOOKS: Record<string, { example?: string, fit?: 'hug' | 'bleed' | 'wide' }> = {
  avatar: { fit: 'hug' },
  breadcrumb: { fit: 'hug' },
  'button-group': { fit: 'hug' },
  'chat-composer': { example: 'simple' },
  checkbox: { fit: 'hug' },
  field: { fit: 'hug' },
  fieldset: { fit: 'hug' },
  'kanban-board': { fit: 'bleed' },
  logo: { fit: 'hug' },
  pagination: { fit: 'hug' },
  radio: { fit: 'hug' },
  switch: { fit: 'hug' },
  table: { fit: 'bleed' },
  tabs: { fit: 'hug' },
  'run-timeline': { fit: 'wide' },
  'top-bar': { fit: 'bleed' },
}

/** The new items of .changeset/. Empty this list with the next release. */
const FRESH = ['accordion', 'breadcrumb', 'button-group', 'combobox', 'pagination', 'plain-badge', 'progress', 'segmented-control', 'slider']

/** The rest of a description is about its use in code, which is on the page of the item. */
const firstSentence = (text: string) => text.match(/^.+?(?:\.(?= )|。|$)/)![0]

export function libraryCards(items: Item[], locale: Locale): CardItem[] {
  return items.map((item) => {
    const { doc, entry, slug } = item
    const id = itemId(item)
    const { name, description, englishOnly } = itemText(item, locale)
    const { example = Object.keys(entry?.en.examples ?? {})[0], fit } = LOOKS[slug] ?? {}
    const { size, phone } = FRAMES[id] ?? {}
    return {
      id,
      kind: doc.kind,
      slug,
      href: itemPath(item),
      name,
      description: firstSentence(description),
      keywords: [slug, doc.name, doc.keywords].filter(Boolean).join(', '),
      group: doc.group,
      status: doc.status,
      fresh: !!entry && FRESH.includes(slug),
      code: entry ? entry.imports : `npx @88os/cli add ${slug}`,
      lang: englishOnly ? 'en' : undefined,
      preview: entry
        ? { slug, example: `${locale}_${example}`, fit }
        : { src: getPathname({ locale, href: previewPath(item) }), size: size ?? (phone ? PHONE : SMALLER[slug] ?? DESKTOP) },
    }
  })
}
