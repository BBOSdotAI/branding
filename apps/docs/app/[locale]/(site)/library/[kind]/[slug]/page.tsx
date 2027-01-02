import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { CodeBlock } from '@/components/code-block'
import { DocTemplate } from '@/components/docs/doc-template'
import { PackageInstall } from '@/components/docs/package-install'
import { ComponentRules, List, RULES } from '@/components/library/component-rules'
import { Advice } from '@/components/library/item-advice'
import { ItemExamples } from '@/components/library/item-examples'
import { ItemFacts } from '@/components/library/item-facts'
import { ItemStage } from '@/components/library/item-stage'
import { RelatedItems } from '@/components/library/related-items'
import { Section, Stack } from '@/components/stack'
import { pageLocale } from '@/i18n/page-locale'
import { pageAlternates } from '@/lib/alternates'
import { DOCS } from '@/lib/docs-pages'
import { readExamples } from '@/lib/examples'
import { neighbours, relatedItems } from '@/lib/item-neighbours'
import { libraryCards } from '@/lib/library-cards'
import { findItem, type Item, ITEMS, itemPath, itemText, kindPath } from '@/lib/resources'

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
  const all = await getTranslations()
  const t = await getTranslations('library.page')
  const { name, description, englishOnly } = itemText(item, locale)
  const examples = entry ? (await readExamples(entry, locale)).examples.slice(entry.playground ? 0 : 1) : []
  const advised = doc.whenToUse || doc.whenNotToUse
  const headings = [
    { id: 'preview', title: t('preview') },
    { id: 'install', title: t('install') },
    ...(advised ? [{ id: 'when-to-use', title: t('whenToUse') }] : []),
    ...(examples.length ? [{ id: 'examples', title: t('examples') }] : []),
    ...(entry ? RULES.map(([id, key]) => ({ id, title: t(key) })) : []),
    ...(doc.aiNotes ? [{ id: 'notes-for-ai', title: t('aiNotes') }] : []),
    { id: 'related', title: t('related') },
  ]
  const step = (item?: Item) => item && { href: itemPath(item), title: itemText(item, locale).name }
  const { previous, next } = neighbours(item)
  return (
    <DocTemplate
      crumbs={[{ label: all('sections.docs.title'), href: DOCS }, { label: all(`library.kinds.${doc.kind}.title`), href: kindPath(doc.kind) }]}
      title={name}
      description={description}
      lang={englishOnly ? 'en' : undefined}
      facts={<ItemFacts item={item} englishOnly={englishOnly} />}
      headings={headings}
      steps={{ previous: step(previous), next: step(next) }}
    >
      <Stack>
        <ItemStage item={item} locale={locale} />
        <Section id="install" title={t('install')}>
          {entry ? <PackageInstall what="@88os/core" /> : <PackageInstall mode="run" what={`@88os/cli add ${slug}`} />}
          {entry && <CodeBlock text={entry.imports} name={t('import')} />}
        </Section>
        {advised && (
          <Section id="when-to-use" title={t('whenToUse')}>
            <Advice yes={{ title: t('goodFor'), texts: doc.whenToUse }} no={{ title: t('notFor'), texts: doc.whenNotToUse }} lang="en" />
          </Section>
        )}
        {examples.length > 0 && <ItemExamples examples={examples} />}
        {entry && <ComponentRules entry={entry} locale={locale} />}
        {doc.aiNotes && <Section id="notes-for-ai" title={t('aiNotes')}><List items={doc.aiNotes} lang="en" /></Section>}
        <Section id="related" title={t('related')}><RelatedItems items={libraryCards(relatedItems(item), locale)} /></Section>
      </Stack>
    </DocTemplate>
  )
}
