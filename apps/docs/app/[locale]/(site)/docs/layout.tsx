import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { ForAi } from '@/components/for-ai'
import { SidebarLayout } from '@/components/sidebar-layout'
import { pageLocale } from '@/i18n/page-locale'
import { DOC_GROUPS, docHref } from '@/lib/docs-pages'
import { CHANGELOG, SITE_NAME } from '@/lib/site'

export async function generateMetadata({ params }: LayoutProps<'/[locale]/docs'>): Promise<Metadata> {
  const t = await getTranslations({ locale: await pageLocale(params), namespace: 'sections.docs' })
  return { title: { template: `%s · ${t('title')} · ${SITE_NAME}`, default: `${t('title')} · ${SITE_NAME}` } }
}

export default async function DocsLayout({ children, params }: LayoutProps<'/[locale]/docs'>) {
  await pageLocale(params)
  const t = await getTranslations('docs')
  const changelog = { href: CHANGELOG, title: (await getTranslations('changelog'))('title') }
  const groups = DOC_GROUPS.map(({ group, paths }) => ({
    title: t(`groups.${group}`),
    lists: [{ links: [...paths.map((path) => ({ href: docHref(path), title: t(`pages.${path}.title`) })), ...(group === 'resources' ? [changelog] : [])] }],
  }))
  return (
    <SidebarLayout label={t('nav')} groups={groups}>
      {children}
      <ForAi />
    </SidebarLayout>
  )
}
