import type { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { Hero } from '@/components/home/hero'
import { LibraryIndex } from '@/components/home/library-index'
import { MotionPause } from '@/components/home/motion-pause'
import { TryAFew } from '@/components/home/try-a-few'
import { pageLocale } from '@/i18n/page-locale'
import { pageAlternates } from '@/lib/alternates'
import { byKind, kindPath } from '@/lib/resources'

// /wp-login.php and the like skip the proxy and look like a locale here: without this line, Next keeps a page in its cache for each.
export const dynamicParams = false

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  return { alternates: pageAlternates(await pageLocale(params), '/') }
}

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  await pageLocale(params)
  return <Home />
}

function Home() {
  const t = useTranslations('library.kinds')
  return (
    <MotionPause>
      <Hero />
      <TryAFew />
      <LibraryIndex kinds={byKind().map(({ kind, items }) => ({ kind, href: kindPath(kind), title: t(`${kind}.title`), text: t(`${kind}.brief`), count: items.length }))} />
    </MotionPause>
  )
}
