'use client'

import { Button, ButtonLink } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { Menu } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useEffect, useRef } from 'react'
import { SectionLinks } from '@/components/section-links'
import { ThemeChoice } from '@/components/shell/theme-choice'
import { usePathname } from '@/i18n/navigation'
import { REPOSITORY } from '@/lib/site'
import { media } from '../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  narrowOnly: { display: { default: null, [media.tablet]: 'none' } },
  // No display on a narrow screen: the popover decides it.
  menu: {
    display: { default: null, [media.tablet]: 'none' },
    position: 'fixed',
    top: '56px',
    right: 0,
    bottom: 'auto',
    left: 0,
    width: '100%',
    margin: 0,
    padding: 'var(--os-space-2)',
    borderWidth: 0,
    borderBottomWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'var(--os-border)',
    backgroundColor: 'var(--os-bg)',
    color: 'var(--os-text)',
  },
  list: { display: 'grid' },
  link: { justifyContent: 'flex-start', color: 'var(--os-muted)' },
  theme: { paddingTop: 'var(--os-space-2)', paddingInline: 'var(--os-space-2)' },
})

/** A native popover: the browser closes it on Escape and on a tap outside, and tells screen readers whether it is open. */
export function MobileMenu() {
  const t = useTranslations('nav')
  const menu = useRef<HTMLElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    menu.current?.hidePopover?.() // the browser's Back button leaves it open; Safari 16 has no popover
  }, [pathname])

  return (
    <>
      <Button variant="ghost" iconOnly aria-label={t('menu')} popoverTarget="site-menu" {...stylex.props(styles.narrowOnly)}>
        <Menu size={20} aria-hidden />
      </Button>
      <nav ref={menu} id="site-menu" popover="auto" aria-label={t('main')} {...stylex.props(styles.menu)}>
        <div {...stylex.props(styles.list)}>
          <SectionLinks onNavigate={() => menu.current?.hidePopover?.()} />
          <ButtonLink variant="ghost" href={REPOSITORY} {...stylex.props(styles.link)}>GitHub</ButtonLink>
        </div>
        <div {...stylex.props(styles.theme)}><ThemeChoice /></div>
      </nav>
    </>
  )
}
