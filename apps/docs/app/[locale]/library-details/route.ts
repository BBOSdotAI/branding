import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import { libraryCards } from '@/lib/library-cards'
import type { Playground } from '@/lib/playground-code'
import { ITEMS, itemText } from '@/lib/resources'

export const dynamic = 'force-static'
export const dynamicParams = false

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }))

/** What the quick look shows and a card does not know, by the id of the item. code: of the example on the card, when there is no playground. */
export type LibraryDetails = Record<string, { description: string, playground?: Playground, code?: string }>

export async function GET(_request: Request, { params }: RouteContext<'/[locale]/library-details'>) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const cards = libraryCards(ITEMS, locale)
  const details: LibraryDetails = Object.fromEntries(ITEMS.map((item, index) => {
    const { id, preview } = cards[index]
    const playground = item.entry?.playground
    const example = 'example' in preview && !playground ? preview.example.slice(locale.length + 1) : ''
    return [id, { description: itemText(item, locale).description, playground, code: item.entry?.code[example] }]
  }))
  return Response.json(details)
}
