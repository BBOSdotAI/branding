import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { ForAi } from '@/components/for-ai'
import { SidebarLayout } from '@/components/sidebar-layout'
import { pageLocale } from '@/i18n/page-locale'
import { SITE_NAME } from '@/lib/site'

export async function generateMetadata({ params }: LayoutProps<'/[locale]/docs'>): Promise<Metadata> {
  const t = await getTranslations({ locale: await pageLocale(params), namespace: 'sections.docs' })
  return { title: { template: `%s · ${t('title')} · ${SITE_NAME}`, default: `${t('title')} · ${SITE_NAME}` } }
}

export default async function DocsLayout({ children, params }: LayoutProps<'/[locale]/docs'>) {
  await pageLocale(params)
  const t = await getTranslations('docs')
  return (
    <SidebarLayout label={t('nav')}>
      {children}
      <ForAi />
    </SidebarLayout>
  )
}
