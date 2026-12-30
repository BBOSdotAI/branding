import type { Locale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import type { CardItem } from '@/components/library/resource-card'
import { getPathname } from '@/i18n/navigation'
import { FRAMES, type Item, itemId, itemPath, itemText, previewPath } from '@/lib/resources'

const DESKTOP = { width: 1280, height: 800 }
const PHONE = { width: 390, height: 640 }

/** The cards of a list. withKind: when the list has more than one kind. */
export async function libraryCards(items: Item[], locale: Locale, withKind = false): Promise<CardItem[]> {
  const t = await getTranslations('library')
  return items.map((item) => {
    const { doc, entry, slug } = item
    const { name, description, englishOnly } = itemText(item, locale)
    const { size, phone } = FRAMES[itemId(item)] ?? {}
    return {
      href: itemPath(item),
      name,
      description,
      keywords: doc.keywords,
      kind: doc.kind,
      group: doc.group,
      lang: englishOnly ? 'en' : undefined,
      tags: [...(withKind ? [t(`kinds.${doc.kind}.title`)] : []), ...(doc.status === 'stable' ? [] : [t(`status.${doc.status}`)])],
      preview: entry
        ? { slug, example: `${locale}_${Object.keys(entry.en.examples)[0]}` }
        : { src: getPathname({ locale, href: previewPath(item) }), size: size ?? (phone ? PHONE : DESKTOP) },
    }
  })
}
