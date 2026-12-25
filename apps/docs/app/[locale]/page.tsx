import * as stylex from '@stylexjs/stylex'
import type { Metadata } from 'next'
import { EntryCards } from '@/components/landing/entry-cards'
import { Hero } from '@/components/landing/hero'
import { LiveSamples } from '@/components/landing/live-samples'
import { shared } from '@/components/shared-styles'
import { pageLocale } from '@/i18n/page-locale'
import { pageAlternates } from '@/lib/alternates'

// /wp-login.php and the like skip the proxy and look like a locale here: without this line, Next keeps a page in its cache for each.
export const dynamicParams = false

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  return { alternates: pageAlternates(await pageLocale(params), '/') }
}

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  await pageLocale(params)
  return (
    <div {...stylex.props(shared.container)}>
      <Hero />
      <LiveSamples />
      <EntryCards />
    </div>
  )
}
