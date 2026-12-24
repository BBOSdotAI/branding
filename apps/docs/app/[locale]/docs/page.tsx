import { getTranslations } from 'next-intl/server'
import { PageHeader } from '@/components/page-header'
import { pageLocale } from '@/i18n/page-locale'
import { docsMetadata } from '@/lib/docs-metadata'

export const dynamicParams = false

export const generateMetadata = async ({ params }: PageProps<'/[locale]/docs'>) => docsMetadata(await pageLocale(params), '')

export default async function GettingStartedPage({ params }: PageProps<'/[locale]/docs'>) {
  await pageLocale(params)
  const t = await getTranslations('docs.pages.start')
  return <PageHeader title={t('title')} description={t('description')} />
}
