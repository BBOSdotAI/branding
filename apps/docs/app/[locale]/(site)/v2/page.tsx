import { ButtonLink } from '@88os/core'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { Page } from '@/components/page'
import { PageHeader } from '@/components/page-header'
import { TemplateFrame } from '@/components/template-frame'
import { pageLocale } from '@/i18n/page-locale'
import { pageAlternates } from '@/lib/alternates'

// Glass UI v2 is one built file of its own: its styles stay out of the rest of the site.
const APP = '/v2/glass.html'

export async function generateMetadata({ params }: PageProps<'/[locale]/v2'>): Promise<Metadata> {
  const locale = await pageLocale(params)
  const t = await getTranslations('sections.v2')
  return { title: t('title'), description: t('description'), alternates: pageAlternates(locale, '/v2') }
}

export default async function GlassPage({ params }: PageProps<'/[locale]/v2'>) {
  await pageLocale(params)
  const t = await getTranslations('sections.v2')
  const actions = await getTranslations('library.page')
  return (
    <Page>
      <PageHeader title={t('title')} description={t('description')} />
      <ButtonLink href={APP} target="_blank">{actions('open')}</ButtonLink>
      <TemplateFrame src={APP} title={t('title')} />
    </Page>
  )
}
