import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { ForAi } from '@/components/for-ai'
import { SidebarLayout } from '@/components/sidebar-layout'
import { pageLocale } from '@/i18n/page-locale'
import { DOC_PAGES, docKey, docPath } from '@/lib/docs-pages'
import { SITE_NAME } from '@/lib/site'

export async function generateMetadata({ params }: LayoutProps<'/[locale]/docs'>): Promise<Metadata> {
  const t = await getTranslations({ locale: await pageLocale(params), namespace: 'sections.docs' })
  return { title: { template: `%s · ${t('title')} · ${SITE_NAME}`, default: `${t('title')} · ${SITE_NAME}` } }
}

export default async function DocsLayout({ children, params }: LayoutProps<'/[locale]/docs'>) {
  await pageLocale(params)
  const t = await getTranslations('docs')
  const groups = [...new Set(DOC_PAGES.map(({ group }) => group))].map((name) => ({
    title: t(`groups.${name}`),
    lists: [{ links: DOC_PAGES.filter(({ group }) => group === name).map(({ slug }) => ({ href: docPath(slug), title: t(`pages.${docKey(slug)}.title`) })) }],
  }))
  return (
    <SidebarLayout label={t('nav')} groups={groups}>
      {children}
      <ForAi />
    </SidebarLayout>
  )
}
