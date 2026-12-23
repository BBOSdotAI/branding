import type { Metadata } from 'next'
import { useLocale, useTranslations, type Locale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { CodeBlock } from '@/components/code-block'
import { Markdown } from '@/components/docs/markdown'
import { EntrancePreview } from '@/components/kit/entrance-preview'
import { KitPreview } from '@/components/kit/kit-preview'
import { PageHeader } from '@/components/page-header'
import { getPathname } from '@/i18n/navigation'
import { pageLocale } from '@/i18n/page-locale'
import { kitGroups, previewHtml, readDesign } from '@/lib/kit-files'
import { reactUsage } from '@/lib/react-usage'

export const dynamicParams = false

const examplesIn = (locale: Locale) => kitGroups(locale).flatMap(({ file, examples }) => examples.map((example) => ({ file, ...example })))

export const generateStaticParams = () => examplesIn('en').map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: PageProps<'/[locale]/components/[slug]'>): Promise<Metadata> {
  const locale = await pageLocale(params)
  const { slug } = await params
  const { title, use } = examplesIn(locale).find((example) => example.slug === slug)!
  return { title, description: use, alternates: { canonical: getPathname({ locale, href: `/components/${slug}` }) } }
}

export default async function ComponentPage({ params }: PageProps<'/[locale]/components/[slug]'>) {
  const locale = await pageLocale(params)
  const t = await getTranslations('components')
  const { slug } = await params
  const { file, name, title, use, code } = examplesIn(locale).find((example) => example.slug === slug)!
  const preview = previewHtml(code, locale)
  return (
    <div className="grid gap-12">
      <PageHeader eyebrow={<>{t(`groups.${file}.title`)}{name !== title && <> · <span lang="en">{name}</span></>}</>} title={title} description={use} />
      <section className="min-w-0 overflow-x-auto rounded-lg border border-os-border p-4 sm:p-6" aria-label={t('preview')}>
        {/data-(enter|reveal)/.test(code) ? <EntrancePreview html={preview} /> : <KitPreview html={preview} />}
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
  const t = useTranslations('components')
  const usage = reactUsage(readDesign(useLocale()))[slug]
  if (!usage) return <p className="os-muted max-w-prose">{t('sameMarkup')}</p>
  if (!usage.component) {
    return (
      <>
        <p className="os-muted max-w-prose">{t('shadcn')}</p>
        <CodeBlock text={usage.code} label={t('terminal')} />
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
