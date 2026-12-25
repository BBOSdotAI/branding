import type { Metadata } from 'next'
import { getPathname } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'

/** The address of a page and of its other languages. Without a language, the proxy picks the reader's. */
export function pageAlternates(locale: (typeof routing.locales)[number], href: string): NonNullable<Metadata['alternates']> {
  const languages = Object.fromEntries(routing.locales.map((other) => [other, getPathname({ locale: other, href })]))
  return { canonical: getPathname({ locale, href }), languages: { ...languages, 'x-default': href } }
}
