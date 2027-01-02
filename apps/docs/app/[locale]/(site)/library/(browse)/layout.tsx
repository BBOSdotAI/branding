import { getTranslations } from 'next-intl/server'
import { SidebarLayout } from '@/components/sidebar-layout'
import { pageLocale } from '@/i18n/page-locale'

export default async function LibraryLayout({ children, params }: LayoutProps<'/[locale]/library'>) {
  await pageLocale(params)
  return <SidebarLayout label={(await getTranslations('library'))('nav')}>{children}</SidebarLayout>
}
