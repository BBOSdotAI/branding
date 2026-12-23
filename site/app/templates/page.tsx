import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { TemplateGallery } from '@/components/templates/template-gallery'

const description = 'Mười trang hoàn chỉnh để bắt đầu từ đó: xem thử, mở trang thật, hoặc chép HTML.'

export const metadata: Metadata = { title: 'Templates', description, alternates: { canonical: '/templates' } }

export default function TemplatesPage() {
  return (
    <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-8 sm:py-16">
      <PageHeader title="Templates" description={description} />
      <p className="os-muted os-text-ui">Cách chép vào project và cách xuất PNG nằm ở <Link className="text-os-text underline underline-offset-4" href="/docs/components">Docs: Components</Link>.</p>
      <TemplateGallery />
    </div>
  )
}
