import type { Command } from '@88os/core'
import { hasLocale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import { DOC_PAGES, docKey, docPath } from '@/lib/docs-pages'
import { byKind, itemPath, itemText } from '@/lib/resources'

export const dynamic = 'force-static'
export const dynamicParams = false

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }))

/** What the search of the header finds, as the groups of a CommandPalette. The id is the address, without the language. */
export type SearchIndex = { label: string, items: Command[] }[]

export async function GET(_request: Request, { params }: RouteContext<'/[locale]/search-index'>) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const t = await getTranslations({ locale })
  const index: SearchIndex = [
    ...byKind().map(({ kind, items }) => ({
      label: t(`library.kinds.${kind}.title`),
      items: items.map((item) => {
        const { name, description } = itemText(item, locale)
        return { id: itemPath(item), label: name, keywords: `${description} ${item.slug} ${t(`library.groups.${item.doc.group}.title`)}` }
      }),
    })),
    {
      label: t('sections.docs.title'),
      items: DOC_PAGES.map(({ slug }) => ({ id: docPath(slug), label: t(`docs.pages.${docKey(slug)}.title`), keywords: `${t(`docs.pages.${docKey(slug)}.description`)} ${slug}` })),
    },
  ]
  return Response.json(index)
}
