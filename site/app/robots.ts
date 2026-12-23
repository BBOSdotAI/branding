import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

// /kit and /r stay open to crawlers: they must read the noindex header to obey it.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE_URL}/sitemap.xml` }
}
