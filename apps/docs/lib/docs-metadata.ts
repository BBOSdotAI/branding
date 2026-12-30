import type { Metadata } from 'next'
import type { Locale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { pageAlternates } from './alternates.ts'
import { docHref, type DocPath } from './docs-pages.ts'

export async function docsMetadata(locale: Locale, path: DocPath): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: `docs.pages.${path}` })
  return { title: t('title'), description: t('description'), alternates: pageAlternates(locale, docHref(path)) }
}
