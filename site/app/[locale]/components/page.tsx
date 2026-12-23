import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { ComponentBrowser } from '@/components/kit/component-browser'
import { KitPreview } from '@/components/kit/kit-preview'
import { PageHeader } from '@/components/page-header'
import { getPathname } from '@/i18n/navigation'
import { pageLocale } from '@/i18n/page-locale'
import { kitGroups, previewHtml } from '@/lib/kit-files'

export async function generateMetadata({ params }: PageProps<'/[locale]/components'>): Promise<Metadata> {
  const locale = await pageLocale(params)
  const t = await getTranslations('sections.components')
  return { title: t('title'), description: t('description'), alternates: { canonical: getPathname({ locale, href: '/components' }) } }
}

export default async function ComponentsPage({ params }: PageProps<'/[locale]/components'>) {
  const locale = await pageLocale(params)
  const t = await getTranslations()
  const groups = kitGroups(locale).map(({ file, examples }) => ({
    title: t(`components.groups.${file}.title`),
    description: t(`components.groups.${file}.description`),
    items: examples.map(({ slug, name, title, use, code }) => ({ slug, name, title, use, preview: <KitPreview html={previewHtml(code, locale)} /> })),
  }))
  return (
    <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-8 sm:py-16">
      <PageHeader title={t('sections.components.title')} description={t('sections.components.description')} />
      <ComponentBrowser groups={groups} />
    </div>
  )
}
