import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { TelegramStandIn } from '@/components/telegram-stand-in'
import { SCREENS } from '@/generated/templates'
import { pageLocale } from '@/i18n/page-locale'
import { TEMPLATE_NAMES } from '@/lib/templates'

// One template alone, as in a project of its own: none of the site's header, footer or styles.

export const dynamicParams = false

export const generateStaticParams = () => TEMPLATE_NAMES.map((slug) => ({ slug }))

export async function generateMetadata({ params }: PageProps<'/[locale]/preview/[slug]'>): Promise<Metadata> {
  await pageLocale(params)
  const { slug } = await params
  const name = TEMPLATE_NAMES.find((entry) => entry === slug) ?? notFound()
  const t = await getTranslations('templates.items')
  return { title: t(`${name}.title`), robots: { index: false } }
}

export default async function PreviewPage({ params }: PageProps<'/[locale]/preview/[slug]'>) {
  const locale = await pageLocale(params)
  const { slug } = await params
  const { Screen, text } = await (SCREENS[slug] ?? notFound)()
  return (
    <>
      {slug === 'telegram-mini-app' && <TelegramStandIn />}
      <Screen text={locale === 'en' ? undefined : text[locale]} />
    </>
  )
}
