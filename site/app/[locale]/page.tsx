import type { Metadata } from 'next'
import { EntryCards } from '@/components/landing/entry-cards'
import { Hero } from '@/components/landing/hero'
import { LiveSamples } from '@/components/landing/live-samples'
import { getPathname } from '@/i18n/navigation'
import { pageLocale } from '@/i18n/page-locale'

// /wp-login.php and the like skip the proxy and look like a locale here: without this line, Next keeps a page in its cache for each.
export const dynamicParams = false

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  return { alternates: { canonical: getPathname({ locale: await pageLocale(params), href: '/' }) } }
}

export default async function LandingPage({ params }: PageProps<'/[locale]'>) {
  await pageLocale(params)
  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
      <Hero />
      <LiveSamples />
      <EntryCards />
    </div>
  )
}
