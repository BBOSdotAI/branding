'use client'

import { Button, ButtonLink } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { Languages } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useRef } from 'react'
import { Link, usePathname } from '@/i18n/navigation'
import { LANGUAGE_NAMES, routing } from '@/i18n/routing'
import { media } from '../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  menu: {
    position: 'fixed',
    top: '56px',
    right: { default: 'var(--os-space-4)', [media.tablet]: 'var(--os-space-8)' },
    bottom: 'auto',
    left: 'auto',
    margin: 0,
    padding: 'var(--os-space-2)',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'var(--os-border)',
    borderRadius: 'var(--os-radius)',
    backgroundColor: 'var(--os-bg)',
    color: 'var(--os-text)',
  },
  list: { display: 'grid' },
  link: {
    justifyContent: 'flex-start',
    color: { default: 'var(--os-muted)', ':hover': 'var(--os-text)', '[aria-current]': 'var(--os-text)' },
  },
})

/** Links to this page in each language. A native popover, like the mobile menu. */
export function LanguageMenu() {
  const t = useTranslations('nav')
  const current = useLocale()
  const pathname = usePathname()
  const menu = useRef<HTMLElement>(null)

  useEffect(() => {
    menu.current?.hidePopover?.() // as in the mobile menu
  }, [pathname])

  function choose(locale: string) {
    // next-intl saves only a change of language, and only until the browser closes. One year (Safari cuts it to 7 days).
    document.cookie = `NEXT_LOCALE=${locale};path=/;max-age=31536000;samesite=lax`
    menu.current?.hidePopover?.()
  }

  return (
    <>
      <Button variant="ghost" iconOnly aria-label={t('language')} popoverTarget="language-menu">
        <Languages size={20} aria-hidden />
      </Button>
      <nav ref={menu} id="language-menu" popover="auto" aria-label={t('language')} {...stylex.props(styles.menu)}>
        <div {...stylex.props(styles.list)}>
          {routing.locales.map((locale) => (
            <ButtonLink key={locale} variant="ghost" {...stylex.props(styles.link)}
              render={<Link href={pathname} locale={locale} lang={locale} aria-current={locale === current || undefined} onClick={() => choose(locale)} />}>
              {LANGUAGE_NAMES[locale]}
            </ButtonLink>
          ))}
        </div>
      </nav>
    </>
  )
}
