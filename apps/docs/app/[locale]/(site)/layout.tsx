import { ButtonLink } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { getTranslations } from 'next-intl/server'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { pageLocale } from '@/i18n/page-locale'
import '../../globals.css'

const styles = stylex.create({
  frame: { display: 'flex', flexDirection: 'column', minHeight: '100svh' },
  main: { flexGrow: 1 },
  // Above the screen until the keyboard reaches it.
  skip: {
    position: 'fixed',
    top: 'var(--os-space-2)',
    left: 'var(--os-space-2)',
    zIndex: 20,
    transform: { default: 'translateY(-200%)', ':focus': 'none' },
  },
})

export default async function SiteLayout({ children, params }: LayoutProps<'/[locale]'>) {
  await pageLocale(params)
  const t = await getTranslations('site')
  return (
    <div {...stylex.props(styles.frame)}>
      <ButtonLink variant="primary" href="#main" {...stylex.props(styles.skip)}>{t('skip')}</ButtonLink>
      <SiteHeader />
      <main id="main" tabIndex={-1} {...stylex.props(styles.main)}>{children}</main>
      <SiteFooter />
    </div>
  )
}
