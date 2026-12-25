import { getTranslations } from 'next-intl/server'
import { SidebarLayout } from '@/components/sidebar-layout'
import { pageLocale } from '@/i18n/page-locale'
import { componentGroups, componentPath } from '@/lib/components'

export default async function ComponentLayout({ children, params }: LayoutProps<'/[locale]/components/[slug]'>) {
  await pageLocale(params)
  const t = await getTranslations('components')
  const groups = componentGroups().map(({ group, components }) => ({
    title: t(`groups.${group}.title`),
    links: components.map(({ slug, en }) => ({ href: componentPath(slug), title: en.name })),
  }))
  return <SidebarLayout label={t('nav')} groups={groups}>{children}</SidebarLayout>
}
