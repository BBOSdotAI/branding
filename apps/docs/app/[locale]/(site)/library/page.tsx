import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { LibraryBrowser } from '@/components/library/library-browser'
import { PageHeader } from '@/components/page-header'
import { Stack } from '@/components/stack'
import { pageLocale } from '@/i18n/page-locale'
import { pageAlternates } from '@/lib/alternates'
import { libraryCards } from '@/lib/library-cards'
import { byKind, groupsOf, ITEMS, LIBRARY } from '@/lib/resources'

export const dynamicParams = false

export async function generateMetadata({ params }: PageProps<'/[locale]/library'>): Promise<Metadata> {
  const locale = await pageLocale(params)
  const t = await getTranslations('sections.library')
  return { title: t('title'), description: t('description'), alternates: pageAlternates(locale, LIBRARY) }
}

export default async function LibraryPage({ params }: PageProps<'/[locale]/library'>) {
  const locale = await pageLocale(params)
  const section = await getTranslations('sections.library')
  const t = await getTranslations('library')
  return (
    <Stack>
      <PageHeader title={section('title')} description={section('description')} />
      <LibraryBrowser items={libraryCards(byKind().flatMap(({ items }) => items), locale)} topics={groupsOf(ITEMS).map((group) => ({ value: group, label: t(`groups.${group}`) }))} />
    </Stack>
  )
}
