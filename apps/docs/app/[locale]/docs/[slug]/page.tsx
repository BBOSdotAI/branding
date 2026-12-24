import { getTranslations } from 'next-intl/server'
import { PageHeader } from '@/components/page-header'
import { pageLocale } from '@/i18n/page-locale'
import { docsMetadata } from '@/lib/docs-metadata'
import { DOC_PAGES, type DocSlug } from '@/lib/docs-pages'

export const dynamicParams = false

export const generateStaticParams = () => DOC_PAGES.filter(({ slug }) => slug).map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: PageProps<'/[locale]/docs/[slug]'>) {
  return docsMetadata(await pageLocale(params), (await params).slug as DocSlug)
}

export default async function DocPage({ params }: PageProps<'/[locale]/docs/[slug]'>) {
  await pageLocale(params)
  const slug = (await params).slug as Exclude<DocSlug, ''>
  const t = await getTranslations(`docs.pages.${slug}`)
  return <PageHeader title={t('title')} description={t('description')} />
}
