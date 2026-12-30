import { getTranslations } from 'next-intl/server'
import { SidebarLayout } from '@/components/sidebar-layout'
import { pageLocale } from '@/i18n/page-locale'
import { byGroup, byKind, isLong, type Item, itemPath, itemText, kindPath, LIBRARY } from '@/lib/resources'

export default async function LibraryLayout({ children, params }: LayoutProps<'/[locale]/library'>) {
  const locale = await pageLocale(params)
  const t = await getTranslations('library')
  const links = (items: Item[]) => items.map((item) => ({ href: itemPath(item), title: itemText(item, locale).name }))
  const groups = byKind().map(({ kind, items }) => ({
    title: t(`kinds.${kind}.title`),
    href: kindPath(kind),
    lists: isLong(items)
      ? byGroup(items).map(({ group, items }) => ({ title: t(`groups.${group}.title`), links: links(items) }))
      : [{ links: links(items) }],
  }))
  return <SidebarLayout label={t('nav')} groups={[{ title: t('all'), href: LIBRARY, lists: [] }, ...groups]}>{children}</SidebarLayout>
}
