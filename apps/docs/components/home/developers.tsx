import { ButtonLink } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { CodeBlock } from '@/components/code-block'
import { HomeSection } from '@/components/home/section'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'
import { GET_STARTED } from '@/lib/site'

const STEPS = [
  { key: 'install', code: 'npm install @88os/core' },
  { key: 'init', code: 'npx @88os/cli init' },
  { key: 'mcp', code: '{\n  "mcpServers": {\n    "88os": { "command": "npx", "args": ["-y", "@88os/cli", "mcp"] }\n  }\n}' },
] as const

const styles = stylex.create({
  steps: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-8)', margin: 0, padding: 0, listStyleType: 'none' },
  step: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-2)' },
  name: { fontSize: 'var(--os-size-body)', fontWeight: 600 },
})

export function Developers() {
  const t = useTranslations('home.developers')
  return (
    <HomeSection title={t('title')} text={t('text')} action={<ButtonLink render={<Link href={GET_STARTED} />}>{t('action')}</ButtonLink>}>
      <ol {...stylex.props(styles.steps)}>
        {STEPS.map(({ key, code }) => (
          <li key={key} {...stylex.props(styles.step)}>
            <h3 {...stylex.props(styles.name)}>{t(`${key}.title`)}</h3>
            <p {...stylex.props(shared.muted)}>{t(`${key}.text`)}</p>
            <CodeBlock text={code} label={t(`${key}.label`)} name={t(`${key}.title`)} />
          </li>
        ))}
      </ol>
    </HomeSection>
  )
}
