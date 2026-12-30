import { Logo } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'
import { CHANGELOG, NPM, REPOSITORY, SECTIONS } from '@/lib/site'

const styles = stylex.create({
  footer: { borderTopWidth: '1px', borderTopStyle: 'solid', borderTopColor: 'var(--os-border)' },
  row: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: 'var(--os-space-8)',
    rowGap: 'var(--os-space-4)',
    paddingBlock: 'var(--os-space-8)',
  },
  nav: { display: 'flex', flexWrap: 'wrap', columnGap: 'var(--os-space-6)', fontSize: 'var(--os-size-ui)' },
  link: {
    display: 'flex',
    alignItems: 'center',
    minWidth: 'var(--os-control)',
    minHeight: 'var(--os-control)',
    color: { default: 'var(--os-muted)', ':hover': 'var(--os-text)' },
    textDecoration: 'none',
  },
  brand: { color: 'var(--os-text)' },
})

export function SiteFooter() {
  const t = useTranslations()
  return (
    <footer {...stylex.props(styles.footer)}>
      <div {...stylex.props(shared.container, styles.row)}>
        <Link href="/" {...stylex.props(styles.link, styles.brand)}><Logo /></Link>
        <nav aria-label={t('nav.footer')} {...stylex.props(styles.nav)}>
          {SECTIONS.map(({ href, key }) => <Link key={href} href={href} {...stylex.props(styles.link)}>{t(`sections.${key}.title`)}</Link>)}
          <Link href={CHANGELOG} {...stylex.props(styles.link)}>{t('changelog.title')}</Link>
          <a href={REPOSITORY} {...stylex.props(styles.link)}>GitHub</a>
          <a href={`${NPM}/core`} {...stylex.props(styles.link)}>npm</a>
        </nav>
      </div>
    </footer>
  )
}
