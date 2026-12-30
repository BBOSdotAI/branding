import type { MetadataRoute } from 'next'
import { routing } from '@/i18n/routing'
import { pageAlternates } from '@/lib/alternates'
import { SITE_URL } from '@/lib/site'
import { sitePaths } from '@/lib/site-paths'

const absolute = (path: string) => new URL(path, SITE_URL).href

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.flatMap((locale) => sitePaths().map((href) => {
    const { canonical, languages } = pageAlternates(locale, href)
    return {
      url: absolute(canonical as string),
      alternates: { languages: Object.fromEntries(Object.entries(languages as Record<string, string>).map(([language, path]) => [language, absolute(path)])) },
    }
  }))
}
