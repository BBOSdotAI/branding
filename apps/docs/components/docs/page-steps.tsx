import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'

const styles = stylex.create({
  nav: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: 'var(--os-space-6)',
    marginTop: 'var(--os-space-6)',
    paddingTop: 'var(--os-space-6)',
    borderTopWidth: 'var(--os-stroke)',
    borderTopStyle: 'solid',
    borderTopColor: 'var(--os-border)',
  },
  link: {
    display: 'grid',
    justifySelf: 'start',
    minHeight: 'var(--os-touch)',
    borderRadius: 'var(--os-radius-sm)',
    fontWeight: 500,
    textDecoration: 'none',
    overflowWrap: 'anywhere',
    outlineOffset: { default: null, ':focus-visible': '4px' },
    '--label': { default: 'var(--os-muted)', ':hover': 'var(--os-text)' },
  },
  next: { gridColumn: '2', justifySelf: 'end', textAlign: 'end' },
  label: {
    color: 'var(--label)',
    fontSize: 'var(--os-size-small)',
    fontWeight: 400,
    transitionProperty: 'color',
    transitionDuration: 'var(--os-duration-fast)',
  },
})

export type Step = { href: string, title: string }

/** The pages before and after this one, in the order of the sidebar. */
export function PageSteps({ previous, next }: { previous?: Step, next?: Step }) {
  const t = useTranslations('docs')
  return (
    <nav aria-label={t('steps')} {...stylex.props(styles.nav)}>
      {([['previous', previous], ['next', next]] as const).map(([step, page]) => page && (
        <Link key={step} href={page.href} {...stylex.props(styles.link, step === 'next' && styles.next)}>
          <span {...stylex.props(styles.label)}>{t(step)}</span>
          {page.title}
        </Link>
      ))}
    </nav>
  )
}
