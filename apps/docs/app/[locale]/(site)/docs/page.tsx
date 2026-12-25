import { ButtonLink } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { readFile } from 'node:fs/promises'
import { getTranslations } from 'next-intl/server'
import { CodeBlock } from '@/components/code-block'
import { PageHeader } from '@/components/page-header'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'
import { pageLocale } from '@/i18n/page-locale'
import { designSection } from '@/lib/design'
import { docsMetadata } from '@/lib/docs-metadata'

export const dynamicParams = false

export const generateMetadata = async ({ params }: PageProps<'/[locale]/docs'>) => docsMetadata(await pageLocale(params), '')

const PROMPTS = ['dashboard', 'restyle', 'telegram'] as const

const styles = stylex.create({
  content: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-12)' },
  section: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', justifyItems: 'start', gap: 'var(--os-space-4)' },
  text: { maxWidth: '65ch' },
})

export default async function GettingStartedPage({ params }: PageProps<'/[locale]/docs'>) {
  const locale = await pageLocale(params)
  const t = await getTranslations('docs.start')
  const page = await getTranslations('docs.pages.start')
  // The setup code of the overview, so that there is one copy of it.
  const layout = (await designSection('en', 'overview')).markdown.match(/^```tsx\n([\s\S]*?)\n```$/m)![1]
  const snippet = await readFile('content/agents-snippet.md', 'utf8')
  return (
    <div {...stylex.props(styles.content)}>
      <PageHeader title={page('title')} description={page('description')} />
      <section {...stylex.props(styles.section)}>
        <h2>{t('use')}</h2>
        <p {...stylex.props(shared.muted, styles.text)}>{t('useText')}</p>
        <CodeBlock text="npm install @88os/core" label={t('install')} name={t('install')} />
        <CodeBlock text={layout} label="app/layout.tsx" name="app/layout.tsx" />
        <ButtonLink render={<Link href="/components" />}>{t('browse')}</ButtonLink>
      </section>
      <section {...stylex.props(styles.section)}>
        <h2>{t('tell')}</h2>
        <p {...stylex.props(shared.muted, styles.text)}>{t('tellText')}</p>
        <CodeBlock text="npx @88os/cli init" label={t('init')} name={t('init')} />
        <CodeBlock text={snippet.trimEnd()} label="AGENTS.md" name="AGENTS.md" />
      </section>
      <section {...stylex.props(styles.section)}>
        <h2>{t('ask')}</h2>
        <p {...stylex.props(shared.muted, styles.text)}>{t('askText')}</p>
        {PROMPTS.map((name) => <CodeBlock key={name} lang={locale} text={t(`prompts.${name}.text`)} label={t(`prompts.${name}.label`)} name={t(`prompts.${name}.label`)} />)}
      </section>
    </div>
  )
}
