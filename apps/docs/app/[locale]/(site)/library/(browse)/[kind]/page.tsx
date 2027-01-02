import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { pageLocale } from '@/i18n/page-locale'
import { pageAlternates } from '@/lib/alternates'
import { byKind, kindPath } from '@/lib/resources'

export const dynamicParams = false

export const generateStaticParams = () => byKind().map(({ kind }) => ({ kind }))

export async function generateMetadata({ params }: PageProps<'/[locale]/library/[kind]'>): Promise<Metadata> {
  const locale = await pageLocale(params)
  const { kind: asked } = await params
  const { kind } = byKind().find((entry) => entry.kind === asked) ?? notFound()
  const t = await getTranslations(`library.kinds.${kind}`)
  return { title: t('title'), description: t('description'), alternates: pageAlternates(locale, kindPath(kind)) }
}

/** The layout shows the library, with the kind of the address. */
export default async function KindPage({ params }: PageProps<'/[locale]/library/[kind]'>) {
  await pageLocale(params)
  return null
}
