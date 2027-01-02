import * as stylex from '@stylexjs/stylex'
import { getTranslations } from 'next-intl/server'
import { CopyPage } from '@/components/docs/copy-page'
import { DocTemplate } from '@/components/docs/doc-template'
import { FoundationSamples } from '@/components/docs/foundation-samples'
import { IconTable } from '@/components/docs/icon-table'
import { PatternDemo } from '@/components/docs/pattern-demo'
import { TokenList, tokenHeadings } from '@/components/docs/token-list'
import { Markdown } from '@/components/markdown'
import { ParticleShapes } from '@/components/particle-shapes'
import { shared } from '@/components/shared-styles'
import { pageLocale } from '@/i18n/page-locale'
import { docsMetadata } from '@/lib/docs-metadata'
import { DOC_PAGES, DOCS, docHref, groupOf, type DocPath } from '@/lib/docs-pages'
import { docHeadings, docMarkdown } from '@/lib/docs-text'
import { TEMPORARY } from '@/lib/tokens'

type Props = PageProps<'/[locale]/docs/[group]/[page]'>

export const dynamicParams = false

export const generateStaticParams = () => DOC_PAGES.map(({ path }) => {
  const [group, page] = path.split('/')
  return { group, page }
})

async function docPath(params: Props['params']) {
  const { group, page } = await params
  return `${group}/${page}` as DocPath
}

export const generateMetadata = async ({ params }: Props) => docsMetadata(await pageLocale(params), await docPath(params))

export default async function DocPage({ params }: Props) {
  const locale = await pageLocale(params)
  const path = await docPath(params)
  const all = await getTranslations()
  const t = await getTranslations('docs')
  const headings = await docHeadings(path, locale)
  const at = DOC_PAGES.findIndex((page) => page.path === path)
  const [previous, next] = [DOC_PAGES[at - 1], DOC_PAGES[at + 1]].map((page) => page && { href: docHref(page.path), title: t(`pages.${page.path}.title`) })
  return (
    <DocTemplate
      crumbs={[{ label: all('sections.docs.title'), href: DOCS }, { label: t(`groups.${groupOf(path)}`) }]}
      title={t(`pages.${path}.title`)}
      description={t(`pages.${path}.description`)}
      facts={<CopyPage path={docHref(path)} />}
      headings={[...headings, ...await tokenHeadings(path), ...(path === 'foundations/motion' ? [{ id: 'particles', title: t('particles.title') }] : [])]}
      steps={{ previous, next }}
    >
      <PatternDemo path={path} />
      <Markdown headings={headings}>{await docMarkdown(path, locale)}</Markdown>
      <FoundationSamples path={path} />
      {path === 'foundations/icons' && <IconTable locale={locale} />}
      {path === 'theming/css-variables' && TEMPORARY && <p>{t('tokens.temporary')}</p>}
      <TokenList path={path} />
      {path === 'foundations/motion' && (
        <>
          <h2 id="particles">{t('particles.title')}</h2>
          <p {...stylex.props(shared.muted)}>{t('particles.text')}</p>
          <ParticleShapes />
        </>
      )}
    </DocTemplate>
  )
}
