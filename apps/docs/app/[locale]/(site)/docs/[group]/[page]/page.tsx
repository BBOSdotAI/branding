import * as stylex from '@stylexjs/stylex'
import { getTranslations } from 'next-intl/server'
import { IconTable } from '@/components/docs/icon-table'
import { PageContents } from '@/components/docs/page-contents'
import { PageSteps } from '@/components/docs/page-steps'
import { TokenList, tokenHeadings } from '@/components/docs/token-list'
import { Markdown } from '@/components/markdown'
import { PageHeader } from '@/components/page-header'
import { ParticleShapes } from '@/components/particle-shapes'
import { shared } from '@/components/shared-styles'
import { pageLocale } from '@/i18n/page-locale'
import { docsMetadata } from '@/lib/docs-metadata'
import { DOC_PAGES, type DocPath } from '@/lib/docs-pages'
import { docHeadings, docMarkdown } from '@/lib/docs-text'
import { media } from '../../../../../../lib/breakpoints.stylex.ts'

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

const styles = stylex.create({
  page: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-8)' },
  // The contents come first in the page, and stand on the right when there is room.
  split: { gridTemplateColumns: { default: 'minmax(0, 1fr)', [media.wide]: 'minmax(0, 1fr) 176px' }, columnGap: 'var(--os-space-12)' },
  full: { gridColumn: '1 / -1' },
  text: { gridRow: { default: null, [media.wide]: '2' }, gridColumn: { default: null, [media.wide]: '1' } },
})

export default async function DocPage({ params }: Props) {
  const locale = await pageLocale(params)
  const path = await docPath(params)
  const t = await getTranslations('docs')
  const headings = await docHeadings(path, locale)
  const contents = path === 'tokens/css-variables' ? [...headings, ...await tokenHeadings()] : headings
  const split = contents.length > 1
  return (
    <div {...stylex.props(styles.page, split && styles.split)}>
      <div {...stylex.props(styles.full)}><PageHeader title={t(`pages.${path}.title`)} description={t(`pages.${path}.description`)} /></div>
      {split && <PageContents headings={contents} />}
      <div {...stylex.props(styles.page, split && styles.text)}>
        <Markdown headings={headings}>{await docMarkdown(path, locale)}</Markdown>
        {path === 'foundations/icons' && <IconTable locale={locale} />}
        {path === 'tokens/css-variables' && <TokenList />}
        {path === 'foundations/motion' && (
          <>
            <h2>{t('particles.title')}</h2>
            <p {...stylex.props(shared.muted)}>{t('particles.text')}</p>
            <ParticleShapes />
          </>
        )}
        <PageSteps path={path} />
      </div>
    </div>
  )
}
