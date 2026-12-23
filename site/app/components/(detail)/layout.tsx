import type { Metadata } from 'next'
import { SidebarLayout } from '@/components/sidebar-layout'
import { kitGroups } from '@/lib/kit-files'
import { SITE_NAME } from '@/lib/site'

export const metadata: Metadata = { title: { template: `%s · Components · ${SITE_NAME}`, default: `Components · ${SITE_NAME}` } }

// In a group and not in [slug]: a layout there starts again for every component, and the sidebar loses its scroll position.
export default function ComponentLayout({ children }: { children: React.ReactNode }) {
  const groups = kitGroups().map(({ title, examples }) => ({ title, links: examples.map(({ slug, title }) => ({ href: `/components/${slug}`, title })) }))
  return <SidebarLayout label="All components" groups={groups}>{children}</SidebarLayout>
}
