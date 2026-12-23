import type { Metadata } from 'next'
import { useTranslations, type Locale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import type { ReactNode } from 'react'
import { CopyButton } from '@/components/copy-button'
import { FileLinkButton } from '@/components/link-button'
import { PageHeader } from '@/components/page-header'
import { getPathname } from '@/i18n/navigation'
import { docKey, docPath, type DocSlug } from '@/lib/docs-pages'

export async function docsMetadata(locale: Locale, slug: DocSlug): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: `docs.pages.${docKey(slug)}` })
  return { title: t('title'), description: t('description'), alternates: { canonical: getPathname({ locale, href: docPath(slug) }) } }
}

/** toc lists the ids of the headings in children. A page without headings has none. */
export function DocsPage({ slug, toc = [], children }: { slug: DocSlug, toc?: { id: string, title: string }[], children: ReactNode }) {
  const t = useTranslations('docs')
  return (
    <div className="grid gap-x-12 gap-y-8 xl:grid-cols-[minmax(0,1fr)_208px]">
      <PageHeader title={t(`pages.${docKey(slug)}.title`)} description={t(`pages.${docKey(slug)}.description`)} />
      <aside className="grid content-start gap-8 self-start xl:sticky xl:top-26 xl:col-start-2 xl:row-span-2 xl:row-start-1">
        {toc.length > 0 && (
          <nav className="hidden gap-2 xl:grid" aria-labelledby="toc-title">
            <p className="os-eyebrow" id="toc-title">{t('toc')}</p>
            <ul className="list-none p-0">
              {toc.map(({ id, title }) => (
                <li key={id}><a className="os-muted os-text-ui flex min-h-(--os-control) items-center no-underline hover:text-os-text" href={`#${id}`}>{title}</a></li>
              ))}
            </ul>
          </nav>
        )}
        <div className="grid gap-2">
          <p className="os-eyebrow max-xl:hidden">{t('forAi')}</p>
          <p className="os-muted os-text-ui max-xl:hidden">{t('forAiText')}</p>
          <div className="os-row">
            <CopyButton src="/kit/DESIGN.md" label={t('copyRules')} />
            <FileLinkButton variant="outline" href="/kit/DESIGN.md">{t('openFile')}</FileLinkButton>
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
