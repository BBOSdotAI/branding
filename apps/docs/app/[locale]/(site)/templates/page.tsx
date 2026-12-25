import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { LinkCards } from '@/components/link-cards'
import { Page } from '@/components/page'
import { PageHeader } from '@/components/page-header'
import { pageLocale } from '@/i18n/page-locale'
import { pageAlternates } from '@/lib/alternates'
import { TEMPLATE_NAMES, templatePath } from '@/lib/templates'

export const dynamicParams = false

export async function generateMetadata({ params }: PageProps<'/[locale]/templates'>): Promise<Metadata> {
  const locale = await pageLocale(params)
  const t = await getTranslations('sections.templates')
  return { title: t('title'), description: t('description'), alternates: pageAlternates(locale, '/templates') }
}

export default async function TemplatesPage({ params }: PageProps<'/[locale]/templates'>) {
  await pageLocale(params)
  const t = await getTranslations('sections.templates')
  const item = await getTranslations('templates.items')
  return (
    <Page>
      <PageHeader title={t('title')} description={t('description')} />
      <LinkCards titleAs="h2" items={TEMPLATE_NAMES.map((name) => ({ href: templatePath(name), title: item(`${name}.title`), description: item(`${name}.description`) }))} />
    </Page>
  )
}
