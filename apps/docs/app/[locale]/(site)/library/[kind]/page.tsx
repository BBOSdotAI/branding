import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/library/breadcrumbs'
import { LibraryBrowser } from '@/components/library/library-browser'
import { PageHeader } from '@/components/page-header'
import { Stack } from '@/components/stack'
import { pageLocale } from '@/i18n/page-locale'
import { pageAlternates } from '@/lib/alternates'
import { libraryCards } from '@/lib/library-cards'
import { byGroup, byKind, isLong, kindPath, LIBRARY } from '@/lib/resources'

export const dynamicParams = false

export const generateStaticParams = () => byKind().map(({ kind }) => ({ kind }))

async function findKind(params: Promise<{ kind: string }>) {
  const { kind } = await params
  return byKind().find((entry) => entry.kind === kind) ?? notFound()
}

export async function generateMetadata({ params }: PageProps<'/[locale]/library/[kind]'>): Promise<Metadata> {
  const locale = await pageLocale(params)
  const { kind } = await findKind(params)
  const t = await getTranslations(`library.kinds.${kind}`)
  return { title: t('title'), description: t('description'), alternates: pageAlternates(locale, kindPath(kind)) }
}

export default async function KindPage({ params }: PageProps<'/[locale]/library/[kind]'>) {
  const locale = await pageLocale(params)
  const { kind, items } = await findKind(params)
  const t = await getTranslations('library')
  const groups = isLong(items)
    ? await Promise.all(byGroup(items).map(async ({ group, items }) => ({
      title: t(`groups.${group}.title`),
      description: t(`groups.${group}.description`),
      items: await libraryCards(items, locale),
    })))
    : [{ items: await libraryCards(items, locale) }]
  return (
    <Stack>
      <div>
        <Breadcrumbs links={[{ href: LIBRARY, title: t('nav') }]} />
        <PageHeader title={t(`kinds.${kind}.title`)} description={t(`kinds.${kind}.description`)} />
      </div>
      <LibraryBrowser groups={groups} topics={isLong(items) ? byGroup(items).map(({ group }) => ({ value: group, label: t(`groups.${group}.title`) })) : undefined} />
    </Stack>
  )
}
