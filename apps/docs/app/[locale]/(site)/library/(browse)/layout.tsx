import { getTranslations } from 'next-intl/server'
import { LibraryBrowser } from '@/components/library/browse/library-browser'
import { pageLocale } from '@/i18n/page-locale'
import { libraryCards } from '@/lib/library-cards'
import { byKind, groupsOf, ITEMS } from '@/lib/resources'

/** The library is here and not in its pages: it stays as it is while the reader goes from kind to kind. */
export default async function LibraryLayout({ children, params }: LayoutProps<'/[locale]/library'>) {
  const locale = await pageLocale(params)
  const t = await getTranslations('library.groups')
  const items = libraryCards(byKind().flatMap(({ items }) => items), locale).map((item) => ({ ...item, keywords: `${item.keywords}, ${t(item.group)}` }))
  return (
    <>
      <LibraryBrowser items={items} topics={groupsOf(ITEMS)} />
      {children}
    </>
  )
}
