import { ButtonLink } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { Page } from '@/components/page'
import { PageHeader } from '@/components/page-header'
import { getPathname, Link } from '@/i18n/navigation'
import { pageLocale } from '@/i18n/page-locale'
import { GET_STARTED, SITE_NAME } from '@/lib/site'

const styles = stylex.create({
  actions: { display: 'flex', flexWrap: 'wrap', gap: 'var(--os-space-2)' },
})

// /wp-login.php and the like skip the proxy and look like a locale here: without this line, Next keeps a page in its cache for each.
export const dynamicParams = false

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  return { alternates: { canonical: getPathname({ locale: await pageLocale(params), href: '/' }) } }
}

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  await pageLocale(params)
  const t = await getTranslations()
  return (
    <Page>
      <PageHeader eyebrow={SITE_NAME} title="Intelligence in Motion" description={t('home.text')} />
      <div {...stylex.props(styles.actions)}>
        <ButtonLink variant="primary" render={<Link href={GET_STARTED} />}>{t('site.getStarted')}</ButtonLink>
        <ButtonLink render={<Link href="/components" />}>{t('home.browse')}</ButtonLink>
      </div>
    </Page>
  )
}
