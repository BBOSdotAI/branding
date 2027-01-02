import { Breadcrumb } from '@88os/core'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { LibraryBrowser } from '@/components/library/library-browser'
import { PageHeader } from '@/components/page-header'
import { Stack } from '@/components/stack'
import { Link } from '@/i18n/navigation'
import { pageLocale } from '@/i18n/page-locale'
import { pageAlternates } from '@/lib/alternates'
import { libraryCards } from '@/lib/library-cards'
import { byKind, groupsOf, isLong, kindPath, LIBRARY } from '@/lib/resources'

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
  return (
    <Stack>
      <PageHeader
        above={<Breadcrumb label={t('breadcrumbs')} items={[{ label: t('nav'), render: <Link href={LIBRARY} /> }, { label: t(`kinds.${kind}.title`) }]} />}
        title={t(`kinds.${kind}.title`)}
        description={t(`kinds.${kind}.description`)}
      />
      <LibraryBrowser items={libraryCards(items, locale)} topics={isLong(items) ? groupsOf(items).map((group) => ({ value: group, label: t(`groups.${group}`) })) : undefined} />
    </Stack>
  )
}
