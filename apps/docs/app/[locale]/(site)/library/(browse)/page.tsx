import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { pageLocale } from '@/i18n/page-locale'
import { pageAlternates } from '@/lib/alternates'
import { LIBRARY } from '@/lib/resources'

export const dynamicParams = false

export async function generateMetadata({ params }: PageProps<'/[locale]/library'>): Promise<Metadata> {
  const locale = await pageLocale(params)
  const t = await getTranslations('sections.library')
  return { title: t('title'), description: t('description'), alternates: pageAlternates(locale, LIBRARY) }
}

/** The layout shows the library. */
export default async function LibraryPage({ params }: PageProps<'/[locale]/library'>) {
  await pageLocale(params)
  return null
}
