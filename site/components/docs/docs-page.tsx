import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { CopyButton } from '@/components/copy-button'
import { FileLinkButton } from '@/components/link-button'
import { PageHeader } from '@/components/page-header'
import { DOC_PAGES, docPath } from '@/lib/docs-pages'

const findPage = (slug: string) => DOC_PAGES.find((page) => page.slug === slug)!

export function docsMetadata(slug: string): Metadata {
  const { title, description } = findPage(slug)
  return { title, description, alternates: { canonical: docPath(slug) } }
}

/** toc lists the ids of the headings in children. A page without headings has none. */
export function DocsPage({ slug, toc = [], children }: { slug: string, toc?: { id: string, title: string }[], children: ReactNode }) {
  const { title, description } = findPage(slug)
  return (
    <div className="grid gap-x-12 gap-y-8 xl:grid-cols-[minmax(0,1fr)_208px]">
      <PageHeader title={title} description={description} />
      <aside className="grid content-start gap-8 self-start xl:sticky xl:top-26 xl:col-start-2 xl:row-span-2 xl:row-start-1">
        {toc.length > 0 && (
          <nav className="hidden gap-2 xl:grid" aria-labelledby="toc-title">
            <p className="os-eyebrow" id="toc-title">On this page</p>
            <ul className="list-none p-0">
              {toc.map(({ id, title }) => (
                <li key={id}><a className="os-muted os-text-ui flex min-h-(--os-control) items-center no-underline hover:text-os-text" href={`#${id}`}>{title}</a></li>
              ))}
            </ul>
          </nav>
        )}
        <div className="grid gap-2">
          <p className="os-eyebrow max-xl:hidden">For AI</p>
          <p className="os-muted os-text-ui max-xl:hidden">Một file chứa toàn bộ luật. Gửi cho AI, hoặc dán vào công cụ không đọc được file.</p>
          <div className="os-row">
            <CopyButton src="/kit/DESIGN.md" label="Copy DESIGN.md" />
            <FileLinkButton variant="outline" href="/kit/DESIGN.md">Open file</FileLinkButton>
          </div>
        </div>
      </aside>
      <div className="grid min-w-0 content-start gap-12">{children}</div>
    </div>
  )
}

export function DocsSection({ id, title, text, children }: { id: string, title: string, text?: string, children: ReactNode }) {
  return (
    <section className="grid min-w-0 gap-4">
      <h2 id={id}>{title}</h2>
      {text && <p className="os-muted max-w-prose">{text}</p>}
      {children}
    </section>
  )
}
