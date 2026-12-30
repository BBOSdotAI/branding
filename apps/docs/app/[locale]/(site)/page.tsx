import { ButtonLink } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { Developers } from '@/components/home/developers'
import { Ecosystem } from '@/components/home/ecosystem'
import { Foundation } from '@/components/home/foundation'
import { Hero } from '@/components/home/hero'
import { RunSample } from '@/components/home/run-sample'
import { HomeSection } from '@/components/home/section'
import { ResourceCards } from '@/components/library/resource-card'
import { Markdown } from '@/components/markdown'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'
import { pageLocale } from '@/i18n/page-locale'
import { pageAlternates } from '@/lib/alternates'
import { readReleases } from '@/lib/changelog'
import { libraryCards } from '@/lib/library-cards'
import { findItem, kindPath } from '@/lib/resources'
import { CHANGELOG, REPOSITORY } from '@/lib/site'

const SCREENS = ['screen/task-dashboard', 'screen/ai-chat', 'screen/agent-approval', 'screen/kanban-board']

const styles = stylex.create({
  actions: { display: 'flex', flexWrap: 'wrap', gap: 'var(--os-space-2)' },
  version: { fontFamily: 'var(--os-font-mono)', fontSize: 'var(--os-size-body)', fontWeight: 400 },
})

// /wp-login.php and the like skip the proxy and look like a locale here: without this line, Next keeps a page in its cache for each.
export const dynamicParams = false

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  return { alternates: pageAlternates(await pageLocale(params), '/') }
}

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const locale = await pageLocale(params)
  const t = await getTranslations('home')
  const samples = await getTranslations('samples')
  const [latest] = await readReleases()
  return (
    <div {...stylex.props(shared.container)}>
      <Hero />
      <Ecosystem />
      <HomeSection wide title={t('run.title')} text={t('run.text')} action={<p {...stylex.props(shared.eyebrow)}>{samples('exampleData')}</p>}>
        <RunSample />
      </HomeSection>
      <Foundation />
      <HomeSection wide title={t('screens.title')} text={t('screens.text')} action={<ButtonLink render={<Link href={kindPath('screen')} />}>{t('screens.action')}</ButtonLink>}>
        <ResourceCards items={await libraryCards(SCREENS.map((id) => findItem(id)!), locale)} />
      </HomeSection>
      <Developers />
      <HomeSection
        title={t('release.title')}
        text={t('release.text')}
        action={
          <div {...stylex.props(styles.actions)}>
            <ButtonLink render={<Link href={CHANGELOG} />}>{t('release.all')}</ButtonLink>
            <ButtonLink variant="ghost" href={REPOSITORY}>{t('release.source')}</ButtonLink>
          </div>
        }
      >
        <h3 {...stylex.props(styles.version)}>{latest.version}</h3>
        <div lang="en"><Markdown>{latest.markdown}</Markdown></div>
      </HomeSection>
    </div>
  )
}
