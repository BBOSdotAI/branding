import { getTranslations } from 'next-intl/server'
import { CodeBlock } from '@/components/code-block'
import { docsMetadata, DocsPage, DocsSection } from '@/components/docs/docs-page'
import { Link } from '@/i18n/navigation'
import { pageLocale } from '@/i18n/page-locale'
import { installCommands } from '@/lib/design-sections'
import { readKit } from '@/lib/kit-files'

const COMMAND_LABELS = ['commandApp', 'commandSrcApp'] as const
const PROMPTS = ['dashboard', 'restyle', 'telegram'] as const

export const generateMetadata = async ({ params }: PageProps<'/[locale]/docs'>) => docsMetadata(await pageLocale(params), '')

export default async function GettingStartedPage({ params }: PageProps<'/[locale]/docs'>) {
  const locale = await pageLocale(params)
  const t = await getTranslations('docs.start')
  const toc = [{ id: 'add-the-kit', title: t('add') }, { id: 'tell-the-agent', title: t('tell') }, { id: 'ask-for-work', title: t('ask') }]
  return (
    <DocsPage slug="" toc={toc}>
      <DocsSection {...toc[0]} text={t('addText')}>
        <CodeBlock text="cp -r path/to/branding/kit ./88os" label={t('plainHtml')} />
        {installCommands(readKit('DESIGN.md')).map((command, index) => <CodeBlock key={command} text={command} label={t(COMMAND_LABELS[index])} />)}
        <p className="os-muted">{t.rich('fonts', { link: (text) => <Link className="text-os-text underline underline-offset-4" href="/docs/overview">{text}</Link> })}</p>
      </DocsSection>
      <DocsSection {...toc[1]} text={t('tellText')}>
        <CodeBlock text={readKit('agents-snippet.md')} label="AGENTS.md" />
      </DocsSection>
      <DocsSection {...toc[2]} text={t('askText')}>
        {PROMPTS.map((name) => <CodeBlock key={name} lang={locale} text={t(`prompts.${name}.text`)} label={t(`prompts.${name}.label`)} />)}
      </DocsSection>
    </DocsPage>
  )
}
