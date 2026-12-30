import { ButtonLink, Logo, TopBar } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useLocale, useTranslations } from 'next-intl'
import { LanguageMenu } from '@/components/language-menu'
import { MobileMenu } from '@/components/mobile-menu'
import { SectionLinks } from '@/components/section-links'
import { ThemeMenu } from '@/components/shell/theme-menu'
import { SiteSearch } from '@/components/site-search'
import { Link } from '@/i18n/navigation'
import { GET_STARTED, REPOSITORY } from '@/lib/site'
import { media } from '../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  bar: {
    position: 'sticky',
    top: 0,
    zIndex: 10,
    paddingInline: { default: null, [media.tablet]: 'var(--os-space-8)' },
    backgroundColor: 'var(--os-bg)',
  },
  sections: { display: { default: 'none', [media.tablet]: 'flex' } },
  actions: { display: 'flex', gap: 'var(--os-space-2)' },
  wideOnly: { display: { default: 'none', [media.desktop]: 'inline-flex' } },
  // No room for it beside the menus at these widths; "Docs" leads to the same page.
  start: { display: { default: null, '@media (max-width: 399.98px)': 'none', '@media (min-width: 640px) and (max-width: 767.98px)': 'none' } },
})

export function SiteHeader() {
  const t = useTranslations()
  return (
    <TopBar brand={{ label: <Logo />, render: <Link href="/" /> }} {...stylex.props(styles.bar)}>
      <nav aria-label={t('nav.main')} {...stylex.props(styles.sections)}>
        <SectionLinks />
      </nav>
      <div {...stylex.props(styles.actions)}>
        <ButtonLink render={<Link href={GET_STARTED} />} {...stylex.props(styles.start)}>{t('site.getStarted')}</ButtonLink>
        <SiteSearch key={useLocale()} />
        <ButtonLink variant="ghost" href={REPOSITORY} {...stylex.props(styles.wideOnly)}>GitHub</ButtonLink>
        <ThemeMenu />
        <LanguageMenu />
        <MobileMenu />
      </div>
    </TopBar>
  )
}
