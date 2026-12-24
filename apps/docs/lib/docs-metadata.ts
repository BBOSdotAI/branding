import type { Metadata } from 'next'
import type { Locale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { getPathname } from '@/i18n/navigation'
import { docKey, docPath, type DocSlug } from './docs-pages.ts'

export async function docsMetadata(locale: Locale, slug: DocSlug): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: `docs.pages.${docKey(slug)}` })
  return { title: t('title'), description: t('description'), alternates: { canonical: getPathname({ locale, href: docPath(slug) }) } }
}
