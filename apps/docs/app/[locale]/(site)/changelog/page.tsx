import * as stylex from '@stylexjs/stylex'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { Markdown } from '@/components/markdown'
import { Page } from '@/components/page'
import { PageHeader } from '@/components/page-header'
import { pageLocale } from '@/i18n/page-locale'
import { pageAlternates } from '@/lib/alternates'
import { readReleases } from '@/lib/changelog'
import { CHANGELOG } from '@/lib/site'
import { media } from '../../../../lib/breakpoints.stylex.ts'

export const dynamicParams = false

export async function generateMetadata({ params }: PageProps<'/[locale]/changelog'>): Promise<Metadata> {
  const locale = await pageLocale(params)
  const t = await getTranslations('changelog')
  return { title: t('title'), description: t('description'), alternates: pageAlternates(locale, CHANGELOG) }
}

const styles = stylex.create({
  // The version stands beside its changes when there is room.
  release: {
    display: 'grid',
    gridTemplateColumns: { default: 'minmax(0, 1fr)', [media.desktop]: '208px minmax(0, 1fr)' },
    gap: 'var(--os-space-4)',
    width: '100%',
    paddingTop: 'var(--os-space-8)',
    borderTopWidth: 'var(--os-stroke)',
    borderTopStyle: 'solid',
    borderTopColor: 'var(--os-border)',
  },
})

export default async function ChangelogPage({ params }: PageProps<'/[locale]/changelog'>) {
  await pageLocale(params)
  const t = await getTranslations('changelog')
  const releases = await readReleases()
  return (
    <Page>
      <PageHeader title={t('title')} description={t('description')} />
      {releases.map(({ version, markdown }) => (
        <section key={version} lang="en" {...stylex.props(styles.release)}>
          <h2>{version}</h2>
          <Markdown>{markdown}</Markdown>
        </section>
      ))}
    </Page>
  )
}
