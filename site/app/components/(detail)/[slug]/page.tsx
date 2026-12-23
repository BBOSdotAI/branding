import type { Metadata } from 'next'
import { CodeBlock } from '@/components/code-block'
import { Markdown } from '@/components/docs/markdown'
import { EntrancePreview } from '@/components/kit/entrance-preview'
import { KitPreview } from '@/components/kit/kit-preview'
import { PageHeader } from '@/components/page-header'
import { kitGroups, readKit } from '@/lib/kit-files'
import { reactUsage } from '@/lib/react-usage'

export const dynamicParams = false

const examples = () => kitGroups().flatMap(({ title: group, examples }) => examples.map((example) => ({ group, ...example })))

export const generateStaticParams = () => examples().map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: PageProps<'/components/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const { title, use } = examples().find((example) => example.slug === slug)!
  return { title, description: use, alternates: { canonical: `/components/${slug}` } }
}

export default async function ComponentPage({ params }: PageProps<'/components/[slug]'>) {
  const { slug } = await params
  const { group, title, use, code } = examples().find((example) => example.slug === slug)!
  return (
    <div className="grid gap-12">
      <PageHeader eyebrow={group} title={title} description={use} />
      <section className="min-w-0 overflow-x-auto rounded-lg border border-os-border p-4 sm:p-6" aria-label="Preview">
        {/data-(enter|reveal)/.test(code) ? <EntrancePreview html={code} /> : <KitPreview html={code} />}
      </section>
      <section className="grid min-w-0 gap-4">
        <h2>HTML</h2>
        <CodeBlock text={code} label="HTML" />
      </section>
      <section className="grid min-w-0 gap-4">
        <h2>React</h2>
        <ReactUsage slug={slug} />
      </section>
    </div>
  )
}

function ReactUsage({ slug }: { slug: string }) {
  const usage = reactUsage(readKit('DESIGN.md'))[slug]
  if (!usage) return <p className="os-muted max-w-prose">Không có component React riêng. Dùng đúng markup này và đổi thuộc tính sang cách viết của JSX, ví dụ class thành className, style thành một object.</p>
  if (!usage.component) {
    return (
      <>
        <p className="os-muted max-w-prose">Dùng component của shadcn/ui, không chép markup này. File shadcn.css của kit đã đổi màu và kích thước theo 88OS.</p>
        <CodeBlock text={usage.code} label="Terminal" />
      </>
    )
  }
  return (
    <>
      <CodeBlock text={usage.code} label="React" />
      <Markdown>{usage.note!}</Markdown>
    </>
  )
}
