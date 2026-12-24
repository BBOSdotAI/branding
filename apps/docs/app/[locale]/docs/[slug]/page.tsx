import * as stylex from '@stylexjs/stylex'
import { getTranslations } from 'next-intl/server'
import { Markdown } from '@/components/markdown'
import { PageHeader } from '@/components/page-header'
import { ParticleModes } from '@/components/particle-modes'
import { shared } from '@/components/shared-styles'
import { pageLocale } from '@/i18n/page-locale'
import { designSection, parseSections, readDesign, slugify } from '@/lib/design'
import { docsMetadata } from '@/lib/docs-metadata'
import type { DocSlug } from '@/lib/docs-pages'

export const dynamicParams = false

export const generateStaticParams = async () => parseSections(await readDesign('en')).map(({ title }) => ({ slug: slugify(title) }))

export async function generateMetadata({ params }: PageProps<'/[locale]/docs/[slug]'>) {
  return docsMetadata(await pageLocale(params), (await params).slug as DocSlug)
}

const styles = stylex.create({
  content: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-8)' },
})

export default async function DesignSectionPage({ params }: PageProps<'/[locale]/docs/[slug]'>) {
  const locale = await pageLocale(params)
  const slug = (await params).slug as Exclude<DocSlug, ''>
  const page = await getTranslations(`docs.pages.${slug}`)
  const particles = await getTranslations('docs.particles')
  const { markdown } = await designSection(locale, slug)
  return (
    <div {...stylex.props(styles.content)}>
      <PageHeader title={page('title')} description={page('description')} />
      <Markdown>{markdown}</Markdown>
      {slug === 'motion-micro-interaction' && (
        <>
          <h2>{particles('title')}</h2>
          <p {...stylex.props(shared.muted)}>{particles('text')}</p>
          <ParticleModes />
        </>
      )}
    </div>
  )
}
