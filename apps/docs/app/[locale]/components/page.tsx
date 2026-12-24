import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { Page } from '@/components/page'
import { PageHeader } from '@/components/page-header'
import { getPathname } from '@/i18n/navigation'
import { pageLocale } from '@/i18n/page-locale'

export const dynamicParams = false

export async function generateMetadata({ params }: PageProps<'/[locale]/components'>): Promise<Metadata> {
  const locale = await pageLocale(params)
  const t = await getTranslations('sections.components')
  return { title: t('title'), description: t('description'), alternates: { canonical: getPathname({ locale, href: '/components' }) } }
}

export default async function ComponentsPage({ params }: PageProps<'/[locale]/components'>) {
  await pageLocale(params)
  const t = await getTranslations('sections.components')
  return (
    <Page>
      <PageHeader title={t('title')} description={t('description')} />
    </Page>
  )
}
