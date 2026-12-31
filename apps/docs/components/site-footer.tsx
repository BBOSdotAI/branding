import { Logo } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { LanguageLinks } from '@/components/language-links'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'
import { CHANGELOG, REPOSITORY, SECTIONS } from '@/lib/site'
import { media } from '../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  row: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: 'var(--os-space-6)',
    rowGap: 'var(--os-space-2)',
    paddingTop: 'var(--os-space-12)',
    paddingBottom: 'var(--os-space-8)',
  },
  links: { display: 'flex', flexWrap: 'wrap', columnGap: 'var(--os-space-6)', fontSize: 'var(--os-size-ui)' },
  end: { marginInlineStart: { default: null, [media.tablet]: 'auto' } },
  link: {
    display: 'flex',
    alignItems: 'center',
    minWidth: 'var(--os-control)',
    minHeight: 'var(--os-control)',
    color: { default: 'var(--os-muted)', ':hover': 'var(--os-text)', '[aria-current]': 'var(--os-text)' },
    textDecoration: 'none',
  },
  brand: { color: 'var(--os-text)' },
})

export function SiteFooter() {
  const t = useTranslations()
  return (
    <footer {...stylex.props(shared.container, styles.row)}>
      <Link href="/" {...stylex.props(styles.link, styles.brand)}><Logo /></Link>
      <div role="group" aria-label={t('nav.language')} {...stylex.props(styles.links)}><LanguageLinks look={styles.link} /></div>
      <nav aria-label={t('nav.footer')} {...stylex.props(styles.links, styles.end)}>
        {SECTIONS.map(({ href, key }) => <Link key={href} href={href} {...stylex.props(styles.link)}>{t(`sections.${key}.title`)}</Link>)}
        <Link href={CHANGELOG} {...stylex.props(styles.link)}>{t('changelog.title')}</Link>
        <a href={REPOSITORY} {...stylex.props(styles.link)}>GitHub</a>
      </nav>
    </footer>
  )
}
