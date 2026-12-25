import { ButtonLink } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { CodeBlock } from '@/components/code-block'
import { Page } from '@/components/page'
import { PageHeader } from '@/components/page-header'
import { shared } from '@/components/shared-styles'
import { TemplateFrame } from '@/components/template-frame'
import { TEMPLATE_CODE } from '@/generated/templates'
import { getPathname } from '@/i18n/navigation'
import { pageLocale } from '@/i18n/page-locale'
import { pageAlternates } from '@/lib/alternates'
import { FIXED_SIZES, TEMPLATE_NAMES, templatePath, type TemplateName } from '@/lib/templates'

export const dynamicParams = false

export const generateStaticParams = () => TEMPLATE_NAMES.map((slug) => ({ slug }))

const styles = stylex.create({
  section: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', justifyItems: 'start', gap: 'var(--os-space-4)', width: '100%' },
  full: { width: '100%' },
})

async function findTemplate(params: Promise<{ slug: string }>) {
  const { slug } = await params
  return TEMPLATE_NAMES.find((name) => name === slug) ?? notFound()
}

export async function generateMetadata({ params }: PageProps<'/[locale]/templates/[slug]'>): Promise<Metadata> {
  const locale = await pageLocale(params)
  const name: TemplateName = await findTemplate(params)
  const t = await getTranslations('templates.items')
  return { title: t(`${name}.title`), description: t(`${name}.description`), alternates: pageAlternates(locale, templatePath(name)) }
}

export default async function TemplatePage({ params }: PageProps<'/[locale]/templates/[slug]'>) {
  const locale = await pageLocale(params)
  const name = await findTemplate(params)
  const t = await getTranslations('templates')
  const section = await getTranslations('sections.templates')
  const title = t(`items.${name}.title`)
  const preview = getPathname({ locale, href: `/preview/${name}` })
  return (
    <Page>
      <PageHeader eyebrow={section('title')} title={title} description={t(`items.${name}.description`)} />
      <div {...stylex.props(styles.section)}>
        <div {...stylex.props(styles.full)}>
          <CodeBlock text={`npx @88os/cli add ${name}`} label={t('add')} name={t('add')} />
        </div>
        <p {...stylex.props(shared.muted)}>{t('notPublished')}</p>
      </div>
      <section {...stylex.props(styles.section)}>
        <h2>{t('preview')}</h2>
        <ButtonLink href={preview} target="_blank">{t('open')}</ButtonLink>
        <TemplateFrame src={preview} title={`${t('preview')}: ${title}`} size={FIXED_SIZES[name]} phone={name === 'telegram-mini-app'} />
      </section>
      <section {...stylex.props(styles.section)}>
        <h2>{t('code')}</h2>
        {TEMPLATE_CODE[name].map((file) => <CodeBlock key={file.name} text={file.code} label={file.name} name={file.name} />)}
      </section>
    </Page>
  )
}
