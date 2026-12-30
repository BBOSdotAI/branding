import { AgentStatus, Button, ButtonLink, StatusBadge } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { HomeSection } from '@/components/home/section'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'
import { TEMPORARY } from '@/lib/tokens'
import { media } from '../../lib/breakpoints.stylex.ts'

const RULES = ['person', 'words', 'keyboard'] as const
const SURFACES = ['bg', 'surface', 'surface-raised', 'border-strong', 'muted', 'text'] as const

const styles = stylex.create({
  themes: { display: 'grid', gridTemplateColumns: { default: 'minmax(0, 1fr)', [media.tablet]: 'repeat(2, minmax(0, 1fr))' }, gap: 'var(--os-space-4)' },
  theme: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    alignContent: 'start',
    gap: 'var(--os-space-6)',
    padding: 'var(--os-space-6)',
    borderWidth: 'var(--os-stroke)',
    borderStyle: 'solid',
    borderColor: 'var(--os-border)',
    borderRadius: 'var(--os-radius)',
    backgroundColor: 'var(--os-bg)',
    color: 'var(--os-text)',
  },
  strip: { display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))' },
  swatch: { height: 'var(--os-space-12)', borderWidth: 'var(--os-stroke)', borderStyle: 'solid', borderColor: 'var(--os-border)' },
  colour: (name: string) => ({ backgroundColor: `var(--os-${name})` }),
  parts: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--os-space-4)' },
  rules: { display: 'grid', gap: 'var(--os-space-4)', margin: 0, padding: 0, paddingTop: 'var(--os-space-4)', listStyleType: 'none' },
  rule: { display: 'grid', gridTemplateColumns: { default: 'minmax(0, 1fr)', [media.tablet]: 'minmax(0, 3fr) minmax(0, 7fr)' }, columnGap: 'var(--os-space-4)', rowGap: 'var(--os-space-1)' },
  name: { fontSize: 'var(--os-size-body)', fontWeight: 600 },
})

/** The same parts in both themes: only the tokens differ. */
export function Foundation() {
  const t = useTranslations('home.foundation')
  const themes = useTranslations('theme')
  const site = useTranslations('site')
  const samples = useTranslations('samples')
  return (
    <HomeSection title={t('title')} text={`${t('text')}${TEMPORARY ? ` ${t('temporary')}` : ''}`} action={<ButtonLink render={<Link href="/docs/tokens/css-variables" />}>{t('action')}</ButtonLink>}>
      <div {...stylex.props(styles.themes)}>
        {(['dark', 'light'] as const).map((theme) => (
          <div key={theme} data-theme={theme} {...stylex.props(styles.theme)}>
            <p {...stylex.props(shared.eyebrow)}>{themes(theme)}</p>
            <div aria-hidden {...stylex.props(styles.strip)}>{SURFACES.map((name) => <span key={name} {...stylex.props(styles.swatch, styles.colour(name))} />)}</div>
            {/* A picture: the button has nothing to do here. */}
            <div inert {...stylex.props(styles.parts)}>
              <Button variant="primary">{site('getStarted')}</Button>
              <StatusBadge status="review">{samples('status')}</StatusBadge>
              <AgentStatus state="done">{samples('states.done')}</AgentStatus>
            </div>
          </div>
        ))}
      </div>
      <ul {...stylex.props(styles.rules)}>
        {RULES.map((rule) => (
          <li key={rule} {...stylex.props(styles.rule)}>
            <h3 {...stylex.props(styles.name)}>{t(`rules.${rule}.title`)}</h3>
            <p {...stylex.props(shared.muted)}>{t(`rules.${rule}.text`)}</p>
          </li>
        ))}
      </ul>
    </HomeSection>
  )
}
