import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { ComponentBrowser } from '@/components/component-browser'
import { Page } from '@/components/page'
import { PageHeader } from '@/components/page-header'
import { getPathname } from '@/i18n/navigation'
import { pageLocale } from '@/i18n/page-locale'
import { componentDoc, componentGroups, componentPath } from '@/lib/components'

export const dynamicParams = false

export async function generateMetadata({ params }: PageProps<'/[locale]/components'>): Promise<Metadata> {
  const locale = await pageLocale(params)
  const t = await getTranslations('sections.components')
  return { title: t('title'), description: t('description'), alternates: { canonical: getPathname({ locale, href: '/components' }) } }
}

export default async function ComponentsPage({ params }: PageProps<'/[locale]/components'>) {
  const locale = await pageLocale(params)
  const t = await getTranslations('sections.components')
  const groupText = await getTranslations('components.groups')
  const groups = componentGroups().map(({ group, components }) => ({
    title: groupText(`${group}.title`),
    description: groupText(`${group}.description`),
    components: components.map((entry) => ({ href: componentPath(entry.slug), name: entry.en.name, description: componentDoc(entry, locale).description })),
  }))
  return (
    <Page>
      <PageHeader title={t('title')} description={t('description')} />
      <ComponentBrowser groups={groups} />
    </Page>
  )
}
