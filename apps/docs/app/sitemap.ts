import type { MetadataRoute } from 'next'
import { routing } from '@/i18n/routing'
import { pageAlternates } from '@/lib/alternates'
import { SITE_URL } from '@/lib/site'
import { sitePaths } from '@/lib/site-paths'

const absolute = (path: string) => new URL(path, SITE_URL).href

export default function sitemap(): MetadataRoute.Sitemap {
  // The front page is Glass UI at "/", with no language in front.
  const docs = sitePaths().filter((href) => href !== '/' && href !== '/v2')
  return [{ url: absolute('/') }, ...routing.locales.flatMap((locale) => docs.map((href) => {
    const { canonical, languages } = pageAlternates(locale, href)
    return {
      url: absolute(canonical as string),
      alternates: { languages: Object.fromEntries(Object.entries(languages as Record<string, string>).map(([language, path]) => [language, absolute(path)])) },
    }
  }))]
}
