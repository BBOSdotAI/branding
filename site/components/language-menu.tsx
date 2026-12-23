'use client'

import { Languages } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useRef } from 'react'
import { LinkButton } from '@/components/link-button'
import { Button } from '@/components/ui/button'
import { usePathname } from '@/i18n/navigation'
import { LANGUAGE_NAMES, routing } from '@/i18n/routing'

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
      <Button variant="ghost" size="icon-lg" aria-label={t('language')} popoverTarget="language-menu">
        <Languages aria-hidden />
      </Button>
      <nav ref={menu} className="fixed top-14 right-4 bottom-auto left-auto m-0 rounded-lg border border-os-border bg-os-bg p-2 text-os-text sm:right-8" id="language-menu" popover="auto" aria-label={t('language')}>
        <div className="grid">
          {routing.locales.map((locale) => (
            <LinkButton key={locale} className="justify-start text-os-muted hover:text-os-text aria-[current]:text-os-text" variant="ghost" href={pathname} locale={locale} lang={locale} aria-current={locale === current || undefined} onClick={() => choose(locale)}>
              {LANGUAGE_NAMES[locale]}
            </LinkButton>
          ))}
        </div>
      </nav>
    </>
  )
}
