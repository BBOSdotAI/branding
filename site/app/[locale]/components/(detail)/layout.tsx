import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { SidebarLayout } from '@/components/sidebar-layout'
import { pageLocale } from '@/i18n/page-locale'
import { kitGroups } from '@/lib/kit-files'
import { SITE_NAME } from '@/lib/site'

export async function generateMetadata({ params }: LayoutProps<'/[locale]/components'>): Promise<Metadata> {
  const t = await getTranslations({ locale: await pageLocale(params), namespace: 'sections.components' })
  return { title: { template: `%s · ${t('title')} · ${SITE_NAME}`, default: `${t('title')} · ${SITE_NAME}` } }
}

// In a group and not in [slug]: a layout there starts again for every component, and the sidebar loses its scroll position.
export default async function ComponentLayout({ children, params }: LayoutProps<'/[locale]/components'>) {
  const locale = await pageLocale(params)
  const t = await getTranslations('components')
  const groups = kitGroups(locale).map(({ file, examples }) => ({
    title: t(`groups.${file}.title`),
    links: examples.map(({ slug, title }) => ({ href: `/components/${slug}`, title })),
  }))
  return <SidebarLayout label={t('nav')} groups={groups}>{children}</SidebarLayout>
}
