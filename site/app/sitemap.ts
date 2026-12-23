import type { MetadataRoute } from 'next'
import { getPathname } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'
import { kitGroups } from '@/lib/kit-files'
import { SITE_URL } from '@/lib/site'
import { sitePaths } from '@/lib/site-paths'

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.flatMap((locale) => sitePaths(kitGroups(locale)).map((href) => ({ url: new URL(getPathname({ locale, href }), SITE_URL).href })))
}
