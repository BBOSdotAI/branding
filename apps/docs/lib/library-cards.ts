import type { Locale } from 'next-intl'
import type { CardItem } from '@/components/library/resource-card'
import { getPathname } from '@/i18n/navigation'
import { FRAMES, type Item, itemId, itemPath, itemText, previewPath } from '@/lib/resources'

// Tall enough to reach the lower edge of the tile, which cuts them off.
const DESKTOP = { width: 1280, height: 1100 }
const PHONE = { width: 390, height: 640 }

// Where the first example, over the whole width, does not suit a small card.
const LOOKS: Record<string, { example?: string, fit?: 'hug' | 'bleed' }> = {
  avatar: { fit: 'hug' },
  'chat-composer': { example: 'simple' },
  checkbox: { fit: 'hug' },
  field: { fit: 'hug' },
  fieldset: { fit: 'hug' },
  'kanban-board': { fit: 'bleed' },
  logo: { fit: 'hug' },
  radio: { fit: 'hug' },
  switch: { fit: 'hug' },
  table: { fit: 'bleed' },
  tabs: { fit: 'hug' },
  'top-bar': { fit: 'bleed' },
}

/** The rest of a description is about its use in code, which is on the page of the item. */
const firstSentence = (text: string) => text.match(/^.+?(?:\.(?= )|。|$)/)![0]

export function libraryCards(items: Item[], locale: Locale): CardItem[] {
  return items.map((item) => {
    const { doc, entry, slug } = item
    const { name, description, englishOnly } = itemText(item, locale)
    const { example = Object.keys(entry?.en.examples ?? {})[0], fit } = LOOKS[slug] ?? {}
    const { size, phone } = FRAMES[itemId(item)] ?? {}
    return {
      href: itemPath(item),
      name,
      description: firstSentence(description),
      group: doc.group,
      lang: englishOnly ? 'en' : undefined,
      preview: entry
        ? { slug, example: `${locale}_${example}`, fit }
        : { src: getPathname({ locale, href: previewPath(item) }), size: size ?? (phone ? PHONE : DESKTOP) },
    }
  })
}
