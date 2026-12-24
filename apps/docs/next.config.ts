import { join } from 'node:path'
import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const root = join(import.meta.dirname, '../..')

const nextConfig: NextConfig = {
  output: 'standalone',
  // The workspace root: the package and the hoisted files are above this folder.
  outputFileTracingRoot: root,
  turbopack: { root },
  poweredByHeader: false,
  images: { unoptimized: true },
  // No cacheComponents: with it an unknown slug answers 200 instead of 404.
}

export default createNextIntlPlugin()(nextConfig)
