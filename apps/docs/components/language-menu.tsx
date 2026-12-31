'use client'

import { Button } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { Check } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useRef } from 'react'
import { LanguageLinks } from '@/components/language-links'
import { shared } from '@/components/shared-styles'
import { usePathname } from '@/i18n/navigation'
import { useRowGlide } from '@/lib/use-row-glide'
import { media } from '../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  // On a narrow screen the languages are in the footer.
  button: { display: { default: 'none', [media.tablet]: 'inline-flex' } },
  code: { textTransform: 'uppercase' },
  menu: { minWidth: '176px' },
})

/** A native popover, like the theme menu. */
export function LanguageMenu() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const pathname = usePathname()
  const menu = useRef<HTMLElement>(null)

  useEffect(() => {
    menu.current?.hidePopover?.() // the browser's Back button leaves it open; Safari 16 has no popover
  }, [pathname])

  return (
    <>
      <Button aria-label={`${locale.toUpperCase()}, ${t('language')}`} popoverTarget="language-menu" {...stylex.props(styles.button)}>
        <span aria-hidden {...stylex.props(styles.code)}>{locale}</span>
      </Button>
      <nav ref={menu} id="language-menu" popover="auto" aria-label={t('language')} {...stylex.props(shared.headerMenu, styles.menu)}>
        <div ref={useRowGlide()} {...stylex.props(shared.glide)}>
          <LanguageLinks look={shared.row} mark={<Check size={16} aria-hidden {...stylex.props(shared.tick)} />} onChoose={() => menu.current?.hidePopover?.()} />
        </div>
      </nav>
    </>
  )
}
