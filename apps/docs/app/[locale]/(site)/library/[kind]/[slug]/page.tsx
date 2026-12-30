import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { ComponentRules, List } from '@/components/library/component-rules'
import { ItemExamples } from '@/components/library/item-examples'
import { ItemHeader } from '@/components/library/item-header'
import { ItemStage } from '@/components/library/item-stage'
import { ResourceCards } from '@/components/library/resource-card'
import { CodeBlock } from '@/components/code-block'
import { Section, Stack } from '@/components/stack'
import { pageLocale } from '@/i18n/page-locale'
import { pageAlternates } from '@/lib/alternates'
import { libraryCards } from '@/lib/library-cards'
import { findItem, ITEMS, itemPath, itemText } from '@/lib/resources'

export const dynamicParams = false

export const generateStaticParams = () => ITEMS.map(({ slug, doc }) => ({ kind: doc.kind, slug }))

async function readItem(params: Promise<{ kind: string, slug: string }>) {
  const { kind, slug } = await params
  return findItem(`${kind}/${slug}`) ?? notFound()
}

export async function generateMetadata({ params }: PageProps<'/[locale]/library/[kind]/[slug]'>): Promise<Metadata> {
  const locale = await pageLocale(params)
  const item = await readItem(params)
  const { name, description } = itemText(item, locale)
  return { title: name, description, alternates: pageAlternates(locale, itemPath(item)) }
}

export default async function ItemPage({ params }: PageProps<'/[locale]/library/[kind]/[slug]'>) {
  const locale = await pageLocale(params)
  const item = await readItem(params)
  const { doc, entry, slug } = item
  const t = await getTranslations('library.page')
  const related = await libraryCards((doc.related ?? []).flatMap((id) => findItem(id) ?? []), locale, true)
  const command = entry ? t('package') : t('add')
  return (
    <Stack>
      <ItemHeader item={item} locale={locale} />
      <ItemStage item={item} locale={locale} />
      <Section title={t('install')}>
        <CodeBlock text={entry ? 'npm install @88os/core' : `npx @88os/cli add ${slug}`} label={command} name={command} />
        {entry && <CodeBlock text={entry.imports} label={t('import')} name={t('import')} />}
      </Section>
      {doc.whenToUse && <Section title={t('whenToUse')}><List items={doc.whenToUse} lang="en" /></Section>}
      {doc.whenNotToUse && <Section title={t('whenNotToUse')}><List items={doc.whenNotToUse} lang="en" /></Section>}
      {entry && <ItemExamples entry={entry} locale={locale} />}
      {entry && <ComponentRules entry={entry} locale={locale} />}
      {doc.aiNotes && <Section title={t('aiNotes')}><List items={doc.aiNotes} lang="en" /></Section>}
      {related.length > 0 && <Section title={t('related')}><ResourceCards items={related} /></Section>}
    </Stack>
  )
}
