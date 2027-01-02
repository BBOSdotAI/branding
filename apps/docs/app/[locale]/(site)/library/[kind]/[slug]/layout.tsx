import { DocsShell } from '@/components/docs-nav/docs-shell'
import { pageLocale } from '@/i18n/page-locale'

/** An item has one page, for the library and the docs: it stands beside the pages of the docs. */
export default async function ItemLayout({ children, params }: LayoutProps<'/[locale]/library/[kind]/[slug]'>) {
  await pageLocale(params)
  return <DocsShell>{children}</DocsShell>
}
