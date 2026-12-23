import { getTranslations } from 'next-intl/server'
import { docsMetadata, DocsPage, DocsSection } from '@/components/docs/docs-page'
import { Markdown } from '@/components/docs/markdown'
import { ParticleModes } from '@/components/docs/particle-modes'
import { pageLocale } from '@/i18n/page-locale'
import { parseSections } from '@/lib/design-sections'
import type { DocSlug } from '@/lib/docs-pages'
import { readKit } from '@/lib/kit-files'

export const dynamicParams = false

export const generateStaticParams = () => parseSections(readKit('DESIGN.md')).map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: PageProps<'/[locale]/docs/[slug]'>) {
  return docsMetadata(await pageLocale(params), (await params).slug as DocSlug)
}

export default async function DesignSectionPage({ params }: PageProps<'/[locale]/docs/[slug]'>) {
  await pageLocale(params)
  const t = await getTranslations('docs.particles')
  const slug = (await params).slug as DocSlug
  const { markdown } = parseSections(readKit('DESIGN.md')).find((section) => section.slug === slug)!
  const particles = slug === 'motion-micro-interaction' && { id: 'particle-modes', title: t('title') }
  return (
    <DocsPage slug={slug} toc={particles ? [particles] : []}>
      <Markdown>{markdown}</Markdown>
      {particles && <DocsSection {...particles} text={t('text')}><ParticleModes /></DocsSection>}
    </DocsPage>
  )
}
