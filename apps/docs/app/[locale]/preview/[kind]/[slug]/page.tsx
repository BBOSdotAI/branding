import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { TelegramStandIn } from '@/components/telegram-stand-in'
import { SCREENS } from '@/generated/screens'
import { pageLocale } from '@/i18n/page-locale'
import { findItem, ITEMS, itemText } from '@/lib/resources'

// One screen or picture alone, as in a project of its own: none of the site's header, footer or styles.

export const dynamicParams = false

export const generateStaticParams = () => ITEMS.filter(({ doc }) => doc.delivery === 'copy').map(({ slug, doc }) => ({ kind: doc.kind, slug }))

export async function generateMetadata({ params }: PageProps<'/[locale]/preview/[kind]/[slug]'>): Promise<Metadata> {
  const locale = await pageLocale(params)
  const { kind, slug } = await params
  return { title: itemText(findItem(`${kind}/${slug}`) ?? notFound(), locale).name, robots: { index: false } }
}

export default async function PreviewPage({ params }: PageProps<'/[locale]/preview/[kind]/[slug]'>) {
  const locale = await pageLocale(params)
  const { kind, slug } = await params
  const { Screen, text } = await (SCREENS[`${kind}/${slug}`] ?? notFound)()
  return (
    <>
      {slug === 'telegram-mini-app' && <TelegramStandIn />}
      <Screen text={locale === 'en' ? undefined : text[locale]} />
    </>
  )
}
