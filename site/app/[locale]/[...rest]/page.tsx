import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { pageLocale } from '@/i18n/page-locale'

// The title is here and not in not-found.tsx: Next renders that file again without a locale for /kit/nope.css, and the answer would be 500.
export async function generateMetadata({ params }: PageProps<'/[locale]/[...rest]'>): Promise<Metadata> {
  const t = await getTranslations({ locale: await pageLocale(params), namespace: 'notFound' })
  return { title: t('title') }
}

/** Every address without a page, unknown slugs too, so that the 404 page has the language of the address. */
export default async function UnknownPage({ params }: PageProps<'/[locale]/[...rest]'>) {
  await pageLocale(params)
  notFound()
}
