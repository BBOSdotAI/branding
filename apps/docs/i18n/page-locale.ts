import { hasLocale } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from './routing'

/** Call it first in every page, layout and generateMetadata: without it Next builds the page again for each request. */
export async function pageLocale(params: Promise<{ locale: string }>) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  return locale
}
