import { join } from 'node:path'
import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'
import { oldAddresses } from './lib/redirects.ts'

const root = join(import.meta.dirname, '../..')

const nextConfig: NextConfig = {
  output: 'standalone',
  // The workspace root: the package and the hoisted files are above this folder.
  outputFileTracingRoot: root,
  turbopack: { root },
  poweredByHeader: false,
  images: { unoptimized: true },
  // No cacheComponents: with it an unknown slug answers 200 instead of 404.
  redirects: async () => oldAddresses(),
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    },
  ],
}

export default createNextIntlPlugin()(nextConfig)
