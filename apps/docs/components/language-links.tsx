'use client'

import * as stylex from '@stylexjs/stylex'
import { useLocale } from 'next-intl'
import type { ReactNode } from 'react'
import { Link, usePathname } from '@/i18n/navigation'
import { LANGUAGE_NAMES, routing } from '@/i18n/routing'

/** This page in each language. "mark" stands beside the current one. */
export function LanguageLinks({ look, mark, onChoose }: { look: stylex.StyleXStyles, mark?: ReactNode, onChoose?: () => void }) {
  const current = useLocale()
  const pathname = usePathname()

  function choose(locale: string) {
    // next-intl saves only a change of language, and only until the browser closes. One year (Safari cuts it to 7 days).
    document.cookie = `NEXT_LOCALE=${locale};path=/;max-age=31536000;samesite=lax`
    onChoose?.()
  }

  return routing.locales.map((locale) => (
    <Link key={locale} href={pathname} locale={locale} lang={locale} aria-current={locale === current || undefined} onClick={() => choose(locale)} {...stylex.props(look)}>
      {LANGUAGE_NAMES[locale]}
      {locale === current && mark}
    </Link>
  ))
}
