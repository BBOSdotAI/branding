import type { Metadata } from 'next'
import { ComponentBrowser } from '@/components/kit/component-browser'
import { KitPreview } from '@/components/kit/kit-preview'
import { PageHeader } from '@/components/page-header'
import { kitGroups } from '@/lib/kit-files'

const description = 'Từng component chạy thật, kèm HTML để chép và cách dùng trong React.'

export const metadata: Metadata = { title: 'Components', description, alternates: { canonical: '/components' } }

export default function ComponentsPage() {
  const groups = kitGroups().map(({ title, description, examples }) => ({
    title,
    description,
    items: examples.map(({ slug, title, use, code }) => ({ slug, title, use, preview: <KitPreview html={code} /> })),
  }))
  return (
    <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-8 sm:py-16">
      <PageHeader title="Components" description={description} />
      <ComponentBrowser groups={groups} />
    </div>
  )
}
