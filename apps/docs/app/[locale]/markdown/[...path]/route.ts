import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import { markdownPages, pageMarkdown } from '@/lib/page-markdown'

export const dynamic = 'force-static'
export const dynamicParams = false

export const generateStaticParams = () => routing.locales.flatMap((locale) => markdownPages().map((page) => ({ locale, path: page.slice(1).split('/') })))

/** What "Copy page for AI" copies. */
export async function GET(_request: Request, { params }: RouteContext<'/[locale]/markdown/[...path]'>) {
  const { locale, path } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const text = await pageMarkdown(`/${path.join('/')}`, locale)
  return text ? new Response(text, { headers: { 'content-type': 'text/markdown; charset=utf-8', 'x-robots-tag': 'noindex' } }) : notFound()
}
