import type { Metadata } from 'next'
import { SidebarLayout } from '@/components/sidebar-layout'
import { DOC_PAGES, docPath } from '@/lib/docs-pages'
import { SITE_NAME } from '@/lib/site'

export const metadata: Metadata = { title: { template: `%s · Docs · ${SITE_NAME}`, default: `Docs · ${SITE_NAME}` } }

const groups = [...new Set(DOC_PAGES.map(({ group }) => group))].map((title) => ({
  title,
  links: DOC_PAGES.filter(({ group }) => group === title).map(({ slug, title }) => ({ href: docPath(slug), title })),
}))

export default function DocsLayout({ children }: LayoutProps<'/docs'>) {
  return <SidebarLayout label="Docs pages" groups={groups}>{children}</SidebarLayout>
}
