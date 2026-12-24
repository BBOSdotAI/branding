import * as stylex from '@stylexjs/stylex'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import type { ComponentType } from 'react'
import { CodeBlock } from '@/components/code-block'
import { ComponentRules } from '@/components/component-rules'
import { PageHeader } from '@/components/page-header'
import { PREVIEWS } from '@/generated/previews'
import { COMPONENTS } from '@/generated/docs'
import { getPathname } from '@/i18n/navigation'
import { pageLocale } from '@/i18n/page-locale'
import { componentDoc, componentPath } from '@/lib/components'

export const dynamicParams = false

export const generateStaticParams = () => COMPONENTS.map(({ slug }) => ({ slug }))

const styles = stylex.create({
  content: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-12)' },
  section: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-4)' },
  example: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-2)' },
  title: { margin: 0, fontSize: 'var(--os-size-body)', fontWeight: 600 },
  preview: {
    padding: { default: 'var(--os-space-4)', '@media (min-width: 640px)': 'var(--os-space-8)' },
    borderWidth: 'var(--os-stroke)',
    borderStyle: 'solid',
    borderColor: 'var(--os-border)',
    borderRadius: 'var(--os-radius)',
  },
})

async function findComponent(params: Promise<{ slug: string }>) {
  const { slug } = await params
  return COMPONENTS.find((entry) => entry.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: PageProps<'/[locale]/components/[slug]'>): Promise<Metadata> {
  const locale = await pageLocale(params)
  const entry = await findComponent(params)
  return { title: entry.en.name, description: componentDoc(entry, locale).description, alternates: { canonical: getPathname({ locale, href: componentPath(entry.slug) }) } }
}

export default async function ComponentPage({ params }: PageProps<'/[locale]/components/[slug]'>) {
  const locale = await pageLocale(params)
  const entry = await findComponent(params)
  const doc = componentDoc(entry, locale)
  const t = await getTranslations('components')
  const previews = await PREVIEWS[entry.slug]() as Record<string, ComponentType>
  return (
    <div {...stylex.props(styles.content)}>
      <PageHeader eyebrow={t(`groups.${entry.en.group}.title`)} title={entry.en.name} description={doc.description} />
      <CodeBlock text={entry.imports} label={t('page.import')} name={t('page.import')} />
      <section {...stylex.props(styles.section)}>
        <h2>{t('page.examples')}</h2>
        {Object.entries(entry.code).map(([key, code]) => {
          const Example = previews[`${locale}_${key}`]
          const title = locale === 'en' ? entry.en.examples[key].title : entry[locale].examples[key]
          return (
            <div key={key} {...stylex.props(styles.example)}>
              <h3 {...stylex.props(styles.title)}>{title}</h3>
              <div role="group" aria-label={`${t('page.preview')}: ${title}`} data-preview={key} {...stylex.props(styles.preview)}>
                <div className="preview"><Example /></div>
              </div>
              <CodeBlock text={code} label={t('page.code')} name={title} />
            </div>
          )
        })}
      </section>
      <ComponentRules entry={entry} locale={locale} />
    </div>
  )
}
